// Learner progress, saved ONLY in this browser (localStorage) for now.
// When accounts arrive (Supabase), this is the one file to change: the
// functions below will call server actions instead, and the components that
// use `useProjectProgress` keep working as they are.

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "cairo-learn.progress.v1";

export type ProjectProgress = {
  /** Ids of steps marked "I did it!", e.g. ["step-1", "step-2"]. */
  steps: string[];
  upgradeDone: boolean;
  quizPassed: boolean;
  /** Best quiz score so far (number of correct answers). */
  quizBest: number;
};

type AllProgress = Record<string, ProjectProgress>;

const EMPTY: ProjectProgress = {
  steps: [],
  upgradeDone: false,
  quizPassed: false,
  quizBest: 0,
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

function update(projectId: string, change: (p: ProjectProgress) => ProjectProgress) {
  const all = parse(readRaw());
  all[projectId] = change({ ...EMPTY, ...all[projectId] });
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Storage full or blocked: progress just isn't remembered.
  }
  listeners.forEach((listener) => listener());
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
  return useMemo(() => {
    const all = parse(raw);
    // Fill in missing fields, so every entry has the full shape.
    const filled: AllProgress = {};
    for (const [projectId, progress] of Object.entries(all)) {
      filled[projectId] = { ...EMPTY, ...progress };
    }
    return filled;
  }, [raw]);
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

  const setStepDone = useCallback(
    (stepId: string, done: boolean) =>
      update(projectId, (p) => ({
        ...p,
        steps: done
          ? Array.from(new Set([...p.steps, stepId]))
          : p.steps.filter((s) => s !== stepId),
      })),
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

  return { progress, setStepDone, setUpgradeDone, recordQuiz };
}
