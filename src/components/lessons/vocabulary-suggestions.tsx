"use client";

import type { LessonWord } from "@prisma/client";
import { BookMarked, Check, Loader2, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { saveVocabulary } from "@/server/actions/vocabulary";

export function VocabularySuggestions({
  lessonId,
  words,
  savedWords,
}: {
  lessonId: string;
  words: LessonWord[];
  savedWords: string[];
}) {
  const [saved, setSaved] = useState(() => new Set(savedWords));
  const [selected, setSelected] = useState(
    () => new Set(words.filter((word) => !savedWords.includes(word.word)).map((word) => word.id)),
  );
  const [isPending, setIsPending] = useState(false);

  if (words.length === 0) return null;

  const selectable = words.filter((word) => !saved.has(word.word));

  async function handleSave(target: LessonWord[]) {
    if (target.length === 0) return;

    setIsPending(true);
    const result = await saveVocabulary({
      lessonId,
      words: target.map((word) => ({
        word: word.word,
        translation: word.translation,
        partOfSpeech: word.partOfSpeech,
        exampleSentence: word.exampleSentence,
        difficulty: word.difficulty,
      })),
    });
    setIsPending(false);

    if (!result.ok) {
      toast.error(result.error);
      return;
    }

    setSaved((current) => {
      const next = new Set(current);
      for (const word of target) next.add(word.word);
      return next;
    });
    setSelected((current) => {
      const next = new Set(current);
      for (const word of target) next.delete(word.id);
      return next;
    });

    toast.success(
      result.data.saved > 0
        ? `Dodano ${result.data.saved} ${result.data.saved === 1 ? "słówko" : "słówka"} do Twojego słownika`
        : "Te słówka już masz w swoim słowniku",
    );
  }

  return (
    <Card className="border-border/60">
      <CardHeader className="gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-base">
            <BookMarked className="size-4 text-primary" />
            Najważniejsze słówka
          </CardTitle>
          <CardDescription>
            AI wybrało {words.length} słów wartych zapamiętania z tej historii.
          </CardDescription>
        </div>

        <Button
          onClick={() => handleSave(selectable.filter((word) => selected.has(word.id)))}
          disabled={isPending || selectable.length === 0 || selected.size === 0}
        >
          {isPending ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
          Dodaj do moich słówek
        </Button>
      </CardHeader>

      <CardContent className="grid gap-3 sm:grid-cols-2">
        {words.map((word) => {
          const isSaved = saved.has(word.word);

          return (
            <div
              key={word.id}
              className="flex gap-3 rounded-2xl border border-border/70 p-4 transition-colors hover:bg-muted/40"
            >
              {isSaved ? (
                <span className="mt-0.5 flex size-4.5 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-500">
                  <Check className="size-3" />
                </span>
              ) : (
                <Checkbox
                  className="mt-0.5"
                  checked={selected.has(word.id)}
                  onCheckedChange={(checked) =>
                    setSelected((current) => {
                      const next = new Set(current);
                      if (checked) next.add(word.id);
                      else next.delete(word.id);
                      return next;
                    })
                  }
                  aria-label={`Wybierz słówko ${word.word}`}
                />
              )}

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{word.word}</span>
                  <Badge variant="secondary" className="text-[10px]">
                    {word.difficulty}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{word.partOfSpeech}</span>
                </div>
                <p className="text-sm">{word.translation}</p>
                <p className="text-xs text-muted-foreground italic">„{word.exampleSentence}”</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
