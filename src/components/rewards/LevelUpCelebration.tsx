"use client";

import { Trophy, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useSyncExternalStore } from "react";
import { useRewards } from "@/lib/rewards/useRewards";

// A short "Level up!" pop-up when the learner reaches a new level
// (docs/LEARNING-DESIGN.md section 6). It uses the Level colour with white
// text (6.1:1). The animation is short (well under 1.2 s) and is switched
// off for learners who ask for reduced motion (see globals.css).
//
// To show it only once per level, the highest level already celebrated is
// remembered in this browser. Going down a level (by un-marking a step)
// never shows it, and going back up to a level already seen doesn't either.

const SEEN_KEY = "cairo-learn.levelSeen.v1";
const SHOW_FOR_MS = 5000;

// A tiny store for the "level seen" number, so React re-renders when it changes.
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function readSeen(): number | null {
  try {
    const value = window.localStorage.getItem(SEEN_KEY);
    return value === null ? null : Number(value);
  } catch {
    return null; // storage blocked: never show the pop-up
  }
}
function writeSeen(level: number) {
  try {
    window.localStorage.setItem(SEEN_KEY, String(level));
  } catch {
    // storage blocked: nothing to remember
  }
  listeners.forEach((listener) => listener());
}

// true once the page runs in the browser (false on the server and during
// the first render), so we never compare against the empty server progress.
const noSubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(noSubscribe, () => true, () => false);
}

export function LevelUpCelebration() {
  const t = useTranslations("Rewards");
  const { level } = useRewards();
  const isClient = useIsClient();
  const seen = useSyncExternalStore(subscribe, readSeen, () => null);

  // First visit: remember the current level without celebrating it, so a
  // learner who already has progress doesn't get a surprise pop-up.
  useEffect(() => {
    if (isClient && seen === null) writeSeen(level.number);
  }, [isClient, seen, level.number]);

  const show = isClient && seen !== null && level.number > seen;

  // Hide it by itself after a few seconds.
  useEffect(() => {
    if (!show) return;
    const timer = window.setTimeout(() => writeSeen(level.number), SHOW_FOR_MS);
    return () => window.clearTimeout(timer);
  }, [show, level.number]);

  const name = t(`levels.${level.id}`);

  return (
    // The live region is always on the page, so screen readers announce the
    // pop-up when it appears.
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-6 z-50 flex justify-center">
      {show && (
        <div className="pointer-events-auto flex w-full max-w-sm items-center gap-4 rounded-xl bg-level p-4 text-white shadow-lg motion-safe:animate-cairo-pop">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/15 motion-safe:animate-pop">
            <Trophy className="size-8" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl font-bold">{t("levelUpTitle")}</p>
            <p>{t("levelUpText", { name, level: level.number })}</p>
          </div>
          <button
            type="button"
            onClick={() => writeSeen(level.number)}
            aria-label={t("close")}
            title={t("close")}
            className="grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/15 focus-visible:outline-white"
          >
            <X className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
