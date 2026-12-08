"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  steps: { id: string; href: string }[];
  currentId: string;
};

// A row of numbered circles, one per step. Done steps are filled in,
// the current step has a ring. Each circle links to its step.
export function StepProgressDots({ projectId, steps, currentId }: Props) {
  const t = useTranslations("Step");
  const { progress } = useProjectProgress(projectId);

  return (
    <ol className="flex flex-wrap gap-2" aria-label={t("progressLabel")}>
      {steps.map((step, index) => {
        const done = progress.steps.includes(step.id);
        const current = step.id === currentId;
        const number = index + 1;
        return (
          <li key={step.id}>
            <Link
              href={step.href}
              aria-current={current ? "step" : undefined}
              aria-label={done ? t("dotDone", { number }) : t("dot", { number })}
              className={[
                "flex size-9 items-center justify-center rounded-full border-2 text-sm font-bold",
                done
                  ? "border-brand-dark bg-brand-dark text-white"
                  : "border-brand-dark/40 bg-white text-brand-dark",
                current ? "ring-3 ring-brand ring-offset-2" : "",
              ].join(" ")}
            >
              {done ? <Check className="size-4" /> : number}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
