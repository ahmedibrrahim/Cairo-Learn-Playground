"use client";

import { Check, PartyPopper } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  /** A step id such as "step-1", or "upgrade". */
  pageId: string;
};

// The learner marks a step done themselves (until the playground can tell us).
// Pressing it again un-marks the step.
// "I did it!" is the step page's one Coral (celebrating) action. Once the step
// is done, the button turns calm (secondary) and shows a check mark.
export function IDidItButton({ projectId, pageId }: Props) {
  const t = useTranslations("Step");
  const { progress, setStepDone, setUpgradeDone } = useProjectProgress(projectId);

  const isUpgrade = pageId === "upgrade";
  const done = isUpgrade ? progress.upgradeDone : progress.steps.includes(pageId);

  function toggle() {
    if (isUpgrade) setUpgradeDone(!done);
    else setStepDone(pageId, !done);
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={done}
        className={buttonClasses({ variant: done ? "secondary" : "action", size: "lg" })}
      >
        {done && <Check className="size-5" />}
        {done ? t("done") : t("iDidIt")}
      </button>
      {/* aria-live: screen readers announce the message when it appears. */}
      <p aria-live="polite" className="font-bold text-brand-700">
        {done && (
          <span className="inline-flex items-center gap-2 motion-safe:animate-pop">
            <PartyPopper className="size-5" />
            {t("greatJob")}
          </span>
        )}
      </p>
    </div>
  );
}
