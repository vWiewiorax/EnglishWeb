# LinguaFlow

Nowoczesna aplikacja SaaS do nauki angielskiego przez **tłumaczenie historii generowanych przez AI**.
Użytkownik wybiera poziom CEFR, długość i temat, AI pisze historię po angielsku, a następnie ocenia
tłumaczenie na polski – z naciskiem na **zgodność znaczenia**, nie dosłowność.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · Prisma ORM · PostgreSQL ·
Auth.js (NextAuth v5) · OpenAI API · React Hook Form · Zod · Framer Motion · Recharts · Lucide

## Funkcje

- **Landing page** – hero, jak to działa, korzyści, funkcje, zrzuty ekranu, FAQ, CTA, stopka
- **Auth** – rejestracja, logowanie (hasło + Google), reset hasła przez e-mail
- **Panel** – XP, poziom, streak, ukończone lekcje, skuteczność, ostatnia aktywność, „Kontynuuj naukę”
- **Generator lekcji** – poziom A1–C2, długość (krótki/średni/długi), 12 tematów
- **Widok lekcji** – historia po lewej, pole tłumaczenia z licznikiem znaków i czasem po prawej
- **Ocena AI** – wynik 0–100 + gramatyka, słownictwo, znaczenie, naturalność, lista błędów z
  wyjaśnieniami po polsku, pominięte zdania, naturalniejsza wersja
- **Słówka** – automatyczna ekstrakcja z lekcji, własny słownik z wyszukiwaniem, filtrami,
  ulubionymi, oznaczaniem jako opanowane i usuwaniem
- **Fiszki** – tryby: pokaż odpowiedź, wybór wielokrotny, wpisz tłumaczenie
- **Statystyki** – wykresy XP, lekcji, słówek, skuteczności i czasu nauki (30 dni)
- **Gamifikacja** – poziomy, XP, streak, 12 odznak, paski postępu
- **UX** – dark mode, pełna responsywność, skeletony, toasty, obsługa błędów, SEO (metadata,
  sitemap, robots)

## Szybki start

```bash
# 1. Zależności
npm install

# 2. Zmienne środowiskowe
cp .env.example .env
#    uzupełnij DATABASE_URL, AUTH_SECRET (openssl rand -base64 32) i opcjonalnie OPENAI_API_KEY

# 3. Baza danych (przykład: Postgres w Dockerze)
docker run -d --name lf-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=linguaflow \
  -p 5432:5432 postgres:16

# 4. Migracje + dane demonstracyjne
npm run db:deploy
npm run db:seed

# 5. Start
npm run dev
```

Aplikacja: http://localhost:3000

Konto demonstracyjne po `npm run db:seed`: **demo@linguaflow.app** / **demo1234**

## Zmienne środowiskowe

| Zmienna | Wymagana | Opis |
| --- | --- | --- |
| `DATABASE_URL` | tak | Connection string PostgreSQL |
| `AUTH_SECRET` | tak | Sekret Auth.js (`openssl rand -base64 32`) |
| `AUTH_URL` / `NEXT_PUBLIC_APP_URL` | tak | Adres aplikacji (`http://localhost:3000`) |
| `OPENAI_API_KEY` | nie | Bez klucza działa tryb demonstracyjny (lokalne historie i oceny) |
| `OPENAI_MODEL` | nie | Domyślnie `gpt-4o-mini` |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | nie | Logowanie Google (redirect: `/api/auth/callback/google`) |
| `SMTP_*`, `EMAIL_FROM` | nie | Reset hasła e-mailem; bez SMTP link trafia do logów serwera |

## Skrypty

| Skrypt | Opis |
| --- | --- |
| `npm run dev` | Serwer deweloperski |
| `npm run build` / `npm start` | Build produkcyjny i start |
| `npm run lint` / `npm run typecheck` | ESLint i TypeScript |
| `npm run db:migrate` / `db:deploy` | Migracje (dev / produkcja) |
| `npm run db:seed` / `db:studio` | Dane demo / Prisma Studio |

## Struktura projektu

```
prisma/
  schema.prisma          # modele: User, Lesson, Evaluation, VocabularyItem, ...
  seed.ts                # konto demo + przykładowe lekcje i słówka
src/
  app/
    (auth)/              # login, register, forgot-password, reset-password
    (app)/               # dashboard, lessons, vocabulary, flashcards, stats, achievements
    page.tsx             # landing page
  components/
    landing/ auth/ app/ lessons/ vocabulary/ flashcards/ stats/ ui/
  lib/
    ai/                  # client, prompts, schemas (JSON), tryb demo
    gamification.ts      # poziomy, XP, streak, osiągnięcia
    validations.ts       # schematy Zod
  server/
    actions/             # Server Actions (auth, lessons, vocabulary, flashcards)
    queries.ts           # zapytania do bazy dla widoków
  auth.ts, auth.config.ts, middleware.ts
```

## Warstwa AI

- `src/lib/ai/prompts.ts` – prompty systemowe i buildery (poziom CEFR, temat, długość). Prompt
  oceniający wprost wymaga, aby priorytetem była zgodność znaczenia, a nie dosłowność.
- `src/lib/ai/schemas.ts` – schematy Zod oraz JSON Schema wysyłane do OpenAI
  (`response_format: json_schema`), dzięki czemu odpowiedzi są w pełni ustrukturyzowane.
- `src/lib/ai/demo.ts` – deterministyczne historie i heurystyczna ocena, gdy brak `OPENAI_API_KEY`.

## Wdrożenie na Vercel

1. Zaimportuj repozytorium w Vercel.
2. Dodaj bazę Postgres (Vercel Postgres, Neon, Supabase) i ustaw `DATABASE_URL`.
3. Ustaw pozostałe zmienne środowiskowe (`AUTH_SECRET`, `AUTH_URL`, `NEXT_PUBLIC_APP_URL`,
   `OPENAI_API_KEY`, opcjonalnie Google i SMTP).
4. Build command: `prisma generate && next build` (domyślny `npm run build`).
5. Po pierwszym wdrożeniu uruchom migracje: `npx prisma migrate deploy`.
