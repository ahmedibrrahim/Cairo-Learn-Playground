"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Chip } from "@/components/ui/Chip";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { isProjectFinished, useProjectProgress } from "@/lib/progress/localProgress";

// The progress part of a mission card. It shows:
// - nothing, before the learner starts the mission;
// - a bar with "2 of 5 steps done", while they work on it;
// - a full bar with "Next: the quiz", when every step is done but the quiz
//   isn't passed yet (the next mission unlocks only after the quiz);
// - a green "Finished" chip, when every step is done and the quiz is passed.
// It runs in the browser ("use client") because progress is saved in this
// browser for now.
//
// It sits inside the card's row of chips: the "Finished" chip joins the row,
// and the bar takes a whole line of its own under the chips (basis-full).
export function ProjectProgress({ projectId, stepIds }: { projectId: string; stepIds: string[] }) {
  const t = useTranslations("MissionMap");
  const { progress } = useProjectProgress(projectId);

  const done = stepIds.filter((id) => progress.steps.includes(id)).length;
  if (done === 0 && !progress.quizPassed) return null;

  if (isProjectFinished(progress, stepIds)) {
    return (
      <Chip tone="success" icon={<Check />}>
        {t("finished")}
      </Chip>
    );
  }

  return (
    <div className="basis-full">
      <ProgressBar
        value={done}
        max={stepIds.length}
        label={
          done === stepIds.length ? t("quizNext") : t("stepsDone", { done, total: stepIds.length })
        }
      />
    </div>
  );
}
