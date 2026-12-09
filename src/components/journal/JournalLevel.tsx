"use client";

import { Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useRewards } from "@/lib/rewards/useRewards";

// The learner's level at the top of the Maker Journal, on the dark band:
// "Level 2: Tinkerer", their total XP and a bar to the next level.
// The trophy circle uses the Level colour (brand kit section 3.4).
// It runs in the browser because XP comes from the progress saved there.
export function JournalLevel() {
  const t = useTranslations("Journal");
  const tRewards = useTranslations("Rewards");
  const { xp, level, next, xpIntoLevel, xpForNext } = useRewards();

  return (
    <div className="mt-6 flex items-center gap-4 rounded-xl bg-white/10 p-4 sm:p-5">
      <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-level text-white">
        <Trophy className="size-7" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xl font-bold text-white">
          {t("levelTitle", { level: level.number, name: tRewards(`levels.${level.id}`) })}
        </p>
        <p className="text-white/80">{t("xpTotal", { xp })}</p>
        <div className="mt-2">
          {/* At the top level there is no next level: the bar is full. */}
          <ProgressBar
            onDark
            value={next ? xpIntoLevel : 1}
            max={next ? xpForNext : 1}
            label={
              next
                ? t("toNext", { xp: next.minXp - xp, name: tRewards(`levels.${next.id}`) })
                : t("topLevel")
            }
          />
        </div>
      </div>
    </div>
  );
}
