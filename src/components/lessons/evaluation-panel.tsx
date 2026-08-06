import type { Evaluation } from "@prisma/client";
import { CheckCircle2, CircleAlert, Sparkles, XCircle } from "lucide-react";

import { ScoreRing } from "@/components/score-ring";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { TranslationMistake } from "@/lib/ai/schemas";
import { MISTAKE_CATEGORY_LABELS, SEVERITY_LABELS } from "@/lib/labels";

const SEVERITY_VARIANT: Record<string, "secondary" | "outline" | "destructive"> = {
  LOW: "outline",
  MEDIUM: "secondary",
  HIGH: "destructive",
};

export function EvaluationPanel({
  evaluation,
  translation,
}: {
  evaluation: Evaluation;
  translation: string | null;
}) {
  const mistakes = (evaluation.mistakes as unknown as TranslationMistake[]) ?? [];

  const scores = [
    { label: "Znaczenie", value: evaluation.meaningScore },
    { label: "Gramatyka", value: evaluation.grammarScore },
    { label: "Słownictwo", value: evaluation.vocabularyScore },
    { label: "Naturalność", value: evaluation.naturalnessScore },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-border/60">
        <CardContent className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <ScoreRing value={evaluation.overallScore} size={120} label="na 100" />

          <div className="flex-1 space-y-4">
            <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {scores.map((score) => (
                <div key={score.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{score.label}</span>
                    <span className="font-semibold tabular-nums">{score.value}</span>
                  </div>
                  <Progress value={score.value} className="h-1.5" />
                </div>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{evaluation.summary}</p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="mistakes">
        <TabsList className="w-full">
          <TabsTrigger value="mistakes">Błędy ({mistakes.length})</TabsTrigger>
          <TabsTrigger value="strengths">Dobrze ({evaluation.strengths.length})</TabsTrigger>
          <TabsTrigger value="omitted">Pominięte ({evaluation.omittedSentences.length})</TabsTrigger>
          <TabsTrigger value="improved">Wzorzec</TabsTrigger>
        </TabsList>

        <TabsContent value="mistakes" className="space-y-3">
          {mistakes.length === 0 ? (
            <EmptyState text="Nie znaleziono błędów – świetna robota!" />
          ) : (
            mistakes.map((mistake, index) => (
              <Card key={`${mistake.original}-${index}`} className="border-border/60">
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={SEVERITY_VARIANT[mistake.severity] ?? "secondary"}>
                      {SEVERITY_LABELS[mistake.severity] ?? mistake.severity}
                    </Badge>
                    <Badge variant="outline">
                      {MISTAKE_CATEGORY_LABELS[mistake.category] ?? mistake.category}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-sm">
                    <p className="text-muted-foreground italic">„{mistake.original}”</p>
                    <p className="flex items-start gap-2">
                      <XCircle className="mt-0.5 size-4 shrink-0 text-red-500" />
                      <span className="line-through decoration-red-500/40">
                        {mistake.userTranslation}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                      <span className="font-medium">{mistake.correction}</span>
                    </p>
                  </div>

                  <p className="rounded-xl bg-muted/60 p-3 text-sm leading-relaxed text-muted-foreground">
                    {mistake.explanation}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="strengths">
          <Card className="border-border/60">
            <CardContent>
              {evaluation.strengths.length === 0 ? (
                <EmptyState text="Brak wyróżnionych mocnych stron w tej lekcji." />
              ) : (
                <ul className="space-y-3">
                  {evaluation.strengths.map((strength) => (
                    <li key={strength} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="omitted">
          <Card className="border-border/60">
            <CardContent>
              {evaluation.omittedSentences.length === 0 ? (
                <EmptyState text="Nie pominąłeś żadnego zdania. Brawo!" />
              ) : (
                <ul className="space-y-3">
                  {evaluation.omittedSentences.map((sentence) => (
                    <li key={sentence} className="flex items-start gap-2.5 text-sm">
                      <CircleAlert className="mt-0.5 size-4 shrink-0 text-amber-500" />
                      <span className="italic">„{sentence}”</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="improved" className="space-y-4">
          <Card className="border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="size-4 text-primary" />
                Naturalniejsza wersja
              </CardTitle>
              <CardDescription>Tak przetłumaczyłby ten tekst native speaker.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-line">
                {evaluation.improvedVersion}
              </p>
            </CardContent>
          </Card>

          {translation ? (
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="text-base">Twoja wersja</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                  {translation}
                </p>
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return <p className="py-6 text-center text-sm text-muted-foreground">{text}</p>;
}
