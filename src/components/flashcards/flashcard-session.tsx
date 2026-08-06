"use client";

import type { VocabularyItem } from "@prisma/client";
import { motion } from "framer-motion";
import { ArrowRight, Check, Eye, RotateCcw, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FLASHCARD_MODE_LABELS } from "@/lib/labels";
import { cn } from "@/lib/utils";
import { FLASHCARD_MODES } from "@/lib/validations";
import { reviewFlashcard } from "@/server/actions/flashcards";

type Mode = (typeof FLASHCARD_MODES)[number];

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const shuffle = <T,>(items: T[]) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export function FlashcardSession({ deck }: { deck: VocabularyItem[] }) {
  const [mode, setMode] = useState<Mode>("REVEAL");
  const [order, setOrder] = useState(() => shuffle(deck.map((item) => item.id)));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [answer, setAnswer] = useState("");
  const [choice, setChoice] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });

  const byId = useMemo(() => new Map(deck.map((item) => [item.id, item])), [deck]);
  const current = byId.get(order[index]);

  const options = useMemo(() => {
    if (!current) return [];
    const distractors = shuffle(
      deck.filter((item) => item.id !== current.id).map((item) => item.translation),
    ).slice(0, 3);
    return shuffle([current.translation, ...distractors]);
  }, [current, deck]);

  const isFinished = index >= order.length;

  function restart() {
    setOrder(shuffle(deck.map((item) => item.id)));
    setIndex(0);
    setRevealed(false);
    setAnswer("");
    setChoice(null);
    setScore({ correct: 0, wrong: 0 });
  }

  async function submitAnswer(correct: boolean) {
    if (!current) return;

    setScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      wrong: prev.wrong + (correct ? 0 : 1),
    }));

    const result = await reviewFlashcard({ vocabularyItemId: current.id, mode, correct });
    if (!result.ok) {
      toast.error(result.error);
    }

    setRevealed(false);
    setAnswer("");
    setChoice(null);
    setIndex((value) => value + 1);
  }

  if (isFinished) {
    const total = score.correct + score.wrong;
    const accuracy = total === 0 ? 0 : Math.round((score.correct / total) * 100);

    return (
      <Card className="border-border/60">
        <CardContent className="flex flex-col items-center gap-5 py-14 text-center">
          <span className="bg-brand-gradient flex size-14 items-center justify-center rounded-2xl text-white">
            <Sparkles className="size-7" />
          </span>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">Sesja zakończona!</h2>
            <p className="text-muted-foreground">
              {score.correct} z {total} poprawnych odpowiedzi · skuteczność {accuracy}%
            </p>
          </div>
          <Button onClick={restart} size="lg">
            <RotateCcw className="size-4" />
            Powtórz sesję
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!current) return null;

  const typedCorrect = normalize(answer) !== "" && isTranslationMatch(answer, current.translation);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={mode}
          onValueChange={(value) => {
            setMode(value as Mode);
            setRevealed(false);
            setAnswer("");
            setChoice(null);
          }}
        >
          <TabsList>
            {FLASHCARD_MODES.map((item) => (
              <TabsTrigger key={item} value={item}>
                {FLASHCARD_MODE_LABELS[item]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-3 text-sm text-muted-foreground tabular-nums">
          <span className="text-emerald-600 dark:text-emerald-400">✓ {score.correct}</span>
          <span className="text-red-500">✗ {score.wrong}</span>
          <span>
            {index + 1}/{order.length}
          </span>
        </div>
      </div>

      <Progress value={(index / order.length) * 100} className="h-1.5" />

      <motion.div key={current.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-border/60">
          <CardContent className="space-y-6 py-10">
            <div className="space-y-3 text-center">
              <div className="flex justify-center gap-2">
                <Badge variant="secondary">{current.difficulty}</Badge>
                <Badge variant="outline">{current.partOfSpeech}</Badge>
              </div>
              <h2 className="text-3xl font-bold tracking-tight">{current.word}</h2>
              <p className="text-sm text-muted-foreground italic">„{current.exampleSentence}”</p>
            </div>

            {mode === "REVEAL" ? (
              <div className="mx-auto max-w-md space-y-4">
                {revealed ? (
                  <>
                    <p className="rounded-2xl bg-muted/60 py-5 text-center text-xl font-semibold">
                      {current.translation}
                    </p>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="h-12 flex-1"
                        onClick={() => submitAnswer(false)}
                      >
                        <X className="size-4 text-red-500" />
                        Nie wiedziałem
                      </Button>
                      <Button className="h-12 flex-1" onClick={() => submitAnswer(true)}>
                        <Check className="size-4" />
                        Wiedziałem
                      </Button>
                    </div>
                  </>
                ) : (
                  <Button className="h-12 w-full" onClick={() => setRevealed(true)}>
                    <Eye className="size-4" />
                    Pokaż odpowiedź
                  </Button>
                )}
              </div>
            ) : null}

            {mode === "MULTIPLE_CHOICE" ? (
              <div className="mx-auto grid max-w-lg gap-3">
                {options.map((option) => {
                  const isSelected = choice === option;
                  const isCorrect = option === current.translation;

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={choice !== null}
                      onClick={() => {
                        setChoice(option);
                        window.setTimeout(() => submitAnswer(isCorrect), 750);
                      }}
                      className={cn(
                        "rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all",
                        choice === null && "border-border/70 hover:border-primary/50 hover:bg-muted/50",
                        choice !== null && isCorrect && "border-emerald-500 bg-emerald-500/10",
                        choice !== null &&
                          isSelected &&
                          !isCorrect &&
                          "border-red-500 bg-red-500/10",
                        choice !== null && !isSelected && !isCorrect && "opacity-50",
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {mode === "TYPE_IN" ? (
              <form
                className="mx-auto max-w-md space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!revealed) {
                    setRevealed(true);
                    return;
                  }
                  submitAnswer(typedCorrect);
                }}
              >
                <Input
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  placeholder="Wpisz tłumaczenie po polsku…"
                  className="h-12 text-center text-base"
                  disabled={revealed}
                  autoFocus
                  aria-label="Twoje tłumaczenie"
                />

                {revealed ? (
                  <div
                    className={cn(
                      "rounded-2xl p-4 text-center text-sm",
                      typedCorrect
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "bg-red-500/10 text-red-700 dark:text-red-300",
                    )}
                  >
                    {typedCorrect ? "Dokładnie tak!" : `Poprawnie: ${current.translation}`}
                  </div>
                ) : null}

                <Button type="submit" className="h-12 w-full" disabled={!answer.trim() && !revealed}>
                  {revealed ? (
                    <>
                      Następne słówko
                      <ArrowRight className="size-4" />
                    </>
                  ) : (
                    "Sprawdź"
                  )}
                </Button>
              </form>
            ) : null}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

/** Accepts any of the comma or slash separated variants of the expected translation. */
function isTranslationMatch(answer: string, expected: string) {
  const variants = expected
    .split(/[,/;]/)
    .map((variant) => normalize(variant))
    .filter(Boolean);
  const normalizedAnswer = normalize(answer);
  return variants.some(
    (variant) =>
      variant === normalizedAnswer ||
      (normalizedAnswer.length >= 4 && variant.startsWith(normalizedAnswer)),
  );
}
