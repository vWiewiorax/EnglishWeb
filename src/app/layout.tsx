import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "LinguaFlow – nauka angielskiego przez tłumaczenie z AI",
    template: "%s · LinguaFlow",
  },
  description:
    "Ucz się angielskiego, tłumacząc historie generowane przez AI. Otrzymuj natychmiastową, szczegółową ocenę tłumaczenia, buduj własny słownik i utrzymuj streak.",
  keywords: [
    "nauka angielskiego",
    "tłumaczenie",
    "AI",
    "fiszki",
    "słownictwo",
    "kurs angielskiego online",
  ],
  authors: [{ name: "LinguaFlow" }],
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: appUrl,
    siteName: "LinguaFlow",
    title: "LinguaFlow – nauka angielskiego przez tłumaczenie z AI",
    description:
      "Tłumacz historie generowane przez AI i otrzymuj szczegółową ocenę w kilka sekund.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LinguaFlow",
    description: "Nauka angielskiego przez tłumaczenie historii generowanych przez AI.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d16" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} font-sans antialiased`}>
        <ThemeProvider>
          {children}
          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
