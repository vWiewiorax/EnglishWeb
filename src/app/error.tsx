"use client";

import { TriangleAlert } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <TriangleAlert className="size-7" />
      </span>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Coś poszło nie tak</h1>
        <p className="max-w-md text-muted-foreground">
          Wystąpił nieoczekiwany błąd. Spróbuj ponownie – jeśli problem się powtarza, odśwież stronę.
        </p>
      </div>
      <Button onClick={reset}>Spróbuj ponownie</Button>
    </div>
  );
}
