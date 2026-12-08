"use client";

import { useTranslations } from "next-intl";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { isProjectFinished, useAllProgress } from "@/lib/progress/localProgress";

type Props = {
  /** The written missions to count, with the ids of their steps. */
  missions: { projectId: string; stepIds: string[] }[];
  /** How many missions there are in all, "Coming soon" ones included. */
  total: number;
  /** true on the dark Ink band at the top of a page. */
  onDark?: boolean;
  /** Show "0 of 9 missions done" too, instead of nothing. */
  alwaysShow?: boolean;
};

// The "1 of 9 missions done" bar: on a robot card and a theme card (for
// that robot's or theme's missions), and at the top of the themes and
// missions pages. It runs in the browser ("use client") because progress is
// saved in this browser for now. On cards it shows nothing until the first
// mission is finished.
export function MissionsProgress({ missions, total, onDark = false, alwaysShow = false }: Props) {
  const t = useTranslations("MissionMap");
  const all = useAllProgress();

  const done = missions.filter(
    ({ projectId, stepIds }) => all[projectId] && isProjectFinished(all[projectId], stepIds),
  ).length;
  if (done === 0 && !alwaysShow) return null;

  return (
    // basis-full: inside a row of chips, the bar takes a whole line of its own.
    <div className="basis-full">
      <ProgressBar value={done} max={total} label={t("missionsDone", { done, total })} onDark={onDark} />
    </div>
  );
}
