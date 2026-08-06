import { CheckCircle2, CircleAlert, Sparkles } from "lucide-react";

import { ScoreRing } from "@/components/score-ring";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const SCORES = [
  { label: "Znaczenie", value: 92 },
  { label: "Gramatyka", value: 85 },
  { label: "Słownictwo", value: 78 },
  { label: "Naturalność", value: 81 },
];

/** Static, decorative mock of the lesson screen used on the landing page. */
export function AppPreview({ className }: { className?: string }) {
  return (
    <Card
      className={cn(
        "glass-card mx-auto max-w-5xl overflow-hidden rounded-3xl p-0 shadow-2xl shadow-primary/10",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border/60 bg-muted/40 px-4 py-3">
        <span className="size-3 rounded-full bg-red-400/80" />
        <span className="size-3 rounded-full bg-amber-400/80" />
        <span className="size-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 truncate font-mono text-xs text-muted-foreground">
          linguaflow.app/lessons/the-last-train-to-porto
        </span>
      </div>

      <div className="grid gap-0 md:grid-cols-2">
        <div className="space-y-4 border-b border-border/60 p-6 md:border-r md:border-b-0">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">B1</Badge>
            <Badge variant="outline">✈️ Podróże</Badge>
          </div>
          <h3 className="text-xl font-semibold">The Last Train to Porto</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Marta arrived at the station ten minutes before midnight. The platform was almost empty
            and a cold wind pushed old tickets across the ground. She had planned this trip for
            months, but now, with her backpack heavy on her shoulders, she suddenly felt unsure.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {["arrive", "platform", "unsure"].map((word) => (
              <span
                key={word}
                className="rounded-lg border border-border/70 bg-card px-2.5 py-1 font-mono text-xs"
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4 p-6">
          <div className="rounded-xl border border-border/70 bg-muted/30 p-4 text-sm leading-relaxed">
            Marta dotarła na dworzec dziesięć minut przed północą. Peron był niemal pusty, a zimny
            wiatr przesuwał po ziemi stare bilety…
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border/70 bg-card p-4">
            <ScoreRing value={86} size={72} />
            <div className="min-w-0 flex-1 space-y-2">
              {SCORES.map((score) => (
                <div key={score.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{score.label}</span>
                    <span className="font-medium text-foreground">{score.value}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="bg-brand-gradient h-full rounded-full"
                      style={{ width: `${score.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ul className="space-y-2 text-xs">
            <li className="flex items-start gap-2 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
              Świetnie oddane znaczenie pierwszego akapitu.
            </li>
            <li className="flex items-start gap-2 text-amber-600 dark:text-amber-400">
              <CircleAlert className="mt-0.5 size-3.5 shrink-0" />
              „felt unsure” to raczej „poczuła niepewność” niż „była niepewna”.
            </li>
            <li className="flex items-start gap-2 text-primary">
              <Sparkles className="mt-0.5 size-3.5 shrink-0" />
              +24 XP · 6 nowych słówek do fiszek
            </li>
          </ul>
        </div>
      </div>
    </Card>
  );
}
