"use client";

import { useRouter } from "next/navigation";
import { Loader2, SendHorizonal, Timer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ACHIEVEMENTS } from "@/lib/gamification";
import { submitTranslation } from "@/server/actions/lessons";

const MIN_CHARS = 20;

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;

export function TranslationWorkspace({
  lessonId,
  storyWordCount,
}: {
  lessonId: string;
  storyWordCount: number;
}) {
  const router = useRouter();
  const storageKey = `linguaflow:draft:${lessonId}`;

  const [value, setValue] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [isPending, setIsPending] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const draft = window.localStorage.getItem(storageKey);
    if (draft) setValue(draft);
  }, [storageKey]);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((current) => current + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      window.localStorage.setItem(storageKey, value);
    }, 400);
    return () => window.clearTimeout(timeout);
  }, [storageKey, value]);

  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
  const canSubmit = value.trim().length >= MIN_CHARS && !isPending;

  async function handleSubmit() {
    setIsPending(true);
    const result = await submitTranslation({
      lessonId,
      translation: value.trim(),
      secondsSpent: seconds,
    });
    setIsPending(false);

    if (!result.ok) {
      toast.error(result.error);
      return;
    }

    window.localStorage.removeItem(storageKey);
    toast.success(`Tłumaczenie ocenione! +${result.data.xpEarned} XP`);

    for (const code of result.data.newAchievements) {
      const achievement = ACHIEVEMENTS.find((item) => item.code === code);
      if (achievement) {
        toast.success(`Nowa odznaka: ${achievement.name}`, {
          description: achievement.description,
        });
      }
    }

    router.refresh();
  }

  return (
    <Card className="flex h-full flex-col border-border/60">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <CardTitle className="text-base">Twoje tłumaczenie</CardTitle>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
          <Timer className="size-3.5" />
          {formatTime(seconds)}
        </span>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Przetłumacz historię na język polski. Skup się na oddaniu sensu, nie na dosłowności…"
          className="min-h-[320px] flex-1 resize-y text-base leading-relaxed lg:min-h-[420px]"
          spellCheck
          aria-label="Pole tłumaczenia"
        />

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="tabular-nums">
            {value.length} znaków · {words} słów
            <span className="text-muted-foreground/70"> (oryginał: {storyWordCount} słów)</span>
          </span>
          {value.trim().length < MIN_CHARS ? (
            <span>Minimum {MIN_CHARS} znaków</span>
          ) : (
            <span className="text-emerald-600 dark:text-emerald-400">Gotowe do sprawdzenia</span>
          )}
        </div>

        <Button
          type="button"
          size="lg"
          className="h-12 w-full"
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              AI analizuje tłumaczenie…
            </>
          ) : (
            <>
              <SendHorizonal className="size-4" />
              Sprawdź tłumaczenie
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
