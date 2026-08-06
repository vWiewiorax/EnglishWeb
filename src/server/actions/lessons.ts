"use server";

import { revalidatePath } from "next/cache";

import { requireUserId } from "@/auth";
import { evaluateTranslation, generateStory } from "@/lib/ai";
import { xpForLesson } from "@/lib/gamification";
import { prisma } from "@/lib/prisma";
import { generateLessonSchema, submitTranslationSchema } from "@/lib/validations";
import { GENERIC_ERROR, actionError, type ActionResult } from "@/server/action-result";
import { recordActivity, syncAchievements } from "@/server/progress";

const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export async function generateLesson(input: unknown): Promise<ActionResult<{ lessonId: string }>> {
  const parsed = generateLessonSchema.safeParse(input);
  if (!parsed.success) {
    return actionError("Wybierz poziom, długość i temat", parsed.error.flatten().fieldErrors);
  }

  try {
    const userId = await requireUserId();

    const reviewWords = await prisma.vocabularyItem.findMany({
      where: { userId, mastered: false },
      orderBy: { createdAt: "desc" },
      take: 12,
      select: { word: true },
    });

    const story = await generateStory({
      ...parsed.data,
      reviewWords: reviewWords.map((item) => item.word),
    });

    const lesson = await prisma.lesson.create({
      data: {
        userId,
        title: story.title,
        story: story.story,
        level: parsed.data.level,
        topic: parsed.data.topic,
        length: parsed.data.length,
        wordCount: countWords(story.story),
        words: {
          create: story.vocabulary.map((word) => ({
            word: word.word,
            translation: word.translation,
            partOfSpeech: word.partOfSpeech,
            exampleSentence: word.exampleSentence,
            difficulty: word.difficulty,
          })),
        },
      },
      select: { id: true },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { preferredLevel: parsed.data.level },
    });

    revalidatePath("/dashboard");
    revalidatePath("/lessons");

    return { ok: true, data: { lessonId: lesson.id } };
  } catch (error) {
    console.error("[lessons] generateLesson", error);
    return actionError(
      "Nie udało się wygenerować historii. Sprawdź konfigurację OpenAI i spróbuj ponownie.",
    );
  }
}

export async function submitTranslation(input: unknown): Promise<
  ActionResult<{
    xpEarned: number;
    newAchievements: string[];
  }>
> {
  const parsed = submitTranslationSchema.safeParse(input);
  if (!parsed.success) {
    return actionError(
      parsed.error.flatten().fieldErrors.translation?.[0] ?? "Popraw treść tłumaczenia",
      parsed.error.flatten().fieldErrors,
    );
  }

  try {
    const userId = await requireUserId();

    const lesson = await prisma.lesson.findFirst({
      where: { id: parsed.data.lessonId, userId },
      include: { evaluation: true },
    });

    if (!lesson) {
      return actionError("Nie znaleziono lekcji");
    }
    if (lesson.evaluation) {
      return actionError("Ta lekcja została już oceniona");
    }

    const evaluation = await evaluateTranslation({
      level: lesson.level,
      title: lesson.title,
      story: lesson.story,
      translation: parsed.data.translation,
    });

    const xpEarned = xpForLesson({ length: lesson.length, score: evaluation.overallScore });

    await prisma.$transaction([
      prisma.lesson.update({
        where: { id: lesson.id },
        data: {
          translation: parsed.data.translation,
          status: "COMPLETED",
          completedAt: new Date(),
          secondsSpent: parsed.data.secondsSpent,
          xpEarned,
        },
      }),
      prisma.evaluation.create({
        data: {
          lessonId: lesson.id,
          overallScore: Math.round(evaluation.overallScore),
          grammarScore: Math.round(evaluation.grammarScore),
          vocabularyScore: Math.round(evaluation.vocabularyScore),
          meaningScore: Math.round(evaluation.meaningScore),
          naturalnessScore: Math.round(evaluation.naturalnessScore),
          summary: evaluation.summary,
          strengths: evaluation.strengths,
          mistakes: evaluation.mistakes,
          omittedSentences: evaluation.omittedSentences,
          improvedVersion: evaluation.improvedVersion,
        },
      }),
    ]);

    await recordActivity(userId, {
      xpEarned,
      lessonsCompleted: 1,
      secondsStudied: parsed.data.secondsSpent,
      score: Math.round(evaluation.overallScore),
    });

    const newAchievements = await syncAchievements(userId);

    revalidatePath(`/lessons/${lesson.id}`);
    revalidatePath("/dashboard");
    revalidatePath("/stats");

    return { ok: true, data: { xpEarned, newAchievements } };
  } catch (error) {
    console.error("[lessons] submitTranslation", error);
    return actionError("Nie udało się ocenić tłumaczenia. Spróbuj ponownie.");
  }
}

export async function deleteLesson(lessonId: string): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await prisma.lesson.deleteMany({ where: { id: lessonId, userId } });
    revalidatePath("/lessons");
    return { ok: true };
  } catch (error) {
    console.error("[lessons] deleteLesson", error);
    return actionError(GENERIC_ERROR);
  }
}
