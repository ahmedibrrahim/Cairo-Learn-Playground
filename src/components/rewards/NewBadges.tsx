"use client";

import { useTranslations } from "next-intl";
import { BADGES } from "@/lib/rewards/badges";
import { BadgeCircle } from "./BadgeCircle";

type Props = {
  /** The badges the learner has just earned, by id. */
  ids: string[];
  /** Spacing and position only, e.g. "mx-auto mt-6". */
  className?: string;
};

// "New badge: Deep Thinker", with the badge itself, shown where the learner
// earns it: on the quiz result and at the end of the Think cards.
export function NewBadges({ ids, className = "" }: Props) {
  const t = useTranslations("Rewards");
  return BADGES.filter((badge) => ids.includes(badge.id)).map((badge) => (
    <div
      key={badge.id}
      className={`flex w-fit items-center gap-4 rounded-lg bg-brand-50 px-5 py-4 text-start ${className}`}
    >
      <BadgeCircle icon={badge.icon} color={badge.color} earned />
      <p className="text-lg font-bold">{t("newBadge", { name: t(`badges.${badge.id}.name`) })}</p>
    </div>
  ));
}
