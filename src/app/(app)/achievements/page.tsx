import type { Metadata } from "next";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import {
  Award,
  BookMarked,
  CalendarCheck,
  Crosshair,
  Flame,
  GraduationCap,
  Lock,
  Rocket,
  Sparkles,
  Target,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { requireUserId } from "@/auth";
import { LevelProgress } from "@/components/app/level-progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ACHIEVEMENTS, getLevelInfo, LEVEL_TITLES } from "@/lib/gamification";
import { cn } from "@/lib/utils";
import { getAchievements } from "@/server/queries";

const ACHIEVEMENT_ICONS: Record<string, LucideIcon> = {
  Sparkles,
  Rocket,
  Trophy,
  Flame,
  CalendarCheck,
  Zap,
  BookMarked,
  GraduationCap,
  Target,
  Crosshair,
};

export const metadata: Metadata = {
  title: "Osiągnięcia",
  description: "Odznaki, poziomy i cele, które możesz odblokować.",
};

export default async function AchievementsPage() {
  const userId = await requireUserId();
  const { unlocked, metrics } = await getAchievements(userId);

  const unlockedMap = new Map(unlocked.map((item) => [item.code, item.unlockedAt]));
  const level = getLevelInfo(metrics.xp);

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight">Osiągnięcia</h1>
        <p className="text-muted-foreground">
          Zdobyto {unlocked.length} z {ACHIEVEMENTS.length} odznak.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <LevelProgress level={level} className="lg:col-span-1" />

        <Card className="border-border/60 lg:col-span-2">
          <CardContent className="space-y-3">
            <p className="text-sm font-medium">Ścieżka poziomów</p>
            <div className="flex flex-wrap gap-2">
              {LEVEL_TITLES.map((title, index) => (
                <Badge
                  key={title}
                  variant={index + 1 <= level.level ? "default" : "outline"}
                  className={cn(index + 1 > level.level && "text-muted-foreground")}
                >
                  {index + 1}. {title}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {ACHIEVEMENTS.map((achievement) => {
          const unlockedAt = unlockedMap.get(achievement.code);
          const current = metrics[achievement.metric];
          const progress = Math.min(100, Math.round((current / achievement.target) * 100));
          const Icon = ACHIEVEMENT_ICONS[achievement.icon] ?? Award;

          return (
            <Card
              key={achievement.code}
              className={cn(
                "border-border/60 transition-colors",
                unlockedAt ? "bg-primary/5" : "opacity-90",
              )}
            >
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-xl",
                      unlockedAt
                        ? "bg-brand-gradient text-white shadow-lg shadow-primary/20"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {unlockedAt ? <Icon className="size-5" /> : <Lock className="size-5" />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{achievement.name}</p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>

                {unlockedAt ? (
                  <p className="text-xs text-primary">
                    Zdobyte {format(unlockedAt, "d MMMM yyyy", { locale: pl })}
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    <Progress value={progress} className="h-1.5" />
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {Math.min(current, achievement.target)} / {achievement.target}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
