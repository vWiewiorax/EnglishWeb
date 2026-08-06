import {
  BarChart3,
  BookMarked,
  Flame,
  Layers,
  MessagesSquare,
  Moon,
  Smartphone,
  WandSparkles,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/landing/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: WandSparkles,
    title: "Generator historii",
    description:
      "12 tematów, 6 poziomów i 3 długości tekstu. Każda historia jest nowa – nigdy nie powtarzasz tego samego zadania.",
    span: "lg:col-span-2",
  },
  {
    icon: MessagesSquare,
    title: "Szczegółowa ocena",
    description:
      "Punkty 0–100, cztery wymiary jakości, lista błędów z wyjaśnieniami i propozycja naturalniejszej wersji.",
  },
  {
    icon: BookMarked,
    title: "Moje słówka",
    description:
      "AI wyciąga najważniejsze słownictwo z lekcji. Zapisujesz je jednym kliknięciem i filtrujesz, jak chcesz.",
  },
  {
    icon: Layers,
    title: "Fiszki w 3 trybach",
    description:
      "Pokaż odpowiedź, wybór wielokrotny i wpisywanie tłumaczenia – od rozpoznawania do aktywnej produkcji.",
    span: "lg:col-span-2",
  },
  {
    icon: BarChart3,
    title: "Statystyki i wykresy",
    description: "XP, lekcje, słówka, skuteczność i czas nauki na przejrzystych wykresach.",
  },
  {
    icon: Flame,
    title: "Streak i osiągnięcia",
    description: "Poziomy, odznaki i pasek postępu, które naprawdę motywują do powrotu.",
  },
  {
    icon: Moon,
    title: "Tryb ciemny",
    description: "Dopracowany dark mode dla wieczornych sesji nauki.",
  },
  {
    icon: Smartphone,
    title: "Pełna responsywność",
    description: "Komputer, tablet i telefon – ten sam komfort pisania.",
  },
];

export function Features() {
  return (
    <section id="funkcje" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Funkcje"
          title="Wszystko, czego potrzebujesz do codziennej nauki"
          description="Kompletny zestaw narzędzi: od generowania materiału, przez ocenę, aż po powtórki i statystyki."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.04} className={cn(feature.span)}>
              <Card className="group h-full border-border/60 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
                <CardContent className="space-y-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="size-5" />
                  </span>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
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
