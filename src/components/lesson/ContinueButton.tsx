"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  steps: { id: string; href: string }[];
  quizHref: string;
  /** The reflection page, for missions that have one. */
  reflectHref?: string;
};

// The big button on a project's intro page. It sends the learner to the right
// place: the first step, the first unfinished step, the reflection (if the
// mission has one and it isn't done yet), or the quiz.
export function ContinueButton({ projectId, steps, quizHref, reflectHref }: Props) {
  const t = useTranslations("Project");
  const { progress } = useProjectProgress(projectId);

  const nextIndex = steps.findIndex((step) => !progress.steps.includes(step.id));
  let href = steps[0].href;
  let label = t("start");
  if (progress.steps.length > 0 && nextIndex !== -1) {
    href = steps[nextIndex].href;
    label = t("continueAt", { number: nextIndex + 1 });
  } else if (nextIndex === -1 && reflectHref && !progress.reflection && !progress.quizPassed) {
    href = reflectHref;
    label = t("goToReflect");
  } else if (nextIndex === -1 && !progress.quizPassed) {
    href = quizHref;
    label = t("goToQuiz");
  } else if (nextIndex === -1) {
    label = t("review");
  }

  return (
    <Link href={href} className={buttonClasses({ size: "lg" })}>
      {label}
    </Link>
  );
}
