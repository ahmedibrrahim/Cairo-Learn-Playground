"use client";

import { ArrowRight, NotebookPen } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { useAllProgress } from "@/lib/progress/localProgress";
import type { CategoryFacts, MissionFacts } from "@/lib/rewards/badges";
import { useIsClient } from "@/lib/useIsClient";
import { BadgeShelf } from "./BadgeShelf";
import { JournalCharts } from "./JournalCharts";
import { JournalMissionCard } from "./JournalMissionCard";
import type { JournalMission } from "./journalTypes";

type Props = {
  /** Every written mission's texts, in the page's language. */
  missions: JournalMission[];
  /** What the badge rules need to know about missions and categories. */
  badgeMissions: MissionFacts[];
  badgeCategories: CategoryFacts[];
  /** Where "Start your first mission" goes. */
  startHref: string;
};

// The body of the Maker Journal (docs/LEARNING-DESIGN.md section 7): the
// badges, then one card per mission the learner has started, in the order
// they started them. It runs in the browser, where progress is saved; the
// server page gives it the mission texts to match the saved answers to.
export function MakerJournal({ missions, badgeMissions, badgeCategories, startHref }: Props) {
  const t = useTranslations("Journal");
  const allProgress = useAllProgress();
  const isClient = useIsClient();

  // Missions with any saved progress, oldest first. (Progress saved before
  // the journal existed has no start time; those come first.)
  const started = missions
    .filter((mission) => allProgress[mission.projectId])
    .sort((a, b) =>
      (allProgress[a.projectId].startedAt ?? "").localeCompare(allProgress[b.projectId].startedAt ?? ""),
    );

  // The charts appear once there is something to draw.
  const hasProgress = started.length > 0;

  return (
    <>
      {hasProgress && <JournalCharts allProgress={allProgress} />}

      <BadgeShelf allProgress={allProgress} missions={badgeMissions} categories={badgeCategories} />

      <section aria-labelledby="missions-title" className="mt-10">
        <h2 id="missions-title" className="text-2xl font-bold">
          {t("missionsTitle")}
        </h2>

        {/* Wait for the browser before deciding the journal is empty, so a
            learner with progress never sees the empty message flash by. */}
        {isClient && started.length === 0 && (
          <div className={cardClasses({ radius: "xl", className: "mt-4 flex flex-col items-start gap-4 p-6 sm:p-8" })}>
            <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-brand-50 text-brand-700">
              <NotebookPen className="size-7" />
            </span>
            <div>
              <p className="text-xl font-bold">{t("emptyTitle")}</p>
              <p className="mt-1 text-lg text-muted">{t("emptyText")}</p>
            </div>
            <Link href={startHref} className={buttonClasses({ size: "lg" })}>
              {t("startFirst")}
              <ArrowRight className="size-5 rtl:-scale-x-100" />
            </Link>
          </div>
        )}

        {started.length > 0 && (
          <ol className="mt-4 space-y-5">
            {started.map((mission, index) => (
              <li key={mission.projectId}>
                {/* The latest mission (the last one started) starts open. */}
                <JournalMissionCard
                  mission={mission}
                  progress={allProgress[mission.projectId]}
                  defaultOpen={index === started.length - 1}
                />
              </li>
            ))}
          </ol>
        )}
      </section>
    </>
  );
}
