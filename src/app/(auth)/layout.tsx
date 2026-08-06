import Link from "next/link";
import { ArrowLeft, BookOpenText, Flame, Sparkles } from "lucide-react";

import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: "Historie tworzone dla Ciebie",
    description: "Poziom CEFR, temat i długość wybierasz przed każdą lekcją.",
  },
  {
    icon: BookOpenText,
    title: "Ocena w pięciu wymiarach",
    description: "Znaczenie, gramatyka, słownictwo, naturalność i wynik końcowy 0–100.",
  },
  {
    icon: Flame,
    title: "Streak, XP i odznaki",
    description: "System motywacyjny, który sprawia, że wracasz codziennie.",
  },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-6">
          <Logo />
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8">
          <div className="w-full max-w-md">{children}</div>
        </div>

        <div className="p-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Wróć na stronę główną
          </Link>
        </div>
      </div>

      <div className="bg-brand-gradient relative hidden overflow-hidden lg:block">
        <div className="grid-backdrop absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-white/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-black/10 blur-3xl" />

        <div className="relative flex h-full flex-col justify-center gap-10 p-14 text-white">
          <div>
            <h2 className="max-w-md text-4xl font-bold tracking-tight text-balance">
              Tłumacz. Otrzymuj feedback. Zapamiętuj.
            </h2>
            <p className="mt-4 max-w-md text-white/85">
              LinguaFlow zamienia naukę angielskiego w krótkie, konkretne sesje tłumaczeniowe z
              natychmiastową oceną AI.
            </p>
          </div>

          <ul className="space-y-6">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-white/80">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
