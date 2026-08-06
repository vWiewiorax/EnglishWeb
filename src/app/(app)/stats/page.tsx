import type { Metadata } from "next";
import { eachDayOfInterval, format, subDays } from "date-fns";
import { pl } from "date-fns/locale";
import { BarChart3, Clock, Flame, Percent, Trophy, Zap } from "lucide-react";

import { requireUserId } from "@/auth";
import { StatCard } from "@/components/app/stat-card";
import { StatsCharts, type DailyPoint } from "@/components/stats/stats-charts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { startOfUtcDay } from "@/lib/gamification";
import { LEVEL_LABELS, TOPIC_EMOJI, TOPIC_LABELS } from "@/lib/labels";
import { getStatistics } from "@/server/queries";

export const metadata: Metadata = {
  title: "Statystyki",
  description: "Wykresy XP, lekcji, słówek, skuteczności i czasu nauki.",
};

export default async function StatsPage() {
  const userId = await requireUserId();
  const stats = await getStatistics(userId);

  const byDate = new Map(
    stats.activities.map((activity) => [format(activity.date, "yyyy-MM-dd"), activity]),
  );

  const days = eachDayOfInterval({
    start: startOfUtcDay(subDays(new Date(), 29)),
    end: startOfUtcDay(new Date()),
  });

  const data: DailyPoint[] = days.map((day) => {
    const key = format(day, "yyyy-MM-dd");
    const activity = byDate.get(key);

    return {
      label: format(day, "d MMM", { locale: pl }),
      xp: activity?.xpEarned ?? 0,
      lessons: activity?.lessonsCompleted ?? 0,
      words: activity?.wordsLearned ?? 0,
      minutes: Math.round((activity?.secondsStudied ?? 0) / 60),
      score:
        activity && activity.scoreCount > 0
          ? Math.round(activity.scoreSum / activity.scoreCount)
          : null,
    };
  });

  const totalMinutes = Math.round(stats.totalSeconds / 60);
  const maxLevelCount = Math.max(1, ...stats.levelBuckets.map((bucket) => bucket._count._all));
  const maxTopicCount = Math.max(1, ...stats.topicBuckets.map((bucket) => bucket._count._all));

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight">Statystyki</h1>
        <p className="text-muted-foreground">Twoje postępy z ostatnich 30 dni.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={Zap} label="Łączne XP" value={stats.user.xp} accent="amber" />
        <StatCard
          icon={Trophy}
          label="Poziom"
          value={`${stats.level.level} · ${stats.level.title}`}
        />
        <StatCard
          icon={BarChart3}
          label="Ukończone lekcje"
          value={stats.completedLessons}
          accent="emerald"
        />
        <StatCard
          icon={Percent}
          label="Skuteczność fiszek"
          value={`${stats.reviewAccuracy}%`}
          accent="cyan"
        />
        <StatCard
          icon={Clock}
          label="Czas nauki"
          value={totalMinutes >= 60 ? `${Math.floor(totalMinutes / 60)} h ${totalMinutes % 60} min` : `${totalMinutes} min`}
        />
        <StatCard
          icon={Flame}
          label="Streak"
          value={`${stats.user.streak} dni`}
          accent="orange"
          hint={`Rekord: ${stats.user.longestStreak} dni`}
        />
      </div>

      <StatsCharts data={data} />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Lekcje według poziomu</CardTitle>
            <CardDescription>Na jakim poziomie ćwiczysz najczęściej.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.levelBuckets.length === 0 ? (
              <p className="text-sm text-muted-foreground">Brak ukończonych lekcji.</p>
            ) : (
              stats.levelBuckets.map((bucket) => (
                <div key={bucket.level} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span>{LEVEL_LABELS[bucket.level]}</span>
                    <span className="font-medium tabular-nums">{bucket._count._all}</span>
                  </div>
                  <Progress
                    value={(bucket._count._all / maxLevelCount) * 100}
                    className="h-1.5"
                  />
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Ulubione tematy</CardTitle>
            <CardDescription>Tematy, które wybierasz najchętniej.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.topicBuckets.length === 0 ? (
              <p className="text-sm text-muted-foreground">Brak ukończonych lekcji.</p>
            ) : (
              stats.topicBuckets
                .sort((a, b) => b._count._all - a._count._all)
                .map((bucket) => (
                  <div key={bucket.topic} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span>{TOPIC_EMOJI[bucket.topic]}</span>
                        {TOPIC_LABELS[bucket.topic]}
                      </span>
                      <Badge variant="secondary" className="tabular-nums">
                        {bucket._count._all}
                      </Badge>
                    </div>
                    <Progress
                      value={(bucket._count._all / maxTopicCount) * 100}
                      className="h-1.5"
                    />
                  </div>
                ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
