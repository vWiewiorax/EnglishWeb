import Link from "next/link";
import type { Metadata } from "next";
import { formatDistanceToNow } from "date-fns";
import { pl } from "date-fns/locale";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Flame,
  Medal,
  Percent,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";

import { requireUserId } from "@/auth";
import { LevelProgress } from "@/components/app/level-progress";
import { StatCard } from "@/components/app/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ACHIEVEMENTS } from "@/lib/gamification";
import { LEVEL_LABELS, TOPIC_EMOJI, TOPIC_LABELS } from "@/lib/labels";
import { getDashboardData } from "@/server/queries";

export const metadata: Metadata = {
  title: "Panel",
  description: "Twoje XP, streak, poziom i postępy w nauce angielskiego.",
};

export default async function DashboardPage() {
  const userId = await requireUserId();
  const data = await getDashboardData(userId);

  const firstName = data.user.name?.split(" ")[0] ?? "Uczący się";
  const unlockedCodes = new Set(data.achievements.map((achievement) => achievement.code));
  const recentAchievements = ACHIEVEMENTS.filter((achievement) =>
    unlockedCodes.has(achievement.code),
  ).slice(0, 4);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight">Cześć, {firstName} 👋</h1>
          <p className="text-muted-foreground">
            {data.user.lastStudiedAt
              ? `Ostatnia aktywność ${formatDistanceToNow(data.user.lastStudiedAt, {
                  addSuffix: true,
                  locale: pl,
                })}.`
              : "Zacznij od pierwszej lekcji – zajmie Ci około 5 minut."}
          </p>
        </div>

        <Button asChild size="lg" className="h-12 px-6">
          <Link href={data.unfinishedLesson ? `/lessons/${data.unfinishedLesson.id}` : "/lessons/new"}>
            {data.unfinishedLesson ? "Kontynuuj naukę" : "Rozpocznij lekcję"}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={Zap} label="Zdobyte XP" value={data.user.xp} accent="amber" hint={`Poziom ${data.level.level} · ${data.level.title}`} />
        <StatCard
          icon={Flame}
          label="Streak"
          value={`${data.user.streak} dni`}
          accent="orange"
          hint={`Najlepszy wynik: ${data.user.longestStreak} dni`}
        />
        <StatCard
          icon={Trophy}
          label="Poziom"
          value={data.level.level}
          hint={`${data.level.xpIntoLevel}/${data.level.xpForNextLevel} XP w tym poziomie`}
        />
        <StatCard
          icon={CheckCircle2}
          label="Ukończone lekcje"
          value={data.completedLessons}
          accent="emerald"
          hint={`${data.totalLessons} wygenerowanych historii`}
        />
        <StatCard
          icon={Percent}
          label="Poprawność tłumaczeń"
          value={`${data.averageScore}%`}
          accent="cyan"
          hint="Średnia ocena końcowa"
        />
        <StatCard
          icon={BookMarked}
          label="Moje słówka"
          value={data.wordsCount}
          hint={`${data.masteredCount} oznaczonych jako opanowane`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 lg:col-span-2">
          <CardHeader>
            <CardTitle>Ostatnia aktywność</CardTitle>
            <CardDescription>Twoje najnowsze lekcje i ich wyniki.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.recentLessons.length === 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border py-12 text-center">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Sparkles className="size-6" />
                </span>
                <div className="space-y-1">
                  <p className="font-medium">Nie masz jeszcze żadnych lekcji</p>
                  <p className="text-sm text-muted-foreground">
                    Wygeneruj pierwszą historię i sprawdź swoje tłumaczenie.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/lessons/new">Wygeneruj historię</Link>
                </Button>
              </div>
            ) : (
              data.recentLessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`/lessons/${lesson.id}`}
                  className="flex items-center gap-4 rounded-xl border border-transparent px-3 py-3 transition-colors hover:border-border hover:bg-muted/50"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-lg">
                    {TOPIC_EMOJI[lesson.topic]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{lesson.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {TOPIC_LABELS[lesson.topic]} · {LEVEL_LABELS[lesson.level]} ·{" "}
                      {formatDistanceToNow(lesson.createdAt, { addSuffix: true, locale: pl })}
                    </p>
                  </div>
                  {lesson.evaluation ? (
                    <Badge variant="secondary" className="tabular-nums">
                      {lesson.evaluation.overallScore}/100
                    </Badge>
                  ) : (
                    <Badge variant="outline">W toku</Badge>
                  )}
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <LevelProgress level={data.level} />

          <Card className="border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Medal className="size-4 text-primary" />
                Odznaki
              </CardTitle>
              <CardDescription>
                {data.achievements.length} z {ACHIEVEMENTS.length} zdobytych
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {recentAchievements.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Ukończ pierwszą lekcję, aby odblokować pierwszą odznakę.
                </p>
              ) : (
                recentAchievements.map((achievement) => (
                  <div key={achievement.code} className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                      ★
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{achievement.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                ))
              )}
              <Button asChild variant="ghost" className="w-full justify-between">
                <Link href="/achievements">
                  Wszystkie osiągnięcia
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
