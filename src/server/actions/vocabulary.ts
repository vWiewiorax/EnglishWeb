"use server";

import { revalidatePath } from "next/cache";

import { requireUserId } from "@/auth";
import { XP_PER_WORD_SAVED } from "@/lib/gamification";
import { prisma } from "@/lib/prisma";
import { saveVocabularySchema } from "@/lib/validations";
import { GENERIC_ERROR, actionError, type ActionResult } from "@/server/action-result";
import { recordActivity, syncAchievements } from "@/server/progress";

export async function saveVocabulary(input: unknown): Promise<ActionResult<{ saved: number }>> {
  const parsed = saveVocabularySchema.safeParse(input);
  if (!parsed.success) {
    return actionError("Nieprawidłowe dane słówek");
  }

  try {
    const userId = await requireUserId();

    const result = await prisma.vocabularyItem.createMany({
      data: parsed.data.words.map((word) => ({
        userId,
        word: word.word,
        translation: word.translation,
        partOfSpeech: word.partOfSpeech,
        exampleSentence: word.exampleSentence,
        difficulty: word.difficulty,
        sourceLessonId: parsed.data.lessonId,
      })),
      skipDuplicates: true,
    });

    if (result.count > 0) {
      await recordActivity(userId, {
        xpEarned: result.count * XP_PER_WORD_SAVED,
        wordsLearned: result.count,
      });
      await syncAchievements(userId);
    }

    revalidatePath("/vocabulary");
    revalidatePath("/flashcards");

    return { ok: true, data: { saved: result.count } };
  } catch (error) {
    console.error("[vocabulary] saveVocabulary", error);
    return actionError(GENERIC_ERROR);
  }
}

async function updateOwnedItem(id: string, data: { mastered?: boolean; favorite?: boolean }) {
  const userId = await requireUserId();
  const updated = await prisma.vocabularyItem.updateMany({ where: { id, userId }, data });
  if (updated.count === 0) {
    throw new Error("NOT_FOUND");
  }
  revalidatePath("/vocabulary");
  revalidatePath("/flashcards");
}

export async function setWordMastered(id: string, mastered: boolean): Promise<ActionResult> {
  try {
    await updateOwnedItem(id, { mastered });
    return { ok: true };
  } catch (error) {
    console.error("[vocabulary] setWordMastered", error);
    return actionError(GENERIC_ERROR);
  }
}

export async function setWordFavorite(id: string, favorite: boolean): Promise<ActionResult> {
  try {
    await updateOwnedItem(id, { favorite });
    return { ok: true };
  } catch (error) {
    console.error("[vocabulary] setWordFavorite", error);
    return actionError(GENERIC_ERROR);
  }
}

export async function deleteWord(id: string): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await prisma.vocabularyItem.deleteMany({ where: { id, userId } });
    revalidatePath("/vocabulary");
    revalidatePath("/flashcards");
    return { ok: true };
  } catch (error) {
    console.error("[vocabulary] deleteWord", error);
    return actionError(GENERIC_ERROR);
  }
}
