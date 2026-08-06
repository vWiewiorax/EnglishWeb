import { Zap } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import type { LevelInfo } from "@/lib/gamification";
import { cn } from "@/lib/utils";

export function LevelProgress({ level, className }: { level: LevelInfo; className?: string }) {
  return (
    <div className={cn("space-y-2 rounded-2xl border border-border/60 bg-card p-4", className)}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="bg-brand-gradient flex size-6 items-center justify-center rounded-lg text-[11px] font-bold text-white">
            {level.level}
          </span>
          {level.title}
        </span>
        <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
          <Zap className="size-3.5 text-amber-500" />
          {level.totalXp} XP
        </span>
      </div>
      <Progress value={level.progress} className="h-2" />
      <p className="text-xs text-muted-foreground">
        {level.xpForNextLevel - level.xpIntoLevel} XP do poziomu {level.level + 1}
      </p>
    </div>
  );
}
