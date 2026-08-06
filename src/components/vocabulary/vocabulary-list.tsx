"use client";

import type { VocabularyItem } from "@prisma/client";
import { BookMarked, Check, Heart, Search, Trash2 } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CEFR_LEVELS } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { deleteWord, setWordFavorite, setWordMastered } from "@/server/actions/vocabulary";

type Filter = "ALL" | "LEARNING" | "MASTERED" | "FAVORITE";

export function VocabularyList({ items }: { items: VocabularyItem[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [level, setLevel] = useState<string>("ALL");
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return items.filter((item) => {
      if (filter === "MASTERED" && !item.mastered) return false;
      if (filter === "LEARNING" && item.mastered) return false;
      if (filter === "FAVORITE" && !item.favorite) return false;
      if (level !== "ALL" && item.difficulty !== level) return false;
      if (!normalized) return true;
      return (
        item.word.toLowerCase().includes(normalized) ||
        item.translation.toLowerCase().includes(normalized)
      );
    });
  }, [items, query, filter, level]);

  function run(action: () => Promise<{ ok: boolean; error?: string }>, successMessage?: string) {
    startTransition(async () => {
      const result = await action();
      if (!result.ok) {
        toast.error(result.error ?? "Nie udało się zapisać zmiany");
        return;
      }
      if (successMessage) toast.success(successMessage);
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Szukaj słówka lub tłumaczenia…"
            className="h-11 pl-9"
            aria-label="Szukaj w słówkach"
          />
        </div>

        <div className="flex gap-3">
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger className="h-11 w-36" aria-label="Filtruj po poziomie">
              <SelectValue placeholder="Poziom" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Wszystkie poziomy</SelectItem>
              {CEFR_LEVELS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Tabs value={filter} onValueChange={(value) => setFilter(value as Filter)}>
            <TabsList>
              <TabsTrigger value="ALL">Wszystkie</TabsTrigger>
              <TabsTrigger value="LEARNING">W nauce</TabsTrigger>
              <TabsTrigger value="MASTERED">Opanowane</TabsTrigger>
              <TabsTrigger value="FAVORITE">Ulubione</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <BookMarked className="size-6" />
            </span>
            <p className="font-medium">Brak słówek dla wybranych filtrów</p>
            <p className="text-sm text-muted-foreground">
              Zmień filtry lub dodaj słówka po ukończeniu lekcji.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              className={cn(
                "border-border/60 transition-opacity",
                item.mastered && "bg-emerald-500/5",
                isPending && "opacity-70",
              )}
            >
              <CardContent className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{item.word}</span>
                      <Badge variant="secondary" className="text-[10px]">
                        {item.difficulty}
                      </Badge>
                    </div>
                    <p className="text-sm">{item.translation}</p>
                    <p className="text-xs text-muted-foreground">{item.partOfSpeech}</p>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={item.favorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
                    onClick={() => run(() => setWordFavorite(item.id, !item.favorite))}
                  >
                    <Heart
                      className={cn(
                        "size-4",
                        item.favorite ? "fill-rose-500 text-rose-500" : "text-muted-foreground",
                      )}
                    />
                  </Button>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground italic">
                  „{item.exampleSentence}”
                </p>

                <div className="flex items-center gap-2 border-t border-border/60 pt-3">
                  <Button
                    variant={item.mastered ? "secondary" : "outline"}
                    size="sm"
                    className="flex-1"
                    onClick={() =>
                      run(
                        () => setWordMastered(item.id, !item.mastered),
                        item.mastered ? undefined : "Świetnie! Słówko opanowane 🎉",
                      )
                    }
                  >
                    <Check className="size-3.5" />
                    {item.mastered ? "Opanowane" : "Oznacz jako opanowane"}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Usuń słówko ${item.word}`}
                    onClick={() => run(() => deleteWord(item.id), "Słówko usunięte")}
                  >
                    <Trash2 className="size-4 text-muted-foreground" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
