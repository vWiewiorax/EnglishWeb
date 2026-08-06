import Link from "next/link";
import type { Metadata } from "next";
import { Layers } from "lucide-react";

import { requireUserId } from "@/auth";
import { VocabularyList } from "@/components/vocabulary/vocabulary-list";
import { Button } from "@/components/ui/button";
import { getVocabulary } from "@/server/queries";

export const metadata: Metadata = {
  title: "Moje słówka",
  description: "Twój osobisty słownik zbudowany ze słówek z lekcji.",
};

export default async function VocabularyPage() {
  const userId = await requireUserId();
  const items = await getVocabulary(userId);

  const mastered = items.filter((item) => item.mastered).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight">Moje słówka</h1>
          <p className="text-muted-foreground">
            {items.length} słówek · {mastered} opanowanych
          </p>
        </div>

        <Button asChild variant="outline">
          <Link href="/flashcards">
            <Layers className="size-4" />
            Ćwicz fiszkami
          </Link>
        </Button>
      </div>

      <VocabularyList items={items} />
    </div>
  );
}
