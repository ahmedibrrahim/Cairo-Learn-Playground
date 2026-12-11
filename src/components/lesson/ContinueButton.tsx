"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  steps: { id: string; href: string }[];
  quizHref: string;
  /** The checklist page, for Design missions. */
  checklistHref?: string;
  /** The reflection page, for missions that have one. */
  reflectHref?: string;
};

// The big button on a project's intro page. It sends the learner to the right
// place: the first step, the first unfinished step, the checklist, the
// reflection (if the mission has them and they aren't done yet), or the quiz.
// A learner who went on to the reflection without ticking everything is never
// sent back to the checklist.
export function ContinueButton({ projectId, steps, quizHref, checklistHref, reflectHref }: Props) {
  const t = useTranslations("Project");
  const { progress } = useProjectProgress(projectId);

  const nextIndex = steps.findIndex((step) => !progress.steps.includes(step.id));
  let href = steps[0].href;
  let label = t("start");
  if (nextIndex !== -1) {
    // Some steps are left. With none done yet, the button stays "Start".
    if (progress.steps.length > 0) {
      href = steps[nextIndex].href;
      label = t("continueAt", { number: nextIndex + 1 });
    }
  } else if (progress.quizPassed) {
    label = t("review");
  } else if (checklistHref && !progress.checklist?.complete && !progress.reflection) {
    href = checklistHref;
    label = t("goToChecklist");
  } else if (reflectHref && !progress.reflection) {
    href = reflectHref;
    label = t("goToReflect");
  } else {
    href = quizHref;
    label = t("goToQuiz");
  }

  return (
    <Link href={href} className={buttonClasses({ size: "lg" })}>
      {label}
    </Link>
  );
}
