import { subDays } from "date-fns";

import { getLevelInfo, startOfUtcDay } from "@/lib/gamification";
import { prisma } from "@/lib/prisma";

export async function getDashboardData(userId: string) {
  const [user, completedLessons, totalLessons, scoreAggregate, wordsCount, masteredCount, recent, achievements] =
    await Promise.all([
      prisma.user.findUniqueOrThrow({
        where: { id: userId },
        select: {
          name: true,
          email: true,
          image: true,
          xp: true,
          streak: true,
          longestStreak: true,
          preferredLevel: true,
          lastStudiedAt: true,
        },
      }),
      prisma.lesson.count({ where: { userId, status: "COMPLETED" } }),
      prisma.lesson.count({ where: { userId } }),
      prisma.evaluation.aggregate({
        where: { lesson: { userId } },
        _avg: { overallScore: true },
      }),
      prisma.vocabularyItem.count({ where: { userId } }),
      prisma.vocabularyItem.count({ where: { userId, mastered: true } }),
      prisma.lesson.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { evaluation: { select: { overallScore: true } } },
      }),
      prisma.userAchievement.findMany({
        where: { userId },
        orderBy: { unlockedAt: "desc" },
        select: { code: true, unlockedAt: true },
      }),
    ]);

  const unfinished = await prisma.lesson.findFirst({
    where: { userId, status: { not: "COMPLETED" } },
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true },
  });

  return {
    user,
    level: getLevelInfo(user.xp),
    completedLessons,
    totalLessons,
    averageScore: Math.round(scoreAggregate._avg.overallScore ?? 0),
    wordsCount,
    masteredCount,
    recentLessons: recent,
    achievements,
    unfinishedLesson: unfinished,
  };
}

export async function getLesson(userId: string, lessonId: string) {
  return prisma.lesson.findFirst({
    where: { id: lessonId, userId },
    include: {
      evaluation: true,
      words: { orderBy: { word: "asc" } },
    },
  });
}

export async function getLessonHistory(userId: string) {
  return prisma.lesson.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { evaluation: { select: { overallScore: true } } },
  });
}

export async function getVocabulary(userId: string) {
  return prisma.vocabularyItem.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getSavedWordSet(userId: string, words: string[]) {
  if (words.length === 0) return new Set<string>();
  const saved = await prisma.vocabularyItem.findMany({
    where: { userId, word: { in: words } },
    select: { word: true },
  });
  return new Set(saved.map((item) => item.word));
}

export async function getFlashcardDeck(userId: string) {
  return prisma.vocabularyItem.findMany({
    where: { userId },
    orderBy: [{ mastered: "asc" }, { lastReviewedAt: { sort: "asc", nulls: "first" } }],
    take: 60,
  });
}

export async function getStatistics(userId: string) {
  const since = startOfUtcDay(subDays(new Date(), 29));

  const [activities, user, levelBuckets, topicBuckets, reviews, totals] = await Promise.all([
    prisma.dailyActivity.findMany({
      where: { userId, date: { gte: since } },
      orderBy: { date: "asc" },
    }),
    prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: { xp: true, streak: true, longestStreak: true },
    }),
    prisma.lesson.groupBy({
      by: ["level"],
      where: { userId, status: "COMPLETED" },
      _count: { _all: true },
    }),
    prisma.lesson.groupBy({
      by: ["topic"],
      where: { userId, status: "COMPLETED" },
      _count: { _all: true },
    }),
    prisma.flashcardReview.groupBy({
      by: ["correct"],
      where: { userId },
      _count: { _all: true },
    }),
    prisma.lesson.aggregate({
      where: { userId, status: "COMPLETED" },
      _sum: { secondsSpent: true },
      _count: { _all: true },
    }),
  ]);

  const correctReviews = reviews.find((row) => row.correct)?._count._all ?? 0;
  const wrongReviews = reviews.find((row) => !row.correct)?._count._all ?? 0;

  return {
    activities,
    user,
    level: getLevelInfo(user.xp),
    levelBuckets,
    topicBuckets,
    reviewAccuracy:
      correctReviews + wrongReviews === 0
        ? 0
        : Math.round((correctReviews / (correctReviews + wrongReviews)) * 100),
    totalSeconds: totals._sum.secondsSpent ?? 0,
    completedLessons: totals._count._all,
  };
}

export async function getAchievements(userId: string) {
  const [unlocked, user, lessonsCompleted, perfectLessons, wordsSaved, masteredWords] =
    await Promise.all([
      prisma.userAchievement.findMany({ where: { userId } }),
      prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { xp: true, streak: true } }),
      prisma.lesson.count({ where: { userId, status: "COMPLETED" } }),
      prisma.evaluation.count({ where: { lesson: { userId }, overallScore: { gte: 90 } } }),
      prisma.vocabularyItem.count({ where: { userId } }),
      prisma.vocabularyItem.count({ where: { userId, mastered: true } }),
    ]);

  return {
    unlocked,
    metrics: {
      xp: user.xp,
      streak: user.streak,
      lessonsCompleted,
      perfectLessons,
      wordsSaved,
      masteredWords,
    },
  };
}
