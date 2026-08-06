import { PrismaClient, type CefrLevel, type StoryTopic } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const DEMO_EMAIL = "demo@linguaflow.app";
const DEMO_PASSWORD = "demo1234";

const WORDS = [
  {
    word: "arrive",
    translation: "przybyć, dotrzeć",
    partOfSpeech: "czasownik",
    exampleSentence: "We arrived at the station ten minutes early.",
    difficulty: "A2" as CefrLevel,
  },
  {
    word: "platform",
    translation: "peron",
    partOfSpeech: "rzeczownik",
    exampleSentence: "The train leaves from platform four.",
    difficulty: "A2" as CefrLevel,
  },
  {
    word: "unsure",
    translation: "niepewny",
    partOfSpeech: "przymiotnik",
    exampleSentence: "She felt unsure about her decision.",
    difficulty: "B1" as CefrLevel,
  },
  {
    word: "convince",
    translation: "przekonać",
    partOfSpeech: "czasownik",
    exampleSentence: "He could not convince the investors.",
    difficulty: "B1" as CefrLevel,
  },
  {
    word: "hesitate",
    translation: "wahać się",
    partOfSpeech: "czasownik",
    exampleSentence: "Do not hesitate to ask for help.",
    difficulty: "B2" as CefrLevel,
  },
  {
    word: "in a row",
    translation: "z rzędu, pod rząd",
    partOfSpeech: "wyrażenie",
    exampleSentence: "She won three times in a row.",
    difficulty: "B1" as CefrLevel,
  },
  {
    word: "crust",
    translation: "skórka (chleba)",
    partOfSpeech: "rzeczownik",
    exampleSentence: "The crust was still warm.",
    difficulty: "B2" as CefrLevel,
  },
  {
    word: "investigation",
    translation: "śledztwo",
    partOfSpeech: "rzeczownik",
    exampleSentence: "The investigation lasted three months.",
    difficulty: "B2" as CefrLevel,
  },
];

