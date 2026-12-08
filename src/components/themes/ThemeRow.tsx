"use client";

import { ArrowRight, Check, Flag, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { TrailNode } from "@/components/trail/TrailNode";
import { Chip } from "@/components/ui/Chip";
import type { TrailStatus } from "@/lib/progress/trailStatus";

type Props = {
  number: number;
  /** The theme's title, or null for a "New theme" placeholder. */
  title: string | null;
  status: TrailStatus;
  /** Where the row goes, or null when the theme can't be opened yet. */
  href: string | null;
  /** How many missions the theme has, or null for a placeholder. */
  missionCount: number | null;
};

// One slim row in the "More themes" list: a round badge (a check when
// finished, the number when open, a lock when locked), "Theme 2", the
// title and its status in words. Finished and open themes are links;
// locked and "Coming soon" themes are not, so the Tab key skips them.
// Locked things use the "locked" colour with a lock icon (brand kit
// section 3.4) and always say what to do next (section 8).
export function ThemeRow({ number, title, status, href, missionCount }: Props) {
  const t = useTranslations("ThemeMap");
  const isLocked = status === "locked" || status === "comingSoon";
  // A locked theme is never a link, even if it has an address.
  const link = isLocked ? null : href;
  const action = status === "done" ? t("review") : status === "inProgress" ? t("continue") : t("start");

  const content = (
    <>
      {/* The same 48 px badge as the mission trail, so a check or a lock
          means the same thing on every screen. */}
      <TrailNode status={status} label={String(number)} isNext={false} />

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-muted">{t("themeNumber", { number })}</p>
        <h3 className="text-lg font-semibold tracking-normal transition-colors group-hover:text-brand-700">
          {title ?? t("newTheme")}
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          {status === "done" && (
            <Chip tone="success" icon={<Check />}>
              {t("finished")}
            </Chip>
          )}
          {!isLocked && missionCount !== null && (
            <Chip icon={<Flag />}>{t("missionsCount", { count: missionCount })}</Chip>
          )}
          {isLocked && (
            <Chip tone="locked" icon={<Lock />}>
              {status === "comingSoon" ? t("comingSoon") : t("locked")}
            </Chip>
          )}
          {status === "locked" && number > 1 && (
            <span className="text-sm text-muted">{t("unlockHint", { number: number - 1 })}</span>
          )}
        </div>
      </div>

      {/* What clicking does, in Teal 700 like a link. The arrow points the
          other way in Arabic. */}
      {link && (
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-700">
          {action}
          <ArrowRight className="size-5 rtl:-scale-x-100" />
        </span>
      )}
    </>
  );

  const rowClasses = "flex items-center gap-4 p-4 sm:px-6";
  if (!link) return <div className={rowClasses}>{content}</div>;
  return (
    // The focus ring is drawn inside the row, so it isn't hidden by the
    // rows around it.
    <Link
      href={link}
      className={`group ${rowClasses} transition-colors hover:bg-brand-50 focus-visible:-outline-offset-2`}
    >
      {content}
    </Link>
  );
}
