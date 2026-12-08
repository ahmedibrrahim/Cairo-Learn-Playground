"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useProjectProgress } from "@/lib/progress/localProgress";

// "2 of 5 steps done" on a project card, or "Finished" when every step is
// done and the quiz is passed.
export function ProjectProgressBadge({ projectId, stepIds }: { projectId: string; stepIds: string[] }) {
  const t = useTranslations("Pathway");
  const { progress } = useProjectProgress(projectId);

  const done = stepIds.filter((id) => progress.steps.includes(id)).length;
  const finished = done === stepIds.length && progress.quizPassed;
  if (done === 0 && !progress.quizPassed) return null;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-dark px-3 py-1 text-sm font-bold text-white">
      {finished && <Check className="size-4" />}
      {finished ? t("finished") : t("stepsDone", { done, total: stepIds.length })}
    </span>
  );
}
