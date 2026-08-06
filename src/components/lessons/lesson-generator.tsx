"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { LENGTH_HINTS, LENGTH_LABELS, LEVEL_LABELS, TOPIC_EMOJI, TOPIC_LABELS } from "@/lib/labels";
import { cn } from "@/lib/utils";
import {
  CEFR_LEVELS,
  STORY_LENGTHS,
  STORY_TOPICS,
  generateLessonSchema,
  type GenerateLessonInput,
} from "@/lib/validations";
import { generateLesson } from "@/server/actions/lessons";

export function LessonGenerator({ defaultLevel }: { defaultLevel: GenerateLessonInput["level"] }) {
  const router = useRouter();

  const form = useForm<GenerateLessonInput>({
    resolver: zodResolver(generateLessonSchema),
    defaultValues: { level: defaultLevel, length: "MEDIUM", topic: "RANDOM" },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: GenerateLessonInput) {
    const result = await generateLesson(values);

    if (!result.ok) {
      toast.error(result.error);
      return;
    }

    router.push(`/lessons/${result.data.lessonId}`);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle>Poziom języka</CardTitle>
            <CardDescription>Wybierz poziom CEFR, na którym chcesz ćwiczyć.</CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="level"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                      {CEFR_LEVELS.map((level) => (
                        <OptionButton
                          key={level}
                          selected={field.value === level}
                          onClick={() => field.onChange(level)}
                          title={level}
                          subtitle={LEVEL_LABELS[level].split("· ")[1]}
                        />
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle>Długość tekstu</CardTitle>
            <CardDescription>Krótszy tekst to szybsza lekcja, dłuższy – więcej XP.</CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="length"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {STORY_LENGTHS.map((length) => (
                        <OptionButton
                          key={length}
                          selected={field.value === length}
                          onClick={() => field.onChange(length)}
                          title={LENGTH_LABELS[length]}
                          subtitle={LENGTH_HINTS[length]}
                        />
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle>Temat</CardTitle>
            <CardDescription>
              Wybierz coś, co Cię interesuje – albo zdaj się na losowanie.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                      {STORY_TOPICS.map((topic) => (
                        <OptionButton
                          key={topic}
                          selected={field.value === topic}
                          onClick={() => field.onChange(topic)}
                          title={`${TOPIC_EMOJI[topic]} ${TOPIC_LABELS[topic]}`}
                        />
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="sticky bottom-4 z-10">
          <Button
            type="submit"
            size="lg"
            className="h-14 w-full text-base shadow-xl shadow-primary/20"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-5 animate-spin" />
                AI pisze Twoją historię…
              </>
            ) : (
              <>
                <Sparkles className="size-5" />
                Generuj historię
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}

function OptionButton({
  selected,
  onClick,
  title,
  subtitle,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  subtitle?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "rounded-2xl border p-4 text-left transition-all",
        selected
          ? "border-primary bg-primary/5 shadow-sm ring-2 ring-primary/25"
          : "border-border/70 hover:border-primary/40 hover:bg-muted/50",
      )}
    >
      <span className="block text-sm font-semibold">{title}</span>
      {subtitle ? (
        <span className="mt-0.5 block text-xs text-muted-foreground">{subtitle}</span>
      ) : null}
    </button>
  );
}
