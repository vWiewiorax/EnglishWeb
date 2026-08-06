import Link from "next/link";

import { Logo } from "@/components/logo";

const FOOTER_LINKS = [
  {
    title: "Produkt",
    links: [
      { href: "#jak-to-dziala", label: "Jak to działa" },
      { href: "#funkcje", label: "Funkcje" },
      { href: "#podglad", label: "Podgląd" },
      { href: "#faq", label: "FAQ" },
    ],
  },
  {
    title: "Nauka",
    links: [
      { href: "/register", label: "Rozpocznij naukę" },
      { href: "/login", label: "Zaloguj się" },
      { href: "/dashboard", label: "Panel" },
      { href: "/flashcards", label: "Fiszki" },
    ],
  },
  {
    title: "Informacje",
    links: [
      { href: "#faq", label: "Pomoc" },
      { href: "#faq", label: "Prywatność" },
      { href: "#faq", label: "Regulamin" },
      { href: "#faq", label: "Kontakt" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/20">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Nauka angielskiego przez tłumaczenie historii generowanych przez AI. Zbudowane w
              Next.js 15.
            </p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title} className="space-y-3">
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} LinguaFlow. Projekt demonstracyjny.</p>
          <p>Zbudowane z Next.js, Prisma, Tailwind CSS i OpenAI.</p>
        </div>
      </div>
    </footer>
  );
}
