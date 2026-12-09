"use client";

import { Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useRewards } from "@/lib/rewards/useRewards";

// The learner's level and XP in the site header, e.g. "Lv 2 · 140 XP".
// Levels use the Level colours (brand kit section 3.4): purple text on a
// pale purple pill (6.5:1), which also reads well on the dark header.
// It runs in the browser because XP comes from the progress saved there.
// It is the only way into the Maker Journal page ("My Invention Lab"), where the
// learner sees their level, badges and everything they made.
export function LevelChip() {
  const t = useTranslations("Rewards");
  const { xp, level } = useRewards();
  const name = t(`levels.${level.id}`);

  return (
    <Link
      href="/journal"
      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-level-100 px-3 text-sm font-bold whitespace-nowrap text-level-700 transition-colors hover:bg-white"
      title={t("levelChipLabel", { level: level.number, name, xp })}
    >
      <Trophy className="size-4 shrink-0" aria-hidden="true" />
      {/* Phones show only "Lv 2", so the header still fits; wider screens
          add the XP. Screen readers hear the full sentence instead. */}
      <span aria-hidden="true" className="sm:hidden">{t("levelChipShort", { level: level.number })}</span>
      <span aria-hidden="true" className="hidden sm:inline">{t("levelChip", { level: level.number, xp })}</span>
      <span className="sr-only">{t("levelChipLabel", { level: level.number, name, xp })}</span>
    </Link>
  );
}
