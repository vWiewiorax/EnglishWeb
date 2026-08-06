import type { CefrLevel, StoryLength, StoryTopic } from "@prisma/client";

import type { GeneratedStory, TranslationEvaluation } from "@/lib/ai/schemas";

/**
 * Deterministic offline content used when OPENAI_API_KEY is not configured,
 * so the whole product can be run and demoed locally without credentials.
 */

const DEMO_STORIES: Record<string, { title: string; paragraphs: string[] }> = {
  TRAVEL: {
    title: "The Last Train to Porto",
    paragraphs: [
      "Marta arrived at the station ten minutes before midnight. The platform was almost empty and a cold wind pushed old tickets across the ground.",
      "She had planned this trip for months, but now, with her backpack heavy on her shoulders, she suddenly felt unsure. The train to Porto was late, and the screen showed no new information.",
      "An old man sitting on a bench smiled at her. \"The night train is always late,\" he said, \"but it always arrives.\" Marta laughed and sat down next to him. Twenty minutes later, the lights of the train appeared in the darkness.",
    ],
  },
  BUSINESS: {
    title: "The Two-Minute Pitch",
    paragraphs: [
      "Daniel had exactly two minutes to convince the investors. He walked into the meeting room, opened his laptop and realised the presentation would not load.",
      "Instead of panicking, he closed the laptop and started to talk. He described the problem his customers faced every single day and how his small team had solved it in three months.",
      "When he finished, nobody asked about the slides. The lead investor simply said, \"Send us the numbers tomorrow morning.\" Daniel left the building knowing that a clear story beats a perfect deck.",
    ],
  },
  TECHNOLOGY: {
    title: "The Model That Learned to Wait",
    paragraphs: [
      "The engineers built a system that answered every question immediately. It was fast, confident and often wrong.",
      "One afternoon, a junior developer added a single rule: before answering, the model had to write down what it did not know. The answers became slower, but far more useful.",
      "Six months later, the team removed half of their code and kept that one rule. Sometimes progress means teaching a machine to hesitate.",
    ],
  },
  DAILY_LIFE: {
    title: "Sunday Morning Bread",
    paragraphs: [
      "Every Sunday, Anna woke up before the rest of the family and baked bread. The smell slowly filled the flat and worked better than any alarm clock.",
      "Her son came to the kitchen first, still half asleep, and stole the warm crust. Her husband followed with two cups of coffee and the newspaper nobody ever finished.",
      "Nothing special happened on those mornings, and that was exactly why Anna loved them.",
    ],
  },
  SPORT: {
    title: "Four Hundred Metres",
    paragraphs: [
      "Kuba had been running the same distance for six years, always finishing second. His coach told him the problem was not his legs but the last hundred metres in his head.",
      "Before the final race of the season, he decided to stop looking at his rivals. He counted his own steps instead and listened to his breathing.",
      "He crossed the line first by a tenth of a second. It was not a new record, but for him it was a new life.",
    ],
  },
  FOOD: {
    title: "The Soup Competition",
    paragraphs: [
      "The village competition had one rule: every soup had to be made from vegetables grown in the maker's own garden.",
      "Mrs Kowalska won for eleven years in a row. In the twelfth year, a young man from the city arrived with a strange orange soup and a bag of tomatoes.",
      "Everyone expected a scandal, but Mrs Kowalska tasted his soup twice and gave him first place herself. \"Good cooking,\" she said, \"has no address.\"",
    ],
  },
  HISTORY: {
    title: "The Librarian of Alexandria",
    paragraphs: [
      "When the fire started, Kallias did not run to save the gold. He ran to the shelves and took the scrolls nobody had copied yet.",
      "He managed to carry out eleven of them before the roof fell. For the rest of his life he taught students to copy everything, twice.",
      "Historians still argue about how much was lost that night, but every library in the world follows his rule today.",
    ],
  },
  FANTASY: {
    title: "The Cartographer of Dreams",
    paragraphs: [
      "In the city of Vell, maps were drawn not from land but from dreams. Every morning, the cartographers listened to sleepers and marked new rivers on old paper.",
      "One winter, a girl described a mountain nobody had ever dreamed before. The cartographers drew it, and three days later travellers found it standing at the edge of the desert.",
      "Since then, the guild has kept one rule above all others: never draw something you would be afraid to meet.",
    ],
  },
  MEDICINE: {
    title: "The Night Shift",
    paragraphs: [
      "Doctor Nowak had eight minutes for every patient and forty patients waiting. At two in the morning, a woman came in with a headache she called \"nothing serious\".",
      "Something in her voice made him order one more test. The result changed the plan for the whole night and, as he later understood, saved her life.",
      "In the morning he wrote in his notes: listen to how people speak, not only to what they say.",
    ],
  },
  SCIENCE: {
    title: "Twelve Failed Experiments",
    paragraphs: [
      "The laboratory had failed twelve times in a row, and the funding would end in April. The team stopped talking about success and started collecting mistakes in a shared notebook.",
      "In the thirteenth attempt, they noticed a pattern hidden in the failures: the reaction only worked when the room was cold.",
      "The discovery was published a year later. The first page thanked the notebook.",
    ],
  },
  CRIME: {
    title: "The Umbrella in the Hall",
    paragraphs: [
      "Nothing was missing from the flat, and that was what worried Inspector Zawada. The windows were locked, the door was untouched, and the owner had disappeared.",
      "For two days he looked for a motive. On the third day he noticed a wet umbrella standing in the hall, although it had not rained for a week.",
      "The umbrella belonged to the neighbour who had reported the case, and it was the only lie in an otherwise perfect story.",
    ],
  },
  RANDOM: {
    title: "The Bench by the Lake",
    paragraphs: [
      "Someone put a wooden bench by the lake and never told anyone why. It appeared in early spring, painted dark green, facing the water.",
      "During the summer, people started leaving small things on it: a book, a bunch of flowers, a note with a phone number.",
      "By September the bench had become the most important place in town, and nobody knew whom to thank.",
    ],
  },
};

