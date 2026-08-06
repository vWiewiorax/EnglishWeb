import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/landing/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_ITEMS = [
  {
    question: "Czy muszę tłumaczyć słowo w słowo?",
    answer:
      "Nie. AI ocenia przede wszystkim zgodność znaczeniową – swobodne, ale wierne i naturalne tłumaczenie dostaje wyższą notę niż kalka językowa. Dodatkowo osobno oceniana jest gramatyka, słownictwo i naturalność.",
  },
  {
    question: "Skąd biorą się historie?",
    answer:
      "Każda historia jest generowana przez model językowy na podstawie wybranego poziomu CEFR, długości i tematu. Aplikacja wplata też słówka, które wcześniej zapisałeś i których jeszcze nie oznaczyłeś jako opanowane.",
  },
  {
    question: "Jakie poziomy są obsługiwane?",
    answer:
      "Wszystkie poziomy CEFR od A1 do C2. Poziom zmieniasz przy każdej lekcji, a aplikacja zapamiętuje ostatni wybór jako domyślny.",
  },
  {
    question: "Czy mogę uczyć się na telefonie?",
    answer:
      "Tak. Interfejs jest w pełni responsywny – na telefonie historia i pole tłumaczenia układają się jedno pod drugim, a wszystkie funkcje pozostają dostępne.",
  },
  {
    question: "Co dzieje się ze słówkami z lekcji?",
    answer:
      "Po każdej lekcji AI wyciąga najważniejsze słownictwo wraz z tłumaczeniem, częścią mowy, przykładowym zdaniem i poziomem trudności. Jednym kliknięciem dodajesz je do zakładki „Moje słówka”, z której automatycznie powstają fiszki.",
  },
  {
    question: "Czy potrzebuję własnego klucza OpenAI?",
    answer:
      "Do uruchomienia projektu lokalnie wystarczy zmienna OPENAI_API_KEY w pliku .env. Bez klucza aplikacja startuje w trybie demonstracyjnym z przykładowymi historiami, więc możesz obejrzeć cały interfejs.",
  },
  {
    question: "Jak liczony jest streak i XP?",
    answer:
      "XP dostajesz za ukończone lekcje (im wyższa ocena, tym więcej), za zapisane słówka i poprawne odpowiedzi w fiszkach. Streak rośnie, gdy uczysz się w kolejnych dniach – jeden dzień przerwy zeruje licznik.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Najczęstsze pytania"
          description="Jeśli nie znajdziesz odpowiedzi, napisz do nas – chętnie pomożemy."
        />

        <Reveal delay={0.08} className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-medium">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
