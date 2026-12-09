"use client";

import { ArrowRight, ClipboardCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { isProjectFinished, useAllProgress } from "@/lib/progress/localProgress";
import { useSetupProgress } from "@/lib/progress/setupProgress";
import { useIsClient } from "@/lib/useIsClient";

type Props = {
  kitId: string;
  /** The "Before you start" page. */
  href: string;
  /** Every part of that page. */
  partIds: string[];
  /** The kit's first mission: finishing it proves the robot is connected. */
  firstMission: { projectId: string; stepIds: string[] } | null;
};

// Above the mission trail: a card that sends new learners to "Before you
// start". Once every part is ready, or the first mission is finished, it
// shrinks to a small link, so the port map is always easy to find again.
export function SetupReminder({ kitId, href, partIds, firstMission }: Props) {
  const t = useTranslations("Setup.reminder");
  const isClient = useIsClient();
  const { ready } = useSetupProgress(kitId);
  const allProgress = useAllProgress();

  const progress = firstMission && allProgress[firstMission.projectId];
  const finishedFirst = progress ? isProjectFinished(progress, firstMission.stepIds) : false;
  const isNew = isClient && !finishedFirst && !partIds.every((id) => ready.includes(id));

  if (!isNew) {
    return (
      <Link href={href} className={buttonClasses({ variant: "ghost", className: "mb-6" })}>
        <ClipboardCheck className="size-5" />
        {t("link")}
      </Link>
    );
  }
  return (
    <section
      aria-labelledby="setup-reminder"
      className={cardClasses({ radius: "xl", className: "mb-10 flex flex-wrap items-center gap-4 p-5" })}
    >
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
        <ClipboardCheck className="size-6" />
      </span>
      <div className="min-w-0 flex-1 basis-60">
        <h2 id="setup-reminder" className="text-xl font-semibold tracking-normal">
          {t("title")}
        </h2>
        <p className="mt-1 text-muted">{t("text")}</p>
      </div>
      <Link href={href} className={buttonClasses()}>
        {t("button")}
        <ArrowRight className="size-5 rtl:-scale-x-100" />
      </Link>
    </section>
  );
}
