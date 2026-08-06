import { Brain, Clock, Gauge, HeartHandshake, LineChart, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/landing/section-heading";

const BENEFITS = [
  {
    icon: Brain,
    title: "Tłumaczenie uczy najszybciej",
    description:
      "Aktywne odtwarzanie znaczenia angażuje pamięć znacznie mocniej niż zaznaczanie odpowiedzi w testach ABC.",
  },
  {
    icon: Gauge,
    title: "Zawsze Twój poziom",
    description:
      "Historie powstają pod wybrany poziom CEFR i wplatają słówka, z którymi wciąż masz trudność.",
  },
  {
    icon: HeartHandshake,
    title: "Feedback jak od lektora",
    description:
      "AI ocenia przede wszystkim sens wypowiedzi, a błędy tłumaczy po polsku – bez oceniania i bez wstydu.",
  },
  {
    icon: Clock,
    title: "10 minut dziennie wystarczy",
    description:
      "Krótkie teksty, streak i cele dzienne sprawiają, że nauka mieści się w każdym kalendarzu.",
  },
  {
    icon: LineChart,
    title: "Widzisz swój progres",
    description:
      "Wykresy XP, skuteczności i czasu nauki pokazują czarno na białym, jak rośnie Twoja biegłość.",
  },
  {
    icon: ShieldCheck,
    title: "Twoje dane zostają Twoje",
    description:
      "Historie i tłumaczenia trzymamy w Twoim własnym koncie. Bez sprzedawania danych, bez reklam.",
  },
];

export function Benefits() {
  return (
    <section id="dlaczego-warto" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute top-1/2 -left-40 -z-10 size-[520px] -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Dlaczego warto?"
          title="Metoda, która daje efekty szybciej niż kolejna aplikacja z testami"
          description="Zamiast klikać w gotowe odpowiedzi, produkujesz język – a AI natychmiast pokazuje, co poprawić."
        />

        <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.05}>
              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <benefit.icon className="size-5" />
                </span>
                <div className="space-y-2">
                  <h3 className="font-semibold">{benefit.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
