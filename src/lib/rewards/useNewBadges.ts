import { useCallback, useEffect, useRef, useState } from "react";
import { readAllProgress } from "@/lib/progress/localProgress";
import { earnedBadgeIds, type BadgeFacts } from "./badges";

/**
 * Finds out which badges a learner earns on a page, to announce them there.
 * Wrap every change that could earn one: `track(() => answerThink(...))`.
 *
 * A badge is new if the learner didn't have it before their first change on
 * this visit. So clearing an answer and typing it again never announces an
 * old badge, and coming back to the page later starts fresh.
 */
export function useNewBadges({ missions, categories }: Omit<BadgeFacts, "allProgress">) {
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const before = useRef<string[] | null>(null);

  const track = useCallback(
    (change: () => void) => {
      const earnedNow = () => earnedBadgeIds({ allProgress: readAllProgress(), missions, categories });
      const had = before.current ?? earnedNow();
      before.current = had;
      change();
      setNewBadges(earnedNow().filter((id) => !had.includes(id)));
    },
    [missions, categories],
  );

  // Next.js keeps pages the learner just left in memory. This runs when they
  // leave, so the badge isn't announced again when they come back.
  useEffect(
    () => () => {
      before.current = null;
      setNewBadges([]);
    },
    [],
  );

  return { newBadges, track };
}
