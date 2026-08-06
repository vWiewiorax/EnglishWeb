import Link from "next/link";
import type { Metadata } from "next";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { ArrowRight, Sparkles } from "lucide-react";

import { requireUserId } from "@/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LENGTH_LABELS, TOPIC_EMOJI, TOPIC_LABELS } from "@/lib/labels";
import { getLessonHistory } from "@/server/queries";

export const metadata: Metadata = {
  title: "Moje lekcje",
  description: "Historia wygenerowanych lekcji i uzyskanych ocen.",
};

export default async function LessonsPage() {
  const userId = await requireUserId();
  const lessons = await getLessonHistory(userId);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight">Moje lekcje</h1>
          <p className="text-muted-foreground">
            {lessons.length === 0
              ? "Tu pojawią się wszystkie wygenerowane historie."
              : `${lessons.length} ostatnich historii i ich wyniki.`}
          </p>
        </div>

        <Button asChild>
          <Link href="/lessons/new">
            <Sparkles className="size-4" />
            Nowa lekcja
          </Link>
        </Button>
      </div>

      {lessons.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles className="size-6" />
            </span>
            <div className="space-y-1">
              <p className="font-medium">Brak lekcji</p>
              <p className="text-sm text-muted-foreground">
                Wygeneruj pierwszą historię i przetłumacz ją na polski.
              </p>
            </div>
            <Button asChild>
              <Link href="/lessons/new">Rozpocznij naukę</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {lessons.map((lesson) => (
            <Link key={lesson.id} href={`/lessons/${lesson.id}`} className="group">
              <Card className="h-full border-border/60 transition-all group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/5">
                <CardContent className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-lg">
                        {TOPIC_EMOJI[lesson.topic]}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{lesson.title}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {format(lesson.createdAt, "d MMMM yyyy, HH:mm", { locale: pl })}
                        </p>
                      </div>
                    </div>

                    {lesson.evaluation ? (
                      <Badge variant="secondary" className="shrink-0 tabular-nums">
                        {lesson.evaluation.overallScore}/100
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="shrink-0">
                        W toku
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Badge variant="outline">{lesson.level}</Badge>
                    <Badge variant="outline">{TOPIC_LABELS[lesson.topic]}</Badge>
                    <Badge variant="outline">{LENGTH_LABELS[lesson.length]}</Badge>
                    {lesson.xpEarned > 0 ? (
                      <span className="text-muted-foreground">+{lesson.xpEarned} XP</span>
                    ) : null}
                    <ArrowRight className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
