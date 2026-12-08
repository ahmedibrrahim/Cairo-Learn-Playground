import type { AllProgress, ProjectProgress } from "@/lib/progress/localProgress";
import { XP } from "./rules";

// Total XP is WORKED OUT from what the learner has done, instead of being
// added up in a separate counter. That way:
// - each action counts once (pressing "I did it!" twice can't give double XP),
// - un-marking a step takes its XP away again, so rewards stay honest,
// - when accounts arrive, the same rules can run on the server.

/** XP earned in one mission. */
export function missionXp(progress: ProjectProgress): number {
  const checkedGuesses = Object.values(progress.guesses).filter((g) => g.check).length;
  return (
    (progress.story ? XP.storyAnswer : 0) +
    progress.steps.length * XP.stepDone +
    checkedGuesses * XP.guessChecked +
    progress.fixed.length * XP.fixed +
    (progress.reflection ? XP.reflection : 0) +
    (progress.quizPassed ? XP.quizPassed : 0) +
    (progress.upgradeDone ? XP.upgradeDone : 0)
  );
}

/** XP earned in every mission together. */
export function totalXp(allProgress: AllProgress): number {
  return Object.values(allProgress).reduce((sum, progress) => sum + missionXp(progress), 0);
}
