import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Sparkles } from "lucide-react";

import { requireUserId } from "@/auth";
import { EvaluationPanel } from "@/components/lessons/evaluation-panel";
import { TranslationWorkspace } from "@/components/lessons/translation-workspace";
import { VocabularySuggestions } from "@/components/lessons/vocabulary-suggestions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LEVEL_LABELS, TOPIC_EMOJI, TOPIC_LABELS } from "@/lib/labels";
import { getLesson, getSavedWordSet } from "@/server/queries";

export const metadata: Metadata = {
  title: "Lekcja",
};

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const userId = await requireUserId();
  const lesson = await getLesson(userId, id);

  if (!lesson) {
    notFound();
  }

  const savedWords = await getSavedWordSet(
    userId,
    lesson.words.map((word) => word.word),
  );

  const paragraphs = lesson.story.split(/\n{2,}/).filter(Boolean);
  const isCompleted = Boolean(lesson.evaluation);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button asChild variant="ghost" className="-ml-2 w-fit">
          <Link href="/lessons">
            <ArrowLeft className="size-4" />
            Moje lekcje
          </Link>
        </Button>

        {isCompleted ? (
          <Button asChild>
            <Link href="/lessons/new">
              <Sparkles className="size-4" />
              Wygeneruj kolejną historię
            </Link>
          </Button>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/60">
          <CardHeader className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{lesson.level}</Badge>
              <Badge variant="outline">
                {TOPIC_EMOJI[lesson.topic]} {TOPIC_LABELS[lesson.topic]}
              </Badge>
              <Badge variant="outline">{lesson.wordCount} słów</Badge>
            </div>
            <CardTitle className="text-2xl leading-tight">{lesson.title}</CardTitle>
            <p className="text-xs text-muted-foreground">{LEVEL_LABELS[lesson.level]}</p>
          </CardHeader>
          <CardContent>
            <article className="space-y-4 text-[17px] leading-relaxed">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </article>
          </CardContent>
        </Card>

        <div>
          {isCompleted ? (
            <EvaluationPanel evaluation={lesson.evaluation!} translation={lesson.translation} />
          ) : (
            <TranslationWorkspace lessonId={lesson.id} storyWordCount={lesson.wordCount} />
          )}
        </div>
      </div>

      {isCompleted ? (
        <VocabularySuggestions
          lessonId={lesson.id}
          words={lesson.words}
          savedWords={[...savedWords]}
        />
      ) : null}
    </div>
  );
}
