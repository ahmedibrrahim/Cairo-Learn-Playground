// Learner progress, saved ONLY in this browser (localStorage) for now.
// When accounts arrive (Supabase), this is the one file to change: the
// functions below will call server actions instead, and the components that
// use `useProjectProgress` keep working as they are.

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "cairo-learn.progress.v1";

// Answers to tap questions are saved as the position of the chosen option
// (0 = first), not its text, so the Maker Journal can show them in whichever
// language the page is in.

/** "Was your guess right?": "yes" (Yes!), "notQuite" or "else" (something else happened). */
export type GuessCheck = "yes" | "notQuite" | "else";

/** One answered Think card: a tapped choice, a short line, a photo, or any of them together. */
export type ThinkAnswer = {
  /** The position of the chosen option. */
  choice?: number;
  text?: string;
  /** true if the learner added a photo. The picture itself is kept by photos.ts. */
  photo?: boolean;
  at: string;
};

export type ProjectProgress = {
  /** Ids of steps marked "I did it!", e.g. ["step-1", "step-2"]. */
  steps: string[];
  upgradeDone: boolean;
  quizPassed: boolean;
  /** Best quiz score so far (number of correct answers). */
  quizBest: number;
  /** When the learner first did anything in this mission (ISO date), for the journal's order. */
  startedAt?: string;
  /** The story's tap question: which option was chosen, and when. */
  story?: { answer: number; at: string };
  /** Think cards (Design and Invent missions), by card id. Skipped cards are not in here. */
  think: Record<string, ThinkAnswer>;
  /** "My guess" cards, by step id: the guess, the "Was your guess right?" answer, and when. */
  guesses: Record<string, { guess: number; check?: GuessCheck; at: string }>;
  /** Steps where the learner opened "Not working?". */
  helpOpened: string[];
  /** Steps finished after opening "Not working?" ("I fixed it!"). */
  fixed: string[];
  /**
   * The checklist (Design and Invent missions): the ids of the ticked items,
   * and whether every item was ticked. `complete` is saved too, because the
   * XP rules can't see how many items a checklist has. Invent checklists also
   * have a self-review rubric: the chosen level (0 = first) by criterion id.
   */
  checklist?: { ticked: string[]; complete: boolean; rubric?: Record<string, number> };
  /** Reflection answers by question id (an option position, or a short text), and when. */
  reflection?: { answers: Record<string, number | string>; at: string };
};

export type AllProgress = Record<string, ProjectProgress>;

const EMPTY: ProjectProgress = {
  steps: [],
  upgradeDone: false,
  quizPassed: false,
  quizBest: 0,
  think: {},
  guesses: {},
  helpOpened: [],
  fixed: [],
};

// --- Reading and writing localStorage --------------------------------------

// Components that want to know when progress changes.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another browser tab changed progress: update this tab too.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

// The raw saved text. React compares it to know whether anything changed.
function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage blocked (for example, some private windows)
  }
}

function parse(raw: string | null): AllProgress {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    return value && typeof value === "object" ? (value as AllProgress) : {};
  } catch {
    return {}; // damaged data: start fresh rather than crash
  }
}

// Fill in missing fields, so every mission's progress has the full shape.
function fillIn(all: AllProgress): AllProgress {
  return Object.fromEntries(Object.entries(all).map(([id, progress]) => [id, { ...EMPTY, ...progress }]));
}

/**
 * Progress for every project at this moment, for code that runs after a tap.
 * To show progress on a page, use useAllProgress: it follows every change.
 */
export function readAllProgress(): AllProgress {
  return fillIn(parse(readRaw()));
}

function update(projectId: string, change: (p: ProjectProgress) => ProjectProgress) {
  const all = parse(readRaw());
  const before = { ...EMPTY, ...all[projectId] };
  // The first change to a mission remembers when it was started.
  all[projectId] = { ...change(before), startedAt: before.startedAt ?? new Date().toISOString() };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Storage full or blocked: progress just isn't remembered.
  }
  listeners.forEach((listener) => listener());
}

// Changes part of a Think card's answer. A card with no choice, no words and
// no photo counts as not answered, so it is taken out again.
function changeThink(p: ProjectProgress, cardId: string, change: Omit<ThinkAnswer, "at">): ProjectProgress {
  const think = { ...p.think };
  const answer = { ...think[cardId], ...change, at: new Date().toISOString() };
  if (answer.choice === undefined && !answer.text && !answer.photo) delete think[cardId];
  else think[cardId] = answer;
  return { ...p, think };
}

// --- Rules ------------------------------------------------------------------

/**
 * A project (mission) is finished when every step is marked done and its
 * quiz is passed. The Upgrade challenge is an optional bonus. This one rule
 * is used for the "Finished" chip, the mission counts, and (later) for
 * unlocking the next mission.
 */
export function isProjectFinished(progress: ProjectProgress, stepIds: string[]): boolean {
  return progress.quizPassed && stepIds.every((id) => progress.steps.includes(id));
}

// --- The hooks components use -----------------------------------------------

/**
 * Progress for every project at once (read only), e.g. to count how many
 * missions of a kit are finished. Like useProjectProgress, it is empty on
 * the server and fills in once the page runs in the browser.
 */
