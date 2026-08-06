import type { Metadata } from "next";
import { Info } from "lucide-react";

import { requireUserId } from "@/auth";
import { LessonGenerator } from "@/components/lessons/lesson-generator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { isAiConfigured } from "@/lib/ai/client";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Nowa lekcja",
  description: "Wybierz poziom, długość i temat historii, którą wygeneruje AI.",
};

export default async function NewLessonPage() {
  const userId = await requireUserId();
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { preferredLevel: true },
  });

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Nowa lekcja</h1>
        <p className="text-muted-foreground">
          Ustaw parametry, a AI napisze historię dopasowaną do Twojego poziomu.
        </p>
      </div>

      {isAiConfigured() ? null : (
        <Alert>
          <Info className="size-4" />
          <AlertTitle>Tryb demonstracyjny</AlertTitle>
          <AlertDescription>
            Brak zmiennej OPENAI_API_KEY – historie i oceny pochodzą z lokalnych przykładów. Dodaj
            klucz w pliku .env, aby korzystać z pełnej analizy AI.
          </AlertDescription>
        </Alert>
      )}

      <LessonGenerator defaultLevel={user.preferredLevel} />
    </div>
  );
}
