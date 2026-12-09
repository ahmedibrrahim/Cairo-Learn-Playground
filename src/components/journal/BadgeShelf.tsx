"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { BadgeCircle } from "@/components/rewards/BadgeCircle";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import {
  BADGES,
  GOOD_GUESSER_TARGET,
  GREAT_DEBUGGER_TARGET,
  checkedGuessCount,
  earnedBadgeIds,
  fixCount,
  type CategoryFacts,
  type MissionFacts,
} from "@/lib/rewards/badges";
import type { AllProgress } from "@/lib/progress/localProgress";

type Props = {
  allProgress: AllProgress;
  missions: MissionFacts[];
  categories: CategoryFacts[];
};

// Every badge, earned or not yet. Earned badges are coloured circles with
// a white icon and "Earned!"; the others are grey with a lock and say how
// to earn them. For the "count" badges, the learner sees how far along
// they are, e.g. "3 of 10".
export function BadgeShelf({ allProgress, missions, categories }: Props) {
  const t = useTranslations("Journal");
  const tBadges = useTranslations("Rewards.badges");
  const earned = new Set(earnedBadgeIds({ allProgress, missions, categories }));

  // How far along the learner is, for badges earned by doing something N times.
  const counts: Record<string, { count: number; target: number }> = {
    "good-guesser": { count: checkedGuessCount(allProgress), target: GOOD_GUESSER_TARGET },
    "great-debugger": { count: fixCount(allProgress), target: GREAT_DEBUGGER_TARGET },
  };

  return (
    <section aria-labelledby="badges-title" className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="badges-title" className="text-2xl font-bold">
          {t("badgesTitle")}
        </h2>
        <p className="text-muted">{t("badgesCount", { earned: earned.size, total: BADGES.length })}</p>
      </div>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {BADGES.map((badge) => {
          const isEarned = earned.has(badge.id);
          const count = counts[badge.id];
          return (
            <li key={badge.id} className={cardClasses({ className: "flex items-center gap-4 p-4" })}>
              <BadgeCircle icon={badge.icon} color={badge.color} earned={isEarned} />
              <div className="min-w-0 flex-1">
                <p className="font-bold">{tBadges(`${badge.id}.name`)}</p>
                {isEarned ? (
                  <p className="mt-1">
                    <Chip tone="success" icon={<Check />}>
                      {t("earned")}
                    </Chip>
                  </p>
                ) : (
                  <>
                    <p className="sr-only">{t("notYet")}</p>
                    <p className="text-base text-muted">{tBadges(`${badge.id}.how`)}</p>
                    {count && (
                      <p className="mt-1 text-sm font-semibold text-ink-3">
                        {t("badgeProgress", { count: Math.min(count.count, count.target), target: count.target })}
                      </p>
                    )}
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
