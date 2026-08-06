import { z } from "zod";

export const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export const STORY_LENGTHS = ["SHORT", "MEDIUM", "LONG"] as const;
export const STORY_TOPICS = [
  "TRAVEL",
  "BUSINESS",
  "TECHNOLOGY",
  "DAILY_LIFE",
  "SPORT",
  "FOOD",
  "HISTORY",
  "FANTASY",
  "MEDICINE",
  "SCIENCE",
  "CRIME",
  "RANDOM",
] as const;
export const FLASHCARD_MODES = ["REVEAL", "MULTIPLE_CHOICE", "TYPE_IN"] as const;

export const registerSchema = z
  .object({
    name: z.string().min(2, "Imię musi mieć co najmniej 2 znaki").max(60),
    email: z.string().email("Podaj poprawny adres e-mail"),
    password: z
      .string()
      .min(8, "Hasło musi mieć co najmniej 8 znaków")
      .max(72, "Hasło może mieć maksymalnie 72 znaki"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Hasła muszą być identyczne",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email("Podaj poprawny adres e-mail"),
  password: z.string().min(1, "Podaj hasło"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Podaj poprawny adres e-mail"),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().min(10),
    password: z.string().min(8, "Hasło musi mieć co najmniej 8 znaków").max(72),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Hasła muszą być identyczne",
    path: ["confirmPassword"],
  });

export const generateLessonSchema = z.object({
  level: z.enum(CEFR_LEVELS),
  length: z.enum(STORY_LENGTHS),
  topic: z.enum(STORY_TOPICS),
});

export const submitTranslationSchema = z.object({
  lessonId: z.string().min(1),
  translation: z
    .string()
    .min(20, "Tłumaczenie jest zbyt krótkie – napisz co najmniej 20 znaków")
    .max(12000),
  secondsSpent: z.number().int().min(0).max(60 * 60 * 6).default(0),
});

export const saveVocabularySchema = z.object({
  lessonId: z.string().min(1).optional(),
  words: z
    .array(
      z.object({
        word: z.string().min(1).max(120),
        translation: z.string().min(1).max(200),
        partOfSpeech: z.string().min(1).max(40),
        exampleSentence: z.string().min(1).max(400),
        difficulty: z.enum(CEFR_LEVELS),
      }),
    )
    .min(1)
    .max(50),
});

export const reviewFlashcardSchema = z.object({
  vocabularyItemId: z.string().min(1),
  mode: z.enum(FLASHCARD_MODES),
  correct: z.boolean(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type GenerateLessonInput = z.infer<typeof generateLessonSchema>;
export type SubmitTranslationInput = z.infer<typeof submitTranslationSchema>;
export type SaveVocabularyInput = z.infer<typeof saveVocabularySchema>;