const LENGTH_PARAGRAPHS: Record<StoryLength, number> = { SHORT: 1, MEDIUM: 2, LONG: 3 };

const DEMO_WORDS: GeneratedStory["vocabulary"] = [
  {
    word: "arrive",
    translation: "przybyć, dotrzeć",
    partOfSpeech: "czasownik",
    exampleSentence: "We arrived at the station ten minutes early.",
    difficulty: "A2",
  },
  {
    word: "unsure",
    translation: "niepewny",
    partOfSpeech: "przymiotnik",
    exampleSentence: "She felt unsure about her decision.",
    difficulty: "B1",
  },
  {
    word: "convince",
    translation: "przekonać",
    partOfSpeech: "czasownik",
    exampleSentence: "He could not convince the investors.",
    difficulty: "B1",
  },
  {
    word: "hesitate",
    translation: "wahać się",
    partOfSpeech: "czasownik",
    exampleSentence: "Do not hesitate to ask for help.",
    difficulty: "B2",
  },
  {
    word: "crust",
    translation: "skórka (chleba)",
    partOfSpeech: "rzeczownik",
    exampleSentence: "The crust was still warm.",
    difficulty: "B2",
  },
  {
    word: "in a row",
    translation: "z rzędu, pod rząd",
    partOfSpeech: "wyrażenie",
    exampleSentence: "She won three times in a row.",
    difficulty: "B1",
  },
];

export function demoStory(input: {
  level: CefrLevel;
  length: StoryLength;
  topic: StoryTopic;
}): GeneratedStory {
  const source = DEMO_STORIES[input.topic] ?? DEMO_STORIES.RANDOM;
  const paragraphs = source.paragraphs.slice(0, LENGTH_PARAGRAPHS[input.length]);

  return {
    title: source.title,
    story: paragraphs.join("\n\n"),
    vocabulary: DEMO_WORDS,
  };
}

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

export function demoEvaluation(input: {
  story: string;
  translation: string;
}): TranslationEvaluation {
  const sourceSentences = input.story
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  const translatedSentences = input.translation
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  const coverage = Math.min(1, translatedSentences.length / Math.max(1, sourceSentences.length));
  const base = 55 + coverage * 40;

  const omittedSentences =
    translatedSentences.length < sourceSentences.length
      ? sourceSentences.slice(translatedSentences.length, translatedSentences.length + 3)
      : [];

  return {
    overallScore: clamp(base),
    grammarScore: clamp(base + 3),
    vocabularyScore: clamp(base - 2),
    meaningScore: clamp(base + 1),
    naturalnessScore: clamp(base - 4),
    summary:
      "Tryb demonstracyjny: ocena została wygenerowana lokalnie, bez modelu AI. Dodaj klucz OPENAI_API_KEY, aby otrzymywać pełną, szczegółową analizę tłumaczenia.",
    strengths: [
      "Zachowałeś podział na zdania zgodny z tekstem źródłowym.",
      "Tłumaczenie jest czytelne i spójne stylistycznie.",
    ],
    mistakes: [
      {
        original: sourceSentences[0] ?? input.story.slice(0, 80),
        userTranslation: translatedSentences[0] ?? input.translation.slice(0, 80),
        correction: translatedSentences[0] ?? "",
        explanation:
          "To przykładowa uwaga z trybu demonstracyjnego – prawdziwa analiza wskaże konkretne błędy gramatyczne i znaczeniowe.",
        category: "MEANING",
        severity: "LOW",
      },
    ],
    omittedSentences,
    improvedVersion:
      "Wzorcowe tłumaczenie jest dostępne po skonfigurowaniu klucza OPENAI_API_KEY (tryb demonstracyjny nie tłumaczy tekstu).",
  };
}
