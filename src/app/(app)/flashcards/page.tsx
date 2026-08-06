import Link from "next/link";
import type { Metadata } from "next";
import { Layers } from "lucide-react";

import { requireUserId } from "@/auth";
import { FlashcardSession } from "@/components/flashcards/flashcard-session";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getFlashcardDeck } from "@/server/queries";

export const metadata: Metadata = {
  title: "Fiszki",
  description: "Powtarzaj słówka w trzech trybach: odsłanianie, wybór wielokrotny i wpisywanie.",
};

export default async function FlashcardsPage() {
  const userId = await requireUserId();
  const deck = await getFlashcardDeck(userId);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight">Fiszki</h1>
        <p className="text-muted-foreground">
          Talia powstaje automatycznie z Twoich słówek – najpierw te, których jeszcze nie
          opanowałeś.
        </p>
      </div>

      {deck.length < 4 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Layers className="size-6" />
            </span>
            <div className="space-y-1">
              <p className="font-medium">Potrzebujesz co najmniej 4 słówek</p>
              <p className="text-sm text-muted-foreground">
                Ukończ lekcję i dodaj proponowane słownictwo, aby wygenerować fiszki.
              </p>
            </div>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/lessons/new">Nowa lekcja</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/vocabulary">Moje słówka</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <FlashcardSession deck={deck} />
      )}
    </div>
  );
}
