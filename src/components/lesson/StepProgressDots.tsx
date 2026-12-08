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

// A row of numbered circles, one per step, following the brand kit's
// "Steps" recipe (section 7.7):
// - done: filled teal with a white check,
// - current: white with a teal border and a teal number,
// - not done yet: a light grey-teal outline with a muted number.
// The step you are on also gets a soft teal halo, even when it is done.
// The filled teal is Teal 700, so the white check is easy to see (5.2:1).
// Each circle links to its step.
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
            {/* The link is 44 px, big enough for a finger (section 9); the
                circle drawn inside it is 32 px. */}
            <Link
              href={step.href}
              aria-current={current ? "step" : undefined}
              aria-label={done ? t("dotDone", { number }) : t("dot", { number })}
              className="group grid size-11 place-items-center rounded-full"
            >
              <span
                className={[
                  "grid size-8 place-items-center rounded-full border-2 text-sm font-bold transition-colors",
                  done
                    ? "border-brand-700 bg-brand-700 text-white group-hover:border-brand-800 group-hover:bg-brand-800"
                    : current
                      ? "border-brand-700 bg-surface text-brand-700"
                      : "border-line bg-surface text-muted group-hover:border-brand-600 group-hover:text-brand-700",
                  current ? "ring-4 ring-brand-100" : "",
                ].join(" ")}
              >
                {done ? <Check className="size-4" /> : number}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
