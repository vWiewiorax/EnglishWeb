import { z } from "zod";

import { CEFR_LEVELS } from "@/lib/validations";

/** ---------------------------------------------------------------- Story */

export const storySchema = z.object({
  title: z.string().min(2).max(120),
  story: z.string().min(20),
  vocabulary: z
    .array(
      z.object({
        word: z.string().min(1),
        translation: z.string().min(1),
        partOfSpeech: z.string().min(1),
        exampleSentence: z.string().min(1),
        difficulty: z.enum(CEFR_LEVELS),
      }),
    )
    .max(20),
});

export type GeneratedStory = z.infer<typeof storySchema>;
export type GeneratedWord = GeneratedStory["vocabulary"][number];

/** ----------------------------------------------------------- Evaluation */

export const evaluationSchema = z.object({
  overallScore: z.number().min(0).max(100),
  grammarScore: z.number().min(0).max(100),
  vocabularyScore: z.number().min(0).max(100),
  meaningScore: z.number().min(0).max(100),
  naturalnessScore: z.number().min(0).max(100),
  summary: z.string().min(1),
  strengths: z.array(z.string()).max(12),
  mistakes: z
    .array(
      z.object({
        original: z.string(),
        userTranslation: z.string(),
        correction: z.string(),
        explanation: z.string(),
        category: z.enum(["GRAMMAR", "VOCABULARY", "MEANING", "STYLE", "SPELLING"]),
        severity: z.enum(["LOW", "MEDIUM", "HIGH"]),
      }),
    )
    .max(30),
  omittedSentences: z.array(z.string()).max(30),
  improvedVersion: z.string().min(1),
});

export type TranslationEvaluation = z.infer<typeof evaluationSchema>;
export type TranslationMistake = TranslationEvaluation["mistakes"][number];

/** ------------------------------------------- JSON schemas for the model */

const vocabularyJsonSchema = {
  type: "array",
  items: {
    type: "object",
    properties: {
      word: { type: "string", description: "English word or phrase" },
      translation: { type: "string", description: "Polish translation" },
      partOfSpeech: {
        type: "string",
        description: "Part of speech in Polish, e.g. rzeczownik, czasownik, przymiotnik",
      },
      exampleSentence: { type: "string", description: "Example English sentence using the word" },
      difficulty: { type: "string", enum: [...CEFR_LEVELS] },
    },
    required: ["word", "translation", "partOfSpeech", "exampleSentence", "difficulty"],
    additionalProperties: false,
  },
} as const;

export const storyJsonSchema = {
  name: "story",
  strict: true,
  schema: {
    type: "object",
    properties: {
      title: { type: "string", description: "Short catchy English title" },
      story: { type: "string", description: "The story in English, plain text with paragraphs" },
      vocabulary: vocabularyJsonSchema,
    },
    required: ["title", "story", "vocabulary"],
    additionalProperties: false,
  },
} as const;

export const evaluationJsonSchema = {
  name: "translation_evaluation",
  strict: true,
  schema: {
    type: "object",
    properties: {
      overallScore: { type: "integer", description: "0-100 final score" },
      grammarScore: { type: "integer" },
      vocabularyScore: { type: "integer" },
      meaningScore: { type: "integer" },
      naturalnessScore: { type: "integer" },
      summary: { type: "string", description: "2-4 sentence feedback written in Polish" },
      strengths: {
        type: "array",
        items: { type: "string" },
        description: "What the learner translated well (Polish)",
      },
      mistakes: {
        type: "array",
        items: {
          type: "object",
          properties: {
            original: { type: "string", description: "English fragment" },
            userTranslation: { type: "string", description: "What the learner wrote" },
            correction: { type: "string", description: "Suggested Polish translation" },
            explanation: { type: "string", description: "Why it is wrong – in Polish" },
            category: {
              type: "string",
              enum: ["GRAMMAR", "VOCABULARY", "MEANING", "STYLE", "SPELLING"],
            },
            severity: { type: "string", enum: ["LOW", "MEDIUM", "HIGH"] },
          },
          required: [
            "original",
            "userTranslation",
            "correction",
            "explanation",
            "category",
            "severity",
          ],
          additionalProperties: false,
        },
      },
      omittedSentences: {
        type: "array",
        items: { type: "string" },
        description: "English sentences the learner skipped entirely",
      },
      improvedVersion: {
        type: "string",
        description: "A natural, native-sounding Polish translation of the whole story",
      },
    },
    required: [
      "overallScore",
      "grammarScore",
      "vocabularyScore",
      "meaningScore",
      "naturalnessScore",
      "summary",
      "strengths",
      "mistakes",
      "omittedSentences",
      "improvedVersion",
    ],
    additionalProperties: false,
  },
} as const;

export const vocabularyExtractionJsonSchema = {
  name: "vocabulary",
  strict: true,
  schema: {
    type: "object",
    properties: { vocabulary: vocabularyJsonSchema },
    required: ["vocabulary"],
    additionalProperties: false,
  },
} as const;