export function useAllProgress() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => fillIn(parse(raw)), [raw]);
}

/**
 * Progress for one project, plus functions to change it.
 * On the server (and during the first moment in the browser) progress is
 * empty; it fills in as soon as the page is running in the browser.
 */
export function useProjectProgress(projectId: string) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const progress = useMemo<ProjectProgress>(
    () => ({ ...EMPTY, ...parse(raw)[projectId] }),
    [raw, projectId],
  );

  // Marking a step done after opening "Not working?" also counts as
  // "I fixed it!". Un-marking the step takes both back.
  const setStepDone = useCallback(
    (stepId: string, done: boolean) =>
      update(projectId, (p) => ({
        ...p,
        steps: done
          ? Array.from(new Set([...p.steps, stepId]))
          : p.steps.filter((s) => s !== stepId),
        fixed:
          done && p.helpOpened.includes(stepId)
            ? Array.from(new Set([...p.fixed, stepId]))
            : done
              ? p.fixed
              : p.fixed.filter((s) => s !== stepId),
      })),
    [projectId],
  );

  /** The learner tapped an answer to the story question. */
  const answerStory = useCallback(
    (answer: number) =>
      update(projectId, (p) => ({ ...p, story: { answer, at: new Date().toISOString() } })),
    [projectId],
  );

  /** The learner tapped or typed on a Think card. */
  const answerThink = useCallback(
    (cardId: string, { choice, text }: Pick<ThinkAnswer, "choice" | "text">) =>
      update(projectId, (p) =>
        // Only spaces: no words yet.
        changeThink(p, cardId, { choice, text: text?.trim() ? text : undefined }),
      ),
    [projectId],
  );

  /** The learner added a photo to a Think card, or removed it. */
  const setThinkPhoto = useCallback(
    (cardId: string, hasPhoto: boolean) =>
      update(projectId, (p) => changeThink(p, cardId, { photo: hasPhoto || undefined })),
    [projectId],
  );

  /** The learner tapped a "My guess" option (it can change until it is checked). */
  const setGuess = useCallback(
    (stepId: string, guess: number) =>
      update(projectId, (p) => ({
        ...p,
        guesses: { ...p.guesses, [stepId]: { guess, at: new Date().toISOString() } },
      })),
    [projectId],
  );

  /** The learner answered "Was your guess right?". */
  const checkGuess = useCallback(
    (stepId: string, check: GuessCheck) =>
      update(projectId, (p) => {
        const guess = p.guesses[stepId];
        if (!guess) return p; // no guess was made, so there is nothing to check
        return { ...p, guesses: { ...p.guesses, [stepId]: { ...guess, check } } };
      }),
    [projectId],
  );

  /** The learner opened "Not working?" on a step. */
  const markHelpOpened = useCallback(
    (stepId: string) =>
      update(projectId, (p) =>
        p.helpOpened.includes(stepId) ? p : { ...p, helpOpened: [...p.helpOpened, stepId] },
      ),
    [projectId],
  );

  /** The learner ticked or un-ticked a checklist item. `itemIds` are all the list's items. */
  const setChecklistItem = useCallback(
    (itemId: string, isTicked: boolean, itemIds: string[]) =>
      update(projectId, (p) => {
        const before = p.checklist?.ticked ?? [];
        const ticked = itemIds.filter((id) => (id === itemId ? isTicked : before.includes(id)));
        // "...p.checklist" keeps the rubric.
        return { ...p, checklist: { ...p.checklist, ticked, complete: ticked.length === itemIds.length } };
      }),
    [projectId],
  );

  /** The learner chose a level on the rubric (Invent), or took it away (undefined). */
  const setRubricLevel = useCallback(
    (criterionId: string, level: number | undefined) =>
      update(projectId, (p) => {
        const rubric = { ...p.checklist?.rubric };
        if (level === undefined) delete rubric[criterionId];
        else rubric[criterionId] = level;
        const { ticked = [], complete = false } = p.checklist ?? {};
        return { ...p, checklist: { ticked, complete, rubric } };
      }),
    [projectId],
  );

  /** The learner finished the reflection. */
  const saveReflection = useCallback(
    (answers: Record<string, number | string>) =>
      update(projectId, (p) => ({ ...p, reflection: { answers, at: new Date().toISOString() } })),
    [projectId],
  );

  const setUpgradeDone = useCallback(
    (done: boolean) => update(projectId, (p) => ({ ...p, upgradeDone: done })),
    [projectId],
  );

  const recordQuiz = useCallback(
    (score: number, passed: boolean) =>
      update(projectId, (p) => ({
        ...p,
        quizBest: Math.max(p.quizBest, score),
        quizPassed: p.quizPassed || passed,
      })),
    [projectId],
  );

  return {
    progress,
    setStepDone,
    setUpgradeDone,
    recordQuiz,
    answerStory,
    answerThink,
    setThinkPhoto,
    setGuess,
    checkGuess,
    markHelpOpened,
    setChecklistItem,
    setRubricLevel,
    saveReflection,
  };
}
