"use client";

import { useTranslations } from "next-intl";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { isProjectFinished, useAllProgress } from "@/lib/progress/localProgress";

type Props = {
  /** The kit's written missions, with the ids of their steps. */
  missions: { projectId: string; stepIds: string[] }[];
  /** How many missions the kit has in all, "Coming soon" ones included. */
  total: number;
};

// The "1 of 9 missions done" bar on a kit card. It runs in the browser
// ("use client") because progress is saved in this browser for now. Like
// the project cards, it shows nothing until the first mission is finished.
export function KitProgress({ missions, total }: Props) {
  const t = useTranslations("KitSelect");
  const all = useAllProgress();

  const done = missions.filter(
    ({ projectId, stepIds }) => all[projectId] && isProjectFinished(all[projectId], stepIds),
  ).length;
  if (done === 0) return null;

  return (
    // basis-full: the bar takes a whole line of its own under the chips.
    <div className="basis-full">
      <ProgressBar value={done} max={total} label={t("missionsDone", { done, total })} />
    </div>
  );
}
