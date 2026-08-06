import { BookOpenText, PenLine, Sparkles, Trophy } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/landing/section-heading";
import { Card, CardContent } from "@/components/ui/card";

const STEPS = [
  {
    icon: Sparkles,
    title: "Wybierz i generuj",
    description:
      "Ustaw poziom CEFR, długość tekstu i temat. AI napisze świeżą historię dopasowaną do Ciebie.",
  },
  {
    icon: BookOpenText,
    title: "Czytaj po angielsku",
    description:
      "Historia pojawia się po lewej stronie ekranu. Po prawej masz duże, wygodne pole do pisania.",
  },
  {
    icon: PenLine,
    title: "Tłumacz na polski",
    description:
      "Nie tłumacz słowo w słowo – oddaj sens. Licznik znaków i autozapis pilnują Twojej pracy.",
  },
  {
    icon: Trophy,
    title: "Otrzymaj analizę",
    description:
      "Ocena 0–100, cztery wymiary jakości, lista błędów z wyjaśnieniami i wzorcowe tłumaczenie.",
  },
];

export function HowItWorks() {
  return (
    <section id="jak-to-dziala" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Jak to działa"
          title="Cztery kroki jednej lekcji"
          description="Cały cykl nauki zajmuje od 5 do 15 minut – tyle, ile masz czasu w przerwie na kawę."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07}>
              <Card className="h-full border-border/60 transition-shadow hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-brand-gradient flex size-11 items-center justify-center rounded-xl text-white shadow-lg shadow-primary/20">
                      <step.icon className="size-5" />
                    </span>
                    <span className="font-mono text-2xl font-bold text-muted-foreground/40">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
