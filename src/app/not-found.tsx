import Link from "next/link";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 text-center">
      <span className="bg-brand-gradient flex size-14 items-center justify-center rounded-2xl text-white">
        <Compass className="size-7" />
      </span>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Nie znaleziono strony</h1>
        <p className="max-w-md text-muted-foreground">
          Ta lekcja lub podstrona nie istnieje albo nie należy do Twojego konta.
        </p>
      </div>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/dashboard">Wróć do panelu</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Strona główna</Link>
        </Button>
      </div>
    </div>
  );
}
