import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export function Cta({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-brand-gradient relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-2xl shadow-primary/20 sm:px-14 sm:py-20">
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-white/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-black/10 blur-3xl" />

            <h2 className="relative text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
              Pierwsza historia czeka na Ciebie
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-base text-white/85 text-pretty sm:text-lg">
              Wybierz poziom, temat i długość tekstu. Pierwszą ocenę tłumaczenia zobaczysz w mniej
              niż dziesięć sekund.
            </p>
            <div className="relative mt-9">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="h-12 px-8 text-base font-semibold"
              >
                <Link href={isLoggedIn ? "/lessons/new" : "/register"}>
                  Rozpocznij naukę
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
