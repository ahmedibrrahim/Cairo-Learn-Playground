"use client";

import { useTranslations } from "next-intl";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  /** A step id such as "step-1", or "upgrade". */
  pageId: string;
};

// The learner marks a step done themselves (until the playground can tell us).
// Pressing it again un-marks the step.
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
        className={
          done
            ? "min-h-12 rounded-full border-2 border-brand-dark bg-white px-8 text-lg font-bold text-brand-dark"
            : "min-h-12 rounded-full bg-brand-dark px-8 text-lg font-bold text-white hover:bg-brand-dark/90"
        }
      >
        {done ? t("done") : t("iDidIt")}
      </button>
      {/* aria-live: screen readers announce the message when it appears. */}
      <p aria-live="polite" className="font-bold text-brand-dark">
        {done && <span className="inline-block motion-safe:animate-pop">{t("greatJob")}</span>}
      </p>
    </div>
  );
}
