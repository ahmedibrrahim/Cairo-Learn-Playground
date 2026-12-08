import { useMemo } from "react";
import { useAllProgress } from "@/lib/progress/localProgress";
import { levelFor } from "./levels";
import { totalXp } from "./xp";

/**
 * The learner's total XP and level, for components that run in the browser.
 * Like the rest of progress it is empty (0 XP, level 1) on the server and
 * fills in as soon as the page runs in the browser.
 */
export function useRewards() {
  const allProgress = useAllProgress();
  return useMemo(() => {
    const xp = totalXp(allProgress);
    return { xp, ...levelFor(xp) };
  }, [allProgress]);
}
