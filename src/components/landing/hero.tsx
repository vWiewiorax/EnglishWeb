import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { AppPreview } from "@/components/landing/app-preview";
import { Button } from "@/components/ui/button";

const STATS = [
  { value: "12", label: "tematów historii" },
  { value: "6", label: "poziomów CEFR" },
  { value: "5", label: "wymiarów oceny" },
  { value: "<10s", label: "na feedback AI" },
];

export function Hero({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[720px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div className="mx-auto w-full max-w-7xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="size-3.5 text-primary" />
              Nauka przez tłumaczenie, oceniana przez AI
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Naucz się angielskiego, <span className="text-gradient">tłumacząc historie</span>{" "}
              tworzone dla Ciebie
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              AI pisze historię na Twoim poziomie i o wybranym temacie. Ty tłumaczysz ją na polski, a
              w kilka sekund otrzymujesz ocenę znaczenia, gramatyki, słownictwa i naturalności –
              wraz z wyjaśnieniem każdego błędu po polsku.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 w-full px-7 text-base sm:w-auto">
                <Link href={isLoggedIn ? "/lessons/new" : "/register"}>
                  Rozpocznij naukę
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full px-7 text-base sm:w-auto"
              >
                <Link href="#jak-to-dziala">Zobacz, jak to działa</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-3.5 fill-amber-400 text-amber-400" />
                ))}
              </span>
              Bez karty kredytowej · konto darmowe
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="mt-16">
          <AppPreview />
        </Reveal>

        <Reveal delay={0.3}>
          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-border/60 pt-10 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="text-3xl font-bold tracking-tight">{stat.value}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
