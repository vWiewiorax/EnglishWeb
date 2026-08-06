import type { StoryLength } from "@prisma/client";

/** XP needed to advance *from* the given level to the next one. */
const xpForLevel = (level: number) => 100 + (level - 1) * 60;

export const LEVEL_TITLES = [
  "Nowicjusz",
  "Uczeń",
  "Tłumacz amator",
  "Praktyk",
  "Wprawny tłumacz",
  "Znawca",
  "Ekspert",
  "Mistrz słowa",
  "Wirtuoz",
  "Legenda",
];

export type LevelInfo = {
  level: number;
  title: string;
  xpIntoLevel: number;
  xpForNextLevel: number;
  progress: number;
  totalXp: number;
};

export function getLevelInfo(totalXp: number): LevelInfo {
  let level = 1;
  let remaining = Math.max(0, totalXp);

  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level += 1;
  }

  const xpForNextLevel = xpForLevel(level);

  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    xpIntoLevel: remaining,
    xpForNextLevel,
    progress: Math.round((remaining / xpForNextLevel) * 100),
    totalXp: Math.max(0, totalXp),
  };
}

const LENGTH_XP: Record<StoryLength, number> = { SHORT: 12, MEDIUM: 20, LONG: 30 };

/** XP awarded for a finished lesson – scaled by the score, with a bonus for great results. */
export function xpForLesson({ length, score }: { length: StoryLength; score: number }) {
  const base = LENGTH_XP[length];
  const scaled = Math.round(base * (0.4 + (Math.max(0, Math.min(100, score)) / 100) * 0.9));
  const bonus = score >= 90 ? 15 : score >= 75 ? 8 : 0;
  return scaled + bonus;
}

export const XP_PER_WORD_SAVED = 2;
export const XP_PER_CORRECT_FLASHCARD = 3;

/** Truncates a date to midnight UTC – the granularity used by DailyActivity. */
export function startOfUtcDay(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

export function nextStreak({
  lastStudiedAt,
  streak,
  now = new Date(),
}: {
  lastStudiedAt: Date | null;
  streak: number;
  now?: Date;
}) {
  if (!lastStudiedAt) return 1;

  const today = startOfUtcDay(now).getTime();
  const last = startOfUtcDay(lastStudiedAt).getTime();
  const dayMs = 24 * 60 * 60 * 1000;

  if (last === today) return Math.max(1, streak);
  if (today - last === dayMs) return streak + 1;
  return 1;
}

export type AchievementDefinition = {
  code: string;
  name: string;
  description: string;
  icon: string;
  target: number;
  metric: keyof AchievementMetrics;
};

export type AchievementMetrics = {
  lessonsCompleted: number;
  xp: number;
  streak: number;
  wordsSaved: number;
  masteredWords: number;
  perfectLessons: number;
};

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    code: "FIRST_LESSON",
    name: "Pierwszy krok",
    description: "Ukończ swoją pierwszą lekcję",
    icon: "Sparkles",
    metric: "lessonsCompleted",
    target: 1,
  },
  {
    code: "TEN_LESSONS",
    name: "Rozpędzony",
    description: "Ukończ 10 lekcji",
    icon: "Rocket",
    metric: "lessonsCompleted",
    target: 10,
  },
  {
    code: "FIFTY_LESSONS",
    name: "Maratończyk",
    description: "Ukończ 50 lekcji",
    icon: "Trophy",
    metric: "lessonsCompleted",
    target: 50,
  },
  {
    code: "STREAK_3",
    name: "Trzy dni z rzędu",
    description: "Utrzymaj streak 3 dni",
    icon: "Flame",
    metric: "streak",
    target: 3,
  },
  {
    code: "STREAK_7",
    name: "Tydzień ognia",
    description: "Utrzymaj streak 7 dni",
    icon: "Flame",
    metric: "streak",
    target: 7,
  },
  {
    code: "STREAK_30",
    name: "Miesiąc dyscypliny",
    description: "Utrzymaj streak 30 dni",
    icon: "CalendarCheck",
    metric: "streak",
    target: 30,
  },
  {
    code: "XP_500",
    name: "Zbieracz XP",
    description: "Zdobądź 500 XP",
    icon: "Zap",
    metric: "xp",
    target: 500,
  },
  {
    code: "XP_2000",
    name: "Kolekcjoner XP",
    description: "Zdobądź 2000 XP",
    icon: "Zap",
    metric: "xp",
    target: 2000,
  },
  {
    code: "WORDS_50",
    name: "Słownikowy zapas",
    description: "Zapisz 50 słówek",
    icon: "BookMarked",
    metric: "wordsSaved",
    target: 50,
  },
  {
    code: "MASTERED_25",
    name: "Opanowane",
    description: "Oznacz 25 słówek jako opanowane",
    icon: "GraduationCap",
    metric: "masteredWords",
    target: 25,
  },
  {
    code: "PERFECT_1",
    name: "Perfekcjonista",
    description: "Zdobądź 90+ punktów w lekcji",
    icon: "Target",
    metric: "perfectLessons",
    target: 1,
  },
  {
    code: "PERFECT_10",
    name: "Precyzja",
    description: "Zdobądź 90+ punktów w 10 lekcjach",
    icon: "Crosshair",
    metric: "perfectLessons",
    target: 10,
  },
];

export function unlockedAchievementCodes(metrics: AchievementMetrics) {
  return ACHIEVEMENTS.filter((achievement) => metrics[achievement.metric] >= achievement.target).map(
    (achievement) => achievement.code,
  );
}
