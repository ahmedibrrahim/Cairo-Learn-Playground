"use client";

import { Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";

type Props = {
  number: number;
  /** The theme's title, or null for a "New theme" placeholder. */
  title: string | null;
  status: "locked" | "comingSoon";
};

// A slim card for a theme the learner can't open yet. It is not a link, so
// it has no hover effect and the Tab key skips it. Locked things use the
// "locked" colour with a lock icon (brand kit section 3.4), and never
// colour alone: the chip says "Locked" or "Coming soon" in words, and a
// locked theme also says what to do next (section 8).
export function LockedThemeCard({ number, title, status }: Props) {
  const t = useTranslations("ThemeMap");

  return (
    <div className={cardClasses({ className: "flex-1 p-4 sm:p-5" })}>
      <h2 className="text-lg font-semibold tracking-normal text-ink-3">
        {t("themeNumber", { number })} · {title ?? t("newTheme")}
      </h2>
      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
        <Chip tone="locked" icon={<Lock />}>
          {status === "comingSoon" ? t("comingSoon") : t("locked")}
        </Chip>
        {status === "locked" && number > 1 && (
          <span className="text-sm text-muted">{t("unlockHint", { number: number - 1 })}</span>
        )}
      </p>
    </div>
  );
}
