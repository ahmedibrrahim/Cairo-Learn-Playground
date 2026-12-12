import {
  Brain,
  Bug,
  Compass,
  HeartHandshake,
  Lightbulb,
  PencilRuler,
  Rocket,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { CategoryId } from "@/lib/content/types";
import { isProjectFinished, type AllProgress } from "@/lib/progress/localProgress";
import { hasPersonFeedback } from "./xp";

// The badges a learner can earn (docs/LEARNING-DESIGN.md section 6).
// A badge looks like the logo: a solid circle in a brand or gamification
// colour with a white line icon (brand kit section 3.4). Not-yet-earned
// badges are grey with a lock. Names and "how to earn it" texts are in
// messages/*.json under "Rewards.badges", by id.
//
// Like XP, badges are WORKED OUT from the learner's progress, so they can
// never be earned twice and always match what the learner has done.

/** What the badge rules need to know about one written mission. */
export type MissionFacts = {
  projectId: string;
  pathwayId: string;
  category: CategoryId;
  stepIds: string[];
  /** The ids of its Think cards (Design and Invent missions), or none. */
  thinkCardIds: string[];
  /** Badge ids from project.json, e.g. ["first-light"]. */
  badgesOnComplete: string[];
};

/**
 * What the badge rules need to know about one category of a theme, e.g. the
 * Explore missions of "Intro to Cairo Robot Kit". `allWritten` is false while
 * some of its missions are still "Coming soon".
 */
export type CategoryFacts = {
  pathwayId: string;
  category: CategoryId;
  /** The badge for finishing the category, from pathway.json, e.g. "explorer". */
  badge: string;
  projectIds: string[];
  allWritten: boolean;
};

export type BadgeFacts = {
  allProgress: AllProgress;
  missions: MissionFacts[];
  categories: CategoryFacts[];
};

export type BadgeDefinition = {
  id: string;
  icon: LucideIcon;
  /** The circle's colour, as a Tailwind class (white icon on it). */
  color: string;
  earned: (facts: BadgeFacts) => boolean;
};

/** true if a mission is finished (every step done and its quiz passed). */
function finished(facts: BadgeFacts, projectId: string): boolean {
  const mission = facts.missions.find((m) => m.projectId === projectId);
  const progress = facts.allProgress[projectId];
  return Boolean(mission && progress && isProjectFinished(progress, mission.stepIds));
}

/** Earned by finishing any mission whose project.json lists this badge. */
function onMissionComplete(badgeId: string) {
  return (facts: BadgeFacts) =>
    facts.missions.some((m) => m.badgesOnComplete.includes(badgeId) && finished(facts, m.projectId));
}

/** Earned by finishing every mission of a category (in any theme) that gives this badge. */
function onCategoryComplete(badgeId: string) {
  return (facts: BadgeFacts) =>
    facts.categories.some(
      (c) =>
        c.badge === badgeId &&
        c.allWritten &&
        c.projectIds.length > 0 &&
        c.projectIds.every((id) => finished(facts, id)),
    );
}

/** true if the learner answered every Think card of at least one mission. */
function answeredAllThinkCards(facts: BadgeFacts): boolean {
  return facts.missions.some((m) => {
    const answers = facts.allProgress[m.projectId]?.think;
    return Boolean(answers) && m.thinkCardIds.length > 0 && m.thinkCardIds.every((id) => answers[id]);
  });
}

/** true if the learner recorded what their real person said in an Invent mission ("Does it help?"). */
function recordedPersonFeedback(facts: BadgeFacts): boolean {
  return facts.missions.some((m) => {
    const progress = facts.allProgress[m.projectId];
    return m.category === "invent" && Boolean(progress) && hasPersonFeedback(progress);
  });
}

/** How many guesses were made and checked, in all missions. */
export function checkedGuessCount(allProgress: AllProgress): number {
  return Object.values(allProgress).reduce(
    (sum, p) => sum + Object.values(p.guesses).filter((g) => g.check).length,
    0,
  );
}

/** How many "I fixed it!" moments, in all missions. */
export function fixCount(allProgress: AllProgress): number {
  return Object.values(allProgress).reduce((sum, p) => sum + p.fixed.length, 0);
}

export const GOOD_GUESSER_TARGET = 10;
export const GREAT_DEBUGGER_TARGET = 5;

export const BADGES: BadgeDefinition[] = [
  { id: "first-light", icon: Lightbulb, color: "bg-brand-700", earned: onMissionComplete("first-light") },
  { id: "explorer", icon: Compass, color: "bg-success-solid", earned: onCategoryComplete("explorer") },
  { id: "designer", icon: PencilRuler, color: "bg-level", earned: onCategoryComplete("designer") },
  { id: "inventor", icon: Rocket, color: "bg-warning-solid", earned: onCategoryComplete("inventor") },
  {
    id: "good-guesser",
    icon: Target,
    color: "bg-brand-800",
    earned: (facts) => checkedGuessCount(facts.allProgress) >= GOOD_GUESSER_TARGET,
  },
  {
    id: "great-debugger",
    icon: Bug,
    color: "bg-success-solid",
    earned: (facts) => fixCount(facts.allProgress) >= GREAT_DEBUGGER_TARGET,
  },
  { id: "deep-thinker", icon: Brain, color: "bg-level", earned: answeredAllThinkCards },
  { id: "helper", icon: HeartHandshake, color: "bg-warning-solid", earned: recordedPersonFeedback },
];

/** The ids of every badge the learner has earned. */
export function earnedBadgeIds(facts: BadgeFacts): string[] {
  return BADGES.filter((badge) => badge.earned(facts)).map((badge) => badge.id);
}
