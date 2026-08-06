import { prisma } from "@/lib/prisma";
import {
  nextStreak,
  startOfUtcDay,
  unlockedAchievementCodes,
  type AchievementMetrics,
} from "@/lib/gamification";

type ActivityDelta = {
  xpEarned?: number;
  lessonsCompleted?: number;
  wordsLearned?: number;
  secondsStudied?: number;
  score?: number;
};

/**
 * Adds XP to the user, updates the streak and the per-day activity row used by the charts.
 */
export async function recordActivity(userId: string, delta: ActivityDelta) {
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { streak: true, longestStreak: true, lastStudiedAt: true },
  });

  const now = new Date();
  const streak = nextStreak({
    lastStudiedAt: user.lastStudiedAt,
    streak: user.streak,
    now,
  });

  const xpEarned = delta.xpEarned ?? 0;

  const [updatedUser] = await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        xp: { increment: xpEarned },
        streak,
        longestStreak: Math.max(user.longestStreak, streak),
        lastStudiedAt: now,
      },
      select: { xp: true, streak: true },
    }),
    prisma.dailyActivity.upsert({
      where: { userId_date: { userId, date: startOfUtcDay(now) } },
      create: {
        userId,
        date: startOfUtcDay(now),
        xpEarned,
        lessonsCompleted: delta.lessonsCompleted ?? 0,
        wordsLearned: delta.wordsLearned ?? 0,
        secondsStudied: delta.secondsStudied ?? 0,
        scoreSum: delta.score ?? 0,
        scoreCount: delta.score === undefined ? 0 : 1,
      },
      update: {
        xpEarned: { increment: xpEarned },
        lessonsCompleted: { increment: delta.lessonsCompleted ?? 0 },
        wordsLearned: { increment: delta.wordsLearned ?? 0 },
        secondsStudied: { increment: delta.secondsStudied ?? 0 },
        scoreSum: { increment: delta.score ?? 0 },
        scoreCount: { increment: delta.score === undefined ? 0 : 1 },
      },
    }),
  ]);

  return { xp: updatedUser.xp, streak: updatedUser.streak };
}

/** Grants every achievement whose condition is already met. Returns the newly granted ones. */
export async function syncAchievements(userId: string) {
  const [user, lessonsCompleted, perfectLessons, wordsSaved, masteredWords, existing] =
    await Promise.all([
      prisma.user.findUniqueOrThrow({
        where: { id: userId },
        select: { xp: true, streak: true },
      }),
      prisma.lesson.count({ where: { userId, status: "COMPLETED" } }),
      prisma.evaluation.count({ where: { lesson: { userId }, overallScore: { gte: 90 } } }),
      prisma.vocabularyItem.count({ where: { userId } }),
      prisma.vocabularyItem.count({ where: { userId, mastered: true } }),
      prisma.userAchievement.findMany({ where: { userId }, select: { code: true } }),
    ]);

  const metrics: AchievementMetrics = {
    lessonsCompleted,
    perfectLessons,
    wordsSaved,
    masteredWords,
    xp: user.xp,
    streak: user.streak,
  };

  const owned = new Set(existing.map((achievement) => achievement.code));
  const newCodes = unlockedAchievementCodes(metrics).filter((code) => !owned.has(code));

  if (newCodes.length > 0) {
    await prisma.userAchievement.createMany({
      data: newCodes.map((code) => ({ userId, code })),
      skipDuplicates: true,
    });
  }

  return newCodes;
}
