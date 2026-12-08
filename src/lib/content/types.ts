// TypeScript shapes of the JSON files in content/.
// See content/CONTENT_FORMAT.md for what each field means.

import type { Locale } from "@/i18n/routing";

/** A piece of text written in every supported language. */
export type LocalizedText = Record<Locale, string>;

export type KitConfig = {
  id: string;
  /** Shown on the "Choose your robot" card and the missions page. */
  name: LocalizedText;
  /** One short line about the kit, shown under its name. */
  tagline: LocalizedText;
  /** The kit's pathway folders, in the order learners meet them. */
  pathways: string[];
  playgroundUrl: string;
  playgroundBoard: string;
  ports: number[];
  builtIn: { id: string; name: LocalizedText }[];
  modules: { id: string; name: LocalizedText }[];
};

export type CategoryId = "explore" | "design" | "invent";

export type PathwayConfig = {
  id: string;
  kit: string;
  title: LocalizedText;
  summary: LocalizedText;
  ages: string;
  categories: {
    id: CategoryId;
    title: LocalizedText;
    projects: string[];
    badge: string;
  }[];
};

export type ProjectConfig = {
  id: string;
  order: number;
  category: CategoryId;
  minutes: number;
  difficulty: number;
  concepts: string[];
  modules: { module: string; port: number }[];
  steps: string[];
  hasUpgrade: boolean;
  rewards: {
    xpPerStep: number;
    quizXp: number;
    quizDiamondsFirstPass: number;
    upgradeDiamonds: number;
  };
  badgesOnComplete: string[];
  unlocks: string | null;
};

/** One Markdown file (intro, step or upgrade) after reading its front matter. */
export type LessonPage = {
  title: string;
  summary?: string;
  image?: string;
  starter?: string;
  /** The Markdown text after the front matter. */
  body: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
  answer: string;
  explanation: string;
};

export type Quiz = { questions: QuizQuestion[] };
