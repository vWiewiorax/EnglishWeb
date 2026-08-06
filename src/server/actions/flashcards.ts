"use server";

import { revalidatePath } from "next/cache";

import { requireUserId } from "@/auth";
import { XP_PER_CORRECT_FLASHCARD } from "@/lib/gamification";
import { prisma } from "@/lib/prisma";
import { reviewFlashcardSchema } from "@/lib/validations";
import { GENERIC_ERROR, actionError, type ActionResult } from "@/server/action-result";
import { recordActivity, syncAchievements } from "@/server/progress";

export async function reviewFlashcard(input: unknown): Promise<ActionResult<{ xpEarned: number }>> {
  const parsed = reviewFlashcardSchema.safeParse(input);
  if (!parsed.success) {
    return actionError("Nieprawidłowe dane powtórki");
  }

  try {
    const userId = await requireUserId();

    const item = await prisma.vocabularyItem.findFirst({
      where: { id: parsed.data.vocabularyItemId, userId },
      select: { id: true },
    });
    if (!item) {
      return actionError("Nie znaleziono słówka");
    }

    const xpEarned = parsed.data.correct ? XP_PER_CORRECT_FLASHCARD : 0;

    await prisma.$transaction([
      prisma.flashcardReview.create({
        data: {
          userId,
          vocabularyItemId: item.id,
          mode: parsed.data.mode,
          correct: parsed.data.correct,
        },
      }),
      prisma.vocabularyItem.update({
        where: { id: item.id },
        data: {
          timesSeen: { increment: 1 },
          timesRight: { increment: parsed.data.correct ? 1 : 0 },
          lastReviewedAt: new Date(),
        },
      }),
    ]);

    await recordActivity(userId, { xpEarned, secondsStudied: 15 });
    await syncAchievements(userId);

    revalidatePath("/flashcards");
    revalidatePath("/stats");

    return { ok: true, data: { xpEarned } };
  } catch (error) {
    console.error("[flashcards] reviewFlashcard", error);
    return actionError(GENERIC_ERROR);
  }
}
