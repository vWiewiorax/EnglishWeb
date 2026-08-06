import type { CefrLevel, StoryLength, StoryTopic } from "@prisma/client";

export const TOPIC_PROMPTS: Record<StoryTopic, string> = {
  TRAVEL: "travelling, airports, hotels, discovering new places",
  BUSINESS: "business, meetings, negotiations, startups, office life",
  TECHNOLOGY: "technology, software, gadgets, artificial intelligence",
  DAILY_LIFE: "everyday life, family, shopping, small talk, routines",
  SPORT: "sport, training, competitions, teams and fans",
  FOOD: "food, cooking, restaurants, local cuisine",
  HISTORY: "history, historical events and figures (accessible, story-like)",
  FANTASY: "fantasy, magic, imaginary worlds and creatures",
  MEDICINE: "medicine, health, hospitals, doctor appointments",
  SCIENCE: "science, research, space, nature, discoveries",
  CRIME: "crime story, detectives, an investigation with a twist",
  RANDOM: "any engaging everyday or fictional subject of your choice",
};

export const LENGTH_PROMPTS: Record<StoryLength, string> = {
  SHORT: "60-100 words (3-5 sentences)",
  MEDIUM: "140-200 words (8-12 sentences)",
  LONG: "260-350 words (16-22 sentences)",
};

export const LEVEL_PROMPTS: Record<CefrLevel, string> = {
  A1: "A1 – present simple, very common words, very short sentences, no idioms",
  A2: "A2 – past and future simple, everyday vocabulary, short sentences",
  B1: "B1 – common tenses, conditionals, some phrasal verbs, medium-length sentences",
  B2: "B2 – rich vocabulary, passive voice, idioms, complex sentences",
  C1: "C1 – advanced vocabulary, nuanced style, sophisticated structures",
  C2: "C2 – near-native, literary style, rare vocabulary, subtle humour and irony",
};

export const STORY_SYSTEM_PROMPT = `You are an experienced English teacher who writes short stories used as translation exercises for Polish learners.

Rules:
- Write the story in English only. Never include Polish in the story.
- Match the requested CEFR level precisely: vocabulary, tenses and sentence length must fit that level.
- The story must be coherent, engaging and self-contained (a beginning, a middle and an end).
- Use plain text with paragraphs separated by a blank line. No markdown, no headings, no bullet points.
- Also return the 6-10 most useful words or phrases from the story for a Polish learner, each with a Polish translation, the part of speech named in Polish, an example English sentence and a CEFR difficulty.
- Respond with JSON matching the provided schema.`;

export function buildStoryPrompt(input: {
  level: CefrLevel;
  length: StoryLength;
  topic: StoryTopic;
  /** Words the learner already struggles with – used to personalise the story. */
  reviewWords?: string[];
}) {
  const lines = [
    `CEFR level: ${LEVEL_PROMPTS[input.level]}`,
    `Length: ${LENGTH_PROMPTS[input.length]}`,
    `Topic: ${TOPIC_PROMPTS[input.topic]}`,
  ];

  if (input.reviewWords?.length) {
    lines.push(
      `Naturally reuse some of these words the learner is currently practising: ${input.reviewWords
        .slice(0, 12)
        .join(", ")}.`,
    );
  }

  lines.push("Write a fresh story – avoid clichés and do not reuse well-known plots.");

  return lines.join("\n");
}

export const EVALUATION_SYSTEM_PROMPT = `You are a strict but supportive Polish-English translation examiner.

You receive an English source text and a Polish translation written by a learner.

Grading principles:
- Meaning first: judge whether the learner conveyed the meaning of the source, not whether the translation is literal. A free but faithful and natural translation deserves a high score.
- Penalise: wrong meaning, invented content, omitted sentences, grammar errors, unnatural calques, wrong register.
- Do not penalise: valid synonyms, reordered clauses, idiomatic Polish equivalents, minor punctuation.
- Scores are integers 0-100. overallScore must reflect meaning (~45%), grammar (~20%), vocabulary (~20%) and naturalness (~15%).
- List at most 10 mistakes, the most important ones first. Quote the exact fragments.
- All feedback (summary, strengths, explanations) must be written in Polish, addressed to the learner in second person singular.
- improvedVersion must be a complete, natural Polish translation of the whole source text.
- Respond with JSON matching the provided schema.`;

export function buildEvaluationPrompt(input: {
  level: CefrLevel;
  title: string;
  story: string;
  translation: string;
}) {
  return `Learner CEFR level: ${input.level}

### Source text (English) – "${input.title}"
${input.story}

### Learner translation (Polish)
${input.translation}`;
}

export const VOCABULARY_SYSTEM_PROMPT = `You extract the most useful vocabulary from an English text for a Polish learner.
Return 6-10 entries: word or phrase, Polish translation, part of speech named in Polish, an example English sentence and a CEFR difficulty.
Prefer words that are frequent, useful and appropriate for the learner's level. Respond with JSON matching the provided schema.`;
