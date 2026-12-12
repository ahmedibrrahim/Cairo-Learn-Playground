import type { CategoryId, Checklist, Friend, ReflectQuestion, Rubric, ThinkCard } from "@/lib/content/types";

// The texts of one written mission, in the page's language, that the Maker
// Journal needs to show a learner's saved answers. The server page reads
// them from content/ and hands them to the journal, which runs in the
// browser (where the answers are saved).
export type JournalMission = {
  projectId: string;
  /** "E1" */
  code: string;
  /** The mission's name, from intro.md. */
  title: string;
  /** The mission's start page. */
  href: string;
  category: CategoryId;
  stepIds: string[];
  /** Step titles by step id, e.g. for "I fixed it! · Step 4: Make it blink". */
  stepTitles: Record<string, string>;
  /** The friend from the story, if the mission has one. */
  friend: Friend | null;
  /** The story's tap question, if the mission has a story. */
  storyQuestion: { prompt: string; options: string[] } | null;
  /** The Think cards, if the mission has them (Design and Invent). */
  think: ThinkCard[] | null;
  /** "My guess" cards, by step id. */
  guesses: Record<string, { prompt: string; options: string[] }>;
  /** The checklist's items, if the mission has one (Design and Invent). */
  checklist: Checklist["items"] | null;
  /** The checklist's self-review rubric, if it has one (Invent). */
  rubric: Rubric | null;
  /** The reflection questions, if the mission has a reflection. */
  reflection: ReflectQuestion[] | null;
};
