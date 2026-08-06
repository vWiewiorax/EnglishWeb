import { BarChart3, LayoutDashboard, Layers, PenLine } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/landing/section-heading";
import { Card } from "@/components/ui/card";

const SHOTS = [
  {
    icon: LayoutDashboard,
    title: "Panel użytkownika",
    description: "XP, streak, poziom, skuteczność i przycisk „Kontynuuj naukę”.",
  },
  {
    icon: PenLine,
    title: "Widok lekcji",
    description: "Historia po lewej, pole tłumaczenia po prawej, licznik znaków.",
  },
  {
    icon: Layers,
    title: "Fiszki",
    description: "Trzy tryby powtórek generowane z Twoich słówek.",
  },
  {
    icon: BarChart3,
    title: "Statystyki",
    description: "Wykresy XP, lekcji, słówek i czasu nauki z ostatnich 30 dni.",
  },
];

export function Screenshots() {
  return (
    <section id="podglad" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Podgląd"
          title="Zobacz aplikację w środku"
          description="Poniżej makiety najważniejszych ekranów – w aplikacji wyglądają dokładnie tak samo, tylko z Twoimi danymi."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {SHOTS.map((shot, index) => (
            <Reveal key={shot.title} delay={index * 0.06}>
              <Card className="overflow-hidden border-border/60 p-0">
                <div className="relative flex aspect-16/10 items-center justify-center bg-gradient-to-br from-primary/12 via-muted/40 to-cyan-500/10">
                  <div className="grid-backdrop absolute inset-0 opacity-60" />
                  <div className="relative flex flex-col items-center gap-3 text-center">
                    <span className="bg-brand-gradient flex size-14 items-center justify-center rounded-2xl text-white shadow-xl shadow-primary/25">
                      <shot.icon className="size-6" />
                    </span>
                    <span className="rounded-full border border-border/60 bg-background/80 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur">
                      zrzut ekranu · placeholder
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5 p-5">
                  <h3 className="font-semibold">{shot.title}</h3>
                  <p className="text-sm text-muted-foreground">{shot.description}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
