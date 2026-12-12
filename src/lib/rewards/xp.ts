import type { AllProgress, ProjectProgress } from "@/lib/progress/localProgress";
import { XP } from "./rules";

// Total XP is WORKED OUT from what the learner has done, instead of being
// added up in a separate counter. That way:
// - each action counts once (pressing "I did it!" twice can't give double XP),
// - un-marking a step takes its XP away again, so rewards stay honest,
// - when accounts arrive, the same rules can run on the server.

/** The kinds of things that earn XP, e.g. for the journal's "Where your XP came from" chart. */
export const XP_SOURCES = [
  "story",
  "think",
  "feedback",
  "steps",
  "guesses",
  "fixes",
  "checklist",
  "reflection",
  "quiz",
  "upgrade",
] as const;
export type XpSource = (typeof XP_SOURCES)[number];

/**
 * true if the learner tapped a rating on the "Does it help? Ask them!" card:
 * what their real person said. Only Invent missions have a "helps" card (the
 * build checks this, see validate.ts), so this needs no mission details.
 */
export function hasPersonFeedback(progress: ProjectProgress): boolean {
  return progress.think.helps?.choice !== undefined;
}

/** XP earned in one mission, by kind. */
export function missionXpBySource(progress: ProjectProgress): Record<XpSource, number> {
  const checkedGuesses = Object.values(progress.guesses).filter((g) => g.check).length;
  return {
    story: progress.story ? XP.storyAnswer : 0,
    think: Object.keys(progress.think).length * XP.thinkCard,
    feedback: hasPersonFeedback(progress) ? XP.inventFeedback : 0,
    steps: progress.steps.length * XP.stepDone,
    guesses: checkedGuesses * XP.guessChecked,
    fixes: progress.fixed.length * XP.fixed,
    checklist: progress.checklist?.complete ? XP.checklistComplete : 0,
    reflection: progress.reflection ? XP.reflection : 0,
    quiz: progress.quizPassed ? XP.quizPassed : 0,
    upgrade: progress.upgradeDone ? XP.upgradeDone : 0,
  };
}

/** XP earned in every mission together, by kind. */
export function totalXpBySource(allProgress: AllProgress): Record<XpSource, number> {
  const total = Object.fromEntries(XP_SOURCES.map((source) => [source, 0])) as Record<XpSource, number>;
  for (const progress of Object.values(allProgress)) {
    const mission = missionXpBySource(progress);
    for (const source of XP_SOURCES) total[source] += mission[source];
  }
  return total;
}

/** XP earned in one mission. */
export function missionXp(progress: ProjectProgress): number {
  return Object.values(missionXpBySource(progress)).reduce((sum, xp) => sum + xp, 0);
}

/** XP earned in every mission together. */
export function totalXp(allProgress: AllProgress): number {
  return Object.values(allProgress).reduce((sum, progress) => sum + missionXp(progress), 0);
}
