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
  /** Plug-in modules, each with the port it always uses in our missions. */
  modules: { id: string; port: number; name: LocalizedText }[];
};

/**
 * A kit's setup/setup.json: the parts of its "Before you start" page and where
 * to download the app that connects the robot (the Cairo Code Agent).
 */
export type SetupConfig = {
  /** Part ids in order, e.g. ["gather", "install"]: one Markdown file each. */
  parts: string[];
  agent: {
    /** The version to download, e.g. "1.0.1". Change it here after a new release. */
    version: string;
    /** The page that lists every version and system. */
    releasesUrl: string;
    /** File names on the releases page; {version} is filled in. */
    files: Record<AgentDownload, string>;
  };
};

/** The computers the "Before you start" page has a download button for. */
export type AgentDownload = "windows" | "macApple" | "macIntel";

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
  /** Parts already inside the robot that the mission uses, e.g. ["buzzer"] (ids from kit.json). */
  builtIn?: string[];
  /** The friend this mission helps, e.g. "laila" (see story.json). */
  character?: string;
  steps: string[];
  /** true if en/story.json and ar/story.json exist (shown before the intro). */
  hasStory?: boolean;
  /** true if en/reflect.json and ar/reflect.json exist (shown before the quiz). */
  hasReflect?: boolean;
  /** true if en/think.json and ar/think.json exist (Design and Invent missions). */
  hasThink?: boolean;
  /** true if en/checklist.json and ar/checklist.json exist (Design and Invent missions). */
  hasChecklist?: boolean;
  hasUpgrade: boolean;
  /** Badge ids earned when the mission is finished, e.g. ["first-light"]. */
  badgesOnComplete: string[];
  unlocks: string | null;
};
// XP amounts are not here: every mission rewards the same actions the same
// way (docs/LEARNING-DESIGN.md section 6, src/lib/rewards/rules.ts).

/** One Markdown file (intro, step or upgrade) after reading its front matter. */
export type LessonPage = {
  title: string;
  summary?: string;
  image?: string;
  starter?: string;
  /** A "My guess" card shown at the top of a step (Explore), if the step has one. */
  guess?: Guess;
  /** The Markdown text after the front matter. */
  body: string;
};

/**
 * A "My guess" card from a step's front matter. There is no right answer
 * stored: the robot shows what happens (docs/LEARNING-DESIGN.md section 5.2).
 */
export type Guess = {
  prompt: string;
  /** 2 to 4 choices the learner can tap. */
  options: string[];
};

/** story.json: the friend and their need, shown before the mission intro. */
export type Story = {
  character: {
    id: string;
    name: string;
    /** A picture file in the mission's images/ folder. */
    avatar: string;
  };
  /** One card per screen: a short text and a picture. */
  cards: { text: string; image?: string }[];
  /** One tap question. Every answer is a good one: none is marked wrong. */
  question: StoryQuestion;
  /** The mission in one line, e.g. "Help Laila turn her robot into a tiny lighthouse." */
  mission: string;
};

/** A mission's friend, ready to show on a page: the name and the picture's address. */
export type Friend = {
  name: string;
  /** null until the drawing exists: then FriendAvatar shows a letter instead. */
  avatarUrl: string | null;
};

export type StoryQuestion = {
  prompt: string;
  options: string[];
  /** What the friend says after any answer. */
  response: string;
};

/**
 * think.json: the Think cards of a Design or Invent mission, so learners think
 * before they build (docs/LEARNING-DESIGN.md section 5.3).
 */
export type Think = { cards: ThinkCard[] };

export type ThinkCard = {
  /** Which card it is, e.g. "who" (LEARNING-DESIGN.md section 4 lists them all). */
  id: string;
  /**
   * choice: tap one; text: one short line; ask (only the "helps" card of an
   * Invent mission): what a real person said, as a tap rating plus one line.
   */
  type: "choice" | "text" | "ask";
  prompt: string;
  /** The choices, for choice and ask cards. */
  options?: string[];
  /** true if a choice or ask card also lets the learner write one short line. */
  allowText?: boolean;
  /** The label of that line, e.g. "What did they say?". Without it: "In my own words (optional)". */
  textPrompt?: string;
  /** The longest line allowed (80 in Design, 150 in Invent). */
  maxChars?: number;
  /** true if the learner may add a photo, e.g. of a paper sketch. */
  allowPhoto?: boolean;
  /**
   * Invent missions only: a step id from project.json, e.g. "step-3". The
   * card is shown inside that step instead of on the Think cards page. It is
   * the same card, with the same saved answer.
   */
  showIn?: string;
};

/**
 * checklist.json: what a Design or Invent mission asks for. Learners tick
 * each item themselves, before the reflection (section 5.5).
 */
export type Checklist = {
  items: { id: string; text: string }[];
  /** An invitation to add one photo of the finished robot. */
  photo?: { prompt: string; optional?: boolean };
  /** Invent missions only: the learner rates their own work. */
  rubric?: Rubric;
};

/**
 * A self-review rubric: a few criteria, each rated on the same levels. One
 * tap per criterion; it is never marked, never required and earns no XP.
 */
export type Rubric = {
  /** The line above the criteria, e.g. "Now check your own work." */
  prompt: string;
  /** The level names, e.g. ["Getting there", "Done", "Above and beyond"]. */
  levels: string[];
  /** Each criterion has one description per level, in the same order as `levels`. */
  criteria: { id: string; name: string; levels: string[] }[];
};

/** reflect.json: a few short questions after the last step, before the quiz. */
export type Reflection = { questions: ReflectQuestion[] };

export type ReflectQuestion = {
  id: string;
  /** emoji: big emoji buttons; choice: tap one; text: one short line. */
  type: "emoji" | "choice" | "text";
  prompt: string;
  /** The choices, for emoji and choice questions. */
  options?: string[];
  /** The longest answer allowed, for text questions (80 in Explore and Design). */
  maxChars?: number;
  /** true if the learner may skip it ("Skip for now"). */
  optional?: boolean;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
  answer: string;
  explanation: string;
};

export type Quiz = { questions: QuizQuestion[] };
