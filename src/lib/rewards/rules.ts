// How much XP each action earns (docs/LEARNING-DESIGN.md section 6).
//
// Every mission rewards the same actions the same way, so the amounts live
// here, not in each project.json. When accounts arrive (Supabase), these
// numbers move to the `reward_rules` database table and are read from there.
//
// Rewards are for thinking, testing, fixing and finishing: never for logging
// in or for speed. Each action counts once per step or card. There are no
// diamonds, shop or currency.

export const XP = {
  /** Answering the story's tap question. */
  storyAnswer: 5,
  /** Pressing "I did it!" on a step. */
  stepDone: 20,
  /** Making a guess and answering "Was your guess right?" (any answer). */
  guessChecked: 10,
  /** Finishing a step after opening "Not working?" ("I fixed it!"). */
  fixed: 15,
  /** Each Think card answered (Design and Invent missions). */
  thinkCard: 10,
  /** Finishing the reflection before the quiz. */
  reflection: 20,
  /** Passing a mission's quiz for the first time. */
  quizPassed: 30,
  /** Finishing the Upgrade (bonus) challenge. */
  upgradeDone: 30,
  /** Ticking every item on a mission's checklist (Design and Invent). */
  checklistComplete: 40,
  /**
   * Recording what a real person said in an Invent mission: a rating tapped
   * on the "Does it help?" (helps) card. On top of its thinkCard XP.
   */
  inventFeedback: 40,
} as const;
