import type { CefrLevel, StoryLength, StoryTopic } from "@prisma/client";

import { completeJson, isAiConfigured } from "@/lib/ai/client";
import { demoEvaluation, demoStory } from "@/lib/ai/demo";
import {
  EVALUATION_SYSTEM_PROMPT,
  STORY_SYSTEM_PROMPT,
  VOCABULARY_SYSTEM_PROMPT,
  buildEvaluationPrompt,
  buildStoryPrompt,
} from "@/lib/ai/prompts";
import {
  evaluationJsonSchema,
  evaluationSchema,
  storyJsonSchema,
  storySchema,
  vocabularyExtractionJsonSchema,
  type GeneratedStory,
  type GeneratedWord,
  type TranslationEvaluation,
} from "@/lib/ai/schemas";

export type { GeneratedStory, GeneratedWord, TranslationEvaluation };

export async function generateStory(input: {
  level: CefrLevel;
  length: StoryLength;
  topic: StoryTopic;
  reviewWords?: string[];
}): Promise<GeneratedStory> {
  if (!isAiConfigured()) {
    return demoStory(input);
  }

  const raw = await completeJson<unknown>({
    systemPrompt: STORY_SYSTEM_PROMPT,
    userPrompt: buildStoryPrompt(input),
    jsonSchema: storyJsonSchema,
    temperature: 0.9,
  });

  return storySchema.parse(raw);
}

export async function evaluateTranslation(input: {
  level: CefrLevel;
  title: string;
  story: string;
  translation: string;
}): Promise<TranslationEvaluation> {
  if (!isAiConfigured()) {
    return demoEvaluation(input);
  }

  const raw = await completeJson<unknown>({
    systemPrompt: EVALUATION_SYSTEM_PROMPT,
    userPrompt: buildEvaluationPrompt(input),
    jsonSchema: evaluationJsonSchema,
    temperature: 0.2,
  });

  return evaluationSchema.parse(raw);
}

export async function extractVocabulary(input: {
  level: CefrLevel;
  story: string;
}): Promise<GeneratedWord[]> {
  if (!isAiConfigured()) {
    return demoStory({ level: input.level, length: "SHORT", topic: "RANDOM" }).vocabulary;
  }

  const raw = await completeJson<{ vocabulary: unknown }>({
    systemPrompt: VOCABULARY_SYSTEM_PROMPT,
    userPrompt: `Learner CEFR level: ${input.level}\n\n${input.story}`,
    jsonSchema: vocabularyExtractionJsonSchema,
    temperature: 0.4,
  });

  return storySchema.shape.vocabulary.parse(raw.vocabulary);
}
