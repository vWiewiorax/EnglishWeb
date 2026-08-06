import type { CefrLevel, StoryLength, StoryTopic } from "@prisma/client";

export const LEVEL_LABELS: Record<CefrLevel, string> = {
  A1: "A1 · Początkujący",
  A2: "A2 · Podstawowy",
  B1: "B1 · Średni",
  B2: "B2 · Średnio zaawansowany",
  C1: "C1 · Zaawansowany",
  C2: "C2 · Biegły",
};

export const LENGTH_LABELS: Record<StoryLength, string> = {
  SHORT: "Krótki",
  MEDIUM: "Średni",
  LONG: "Długi",
};

export const LENGTH_HINTS: Record<StoryLength, string> = {
  SHORT: "~80 słów · 3 min",
  MEDIUM: "~170 słów · 7 min",
  LONG: "~300 słów · 12 min",
};

export const TOPIC_LABELS: Record<StoryTopic, string> = {
  TRAVEL: "Podróże",
  BUSINESS: "Biznes",
  TECHNOLOGY: "Technologia",
  DAILY_LIFE: "Codzienne życie",
  SPORT: "Sport",
  FOOD: "Jedzenie",
  HISTORY: "Historia",
  FANTASY: "Fantastyka",
  MEDICINE: "Medycyna",
  SCIENCE: "Nauka",
  CRIME: "Kryminał",
  RANDOM: "Losowy",
};

export const TOPIC_EMOJI: Record<StoryTopic, string> = {
  TRAVEL: "✈️",
  BUSINESS: "💼",
  TECHNOLOGY: "💻",
  DAILY_LIFE: "🏠",
  SPORT: "🏅",
  FOOD: "🍜",
  HISTORY: "🏛️",
  FANTASY: "🐉",
  MEDICINE: "🩺",
  SCIENCE: "🔬",
  CRIME: "🕵️",
  RANDOM: "🎲",
};

export const MISTAKE_CATEGORY_LABELS: Record<string, string> = {
  GRAMMAR: "Gramatyka",
  VOCABULARY: "Słownictwo",
  MEANING: "Znaczenie",
  STYLE: "Styl",
  SPELLING: "Pisownia",
};

export const SEVERITY_LABELS: Record<string, string> = {
  LOW: "Drobny",
  MEDIUM: "Istotny",
  HIGH: "Poważny",
};

export const FLASHCARD_MODE_LABELS: Record<string, string> = {
  REVEAL: "Pokaż odpowiedź",
  MULTIPLE_CHOICE: "Wybór wielokrotny",
  TYPE_IN: "Wpisz tłumaczenie",
};