const LESSONS: Array<{
  title: string;
  story: string;
  topic: StoryTopic;
  level: CefrLevel;
  translation: string;
  score: number;
  daysAgo: number;
}> = [
  {
    title: "The Last Train to Porto",
    topic: "TRAVEL",
    level: "B1",
    story:
      "Marta arrived at the station ten minutes before midnight. The platform was almost empty and a cold wind pushed old tickets across the ground.\n\nShe had planned this trip for months, but now, with her backpack heavy on her shoulders, she suddenly felt unsure.",
    translation:
      "Marta dotarła na dworzec dziesięć minut przed północą. Peron był niemal pusty, a zimny wiatr przesuwał po ziemi stare bilety. Planowała tę podróż od miesięcy, ale teraz, z ciężkim plecakiem na ramionach, poczuła niepewność.",
    score: 88,
    daysAgo: 2,
  },
  {
    title: "The Two-Minute Pitch",
    topic: "BUSINESS",
    level: "B2",
    story:
      "Daniel had exactly two minutes to convince the investors. He walked into the meeting room, opened his laptop and realised the presentation would not load.\n\nInstead of panicking, he closed the laptop and started to talk.",
    translation:
      "Daniel miał dokładnie dwie minuty, żeby przekonać inwestorów. Wszedł do sali, otworzył laptopa i zorientował się, że prezentacja się nie wczyta. Zamiast panikować, zamknął laptopa i zaczął mówić.",
    score: 76,
    daysAgo: 1,
  },
  {
    title: "The Umbrella in the Hall",
    topic: "CRIME",
    level: "B2",
    story:
      "Nothing was missing from the flat, and that was what worried Inspector Zawada. The windows were locked, the door was untouched, and the owner had disappeared.",
    translation:
      "Z mieszkania nic nie zginęło i właśnie to niepokoiło inspektora Zawadę. Okna były zamknięte, drzwi nietknięte, a właściciel zniknął.",
    score: 92,
    daysAgo: 0,
  },
];

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);

  const user = await prisma.user.upsert({
    where: { email: DEMO_EMAIL },
    update: { passwordHash },
    create: {
      email: DEMO_EMAIL,
      name: "Demo Użytkownik",
      passwordHash,
      preferredLevel: "B1",
    },
  });

  await prisma.lesson.deleteMany({ where: { userId: user.id } });
  await prisma.vocabularyItem.deleteMany({ where: { userId: user.id } });
  await prisma.dailyActivity.deleteMany({ where: { userId: user.id } });
  await prisma.userAchievement.deleteMany({ where: { userId: user.id } });

  let totalXp = 0;

  for (const lesson of LESSONS) {
    const createdAt = new Date(Date.now() - lesson.daysAgo * 24 * 60 * 60 * 1000);
    const xpEarned = 15 + Math.round(lesson.score / 5);
    totalXp += xpEarned;

    await prisma.lesson.create({
      data: {
        userId: user.id,
        title: lesson.title,
        story: lesson.story,
        level: lesson.level,
        topic: lesson.topic,
        length: "MEDIUM",
        wordCount: lesson.story.split(/\s+/).length,
        status: "COMPLETED",
        translation: lesson.translation,
        secondsSpent: 420,
        xpEarned,
        createdAt,
        completedAt: createdAt,
        words: {
          create: WORDS.slice(0, 4).map((word) => ({ ...word })),
        },
        evaluation: {
          create: {
            overallScore: lesson.score,
            grammarScore: lesson.score - 3,
            vocabularyScore: lesson.score - 6,
            meaningScore: lesson.score + 2 > 100 ? 100 : lesson.score + 2,
            naturalnessScore: lesson.score - 8,
            summary:
              "Bardzo dobre tłumaczenie – sens został oddany wiernie. Popracuj jeszcze nad naturalnością szyku zdań.",
            strengths: [
              "Poprawnie oddane znaczenie całego akapitu.",
              "Dobry dobór czasów przeszłych.",
            ],
            mistakes: [
              {
                original: "she suddenly felt unsure",
                userTranslation: "była niepewna",
                correction: "poczuła niepewność",
                explanation:
                  "Angielskie „felt” wskazuje na moment pojawienia się emocji, dlatego lepiej brzmi czasownik dokonany „poczuła”.",
                category: "MEANING",
                severity: "MEDIUM",
              },
            ],
            omittedSentences: [],
            improvedVersion: lesson.translation,
            createdAt,
          },
        },
      },
    });

    await prisma.dailyActivity.upsert({
      where: {
        userId_date: {
          userId: user.id,
          date: new Date(
            Date.UTC(createdAt.getUTCFullYear(), createdAt.getUTCMonth(), createdAt.getUTCDate()),
          ),
        },
      },
      create: {
        userId: user.id,
        date: new Date(
          Date.UTC(createdAt.getUTCFullYear(), createdAt.getUTCMonth(), createdAt.getUTCDate()),
        ),
        lessonsCompleted: 1,
        xpEarned,
        wordsLearned: 4,
        secondsStudied: 420,
        scoreSum: lesson.score,
        scoreCount: 1,
      },
      update: {
        lessonsCompleted: { increment: 1 },
        xpEarned: { increment: xpEarned },
        wordsLearned: { increment: 4 },
        secondsStudied: { increment: 420 },
        scoreSum: { increment: lesson.score },
        scoreCount: { increment: 1 },
      },
    });
  }

  await prisma.vocabularyItem.createMany({
    data: WORDS.map((word, index) => ({
      ...word,
      userId: user.id,
      mastered: index < 2,
      favorite: index === 3,
    })),
    skipDuplicates: true,
  });

  totalXp += WORDS.length * 2;

  await prisma.user.update({
    where: { id: user.id },
    data: {
      xp: totalXp,
      streak: 3,
      longestStreak: 5,
      lastStudiedAt: new Date(),
    },
  });

  await prisma.userAchievement.createMany({
    data: [{ code: "FIRST_LESSON" }, { code: "STREAK_3" }, { code: "PERFECT_1" }].map(
      (achievement) => ({ ...achievement, userId: user.id }),
    ),
    skipDuplicates: true,
  });

  console.info(`Seed gotowy. Zaloguj się: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
