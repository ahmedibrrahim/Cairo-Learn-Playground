// Which parts of "Before you start" the learner has marked ready, saved ONLY
// in this browser (localStorage), like the mission progress in
// localProgress.ts. It stays in the browser even when accounts arrive: being
// ready is about THIS computer, so a new computer starts again.
// No XP here: rewards are for thinking, testing and fixing.

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "cairo-learn.setup.v1";

/** Part ids marked ready, by kit, e.g. { "cairo-robot-v1": ["gather"] }. */
type SavedSetup = Record<string, string[]>;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another browser tab changed it: update this tab too.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage blocked (for example, some private windows)
  }
}

function parse(raw: string | null): SavedSetup {
  try {
    const value: unknown = raw ? JSON.parse(raw) : null;
    return value && typeof value === "object" ? (value as SavedSetup) : {};
  } catch {
    return {}; // damaged data: start fresh rather than crash
  }
}

/** The parts of a kit's setup that are ready, and a function to change one. */
export function useSetupProgress(kitId: string) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const ready = useMemo(() => parse(raw)[kitId] ?? [], [raw, kitId]);

  const setPartReady = useCallback(
    (partId: string, isReady: boolean) => {
      const all = parse(readRaw());
      const others = (all[kitId] ?? []).filter((id) => id !== partId);
      all[kitId] = isReady ? [...others, partId] : others;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      } catch {
        // Storage full or blocked: the ticks just aren't remembered.
      }
      listeners.forEach((listener) => listener());
    },
    [kitId],
  );

  return { ready, setPartReady };
}
