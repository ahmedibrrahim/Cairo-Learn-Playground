"use client";

import { ArrowRight, Check, Flag, Map as MapIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MissionsProgress } from "@/components/trail/MissionsProgress";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import type { TrailStatus } from "@/lib/progress/trailStatus";
import type { ThemeInfo } from "./themeTypes";

type Props = {
  theme: ThemeInfo;
  /** "ready", "inProgress" or "done": decides the button's words. */
  status: TrailStatus;
};

// The big card for the learner's current theme, at the top of the
// "Choose a theme" screen. It is a hero-sized clickable card (brand kit
// section 7.2): "Theme 1", a large title, the summary, the number of
// missions, the learner's progress and a large Start/Continue button.
// The picture sits at the end side on wide screens (on the right in
// English, on the left in Arabic) and on top on phones.
export function ThemeSpotlight({ theme, status }: Props) {
  const t = useTranslations("ThemeMap");
  const action = status === "done" ? t("review") : status === "inProgress" ? t("continue") : t("start");

  return (
    <Link
      href={theme.href}
      className={cardClasses({
        clickable: true,
        radius: "xl",
        // The text comes first in the page (screen readers read it first);
        // flex-col-reverse shows the picture above it on phones.
        className: "group flex flex-col-reverse overflow-hidden md:flex-row",
      })}
    >
      {/* items-start keeps the chips and the button as wide as their text. */}
      <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          <Chip>{t("themeNumber", { number: theme.number })}</Chip>
          {/* Finished in words too, never colour alone (section 9). */}
          {status === "done" && (
            <Chip tone="success" icon={<Check />}>
              {t("finished")}
            </Chip>
          )}
        </div>
        <h3 className="mt-3 text-2xl font-bold transition-colors group-hover:text-brand-700 sm:text-3xl">
          {theme.title}
        </h3>
        <p className="mt-2 max-w-[60ch] text-lg text-muted">{theme.summary}</p>

        <div className="mt-5">
          <Chip icon={<Flag />}>{t("missionsCount", { count: theme.missions.length })}</Chip>
        </div>
        {/* Always shown here, even at "0 of 9", so the learner sees the goal. */}
        <div className="mt-3 w-full max-w-sm">
          <MissionsProgress
            missions={theme.missions.filter((m) => m.exists)}
            total={theme.missions.length}
            alwaysShow
          />
        </div>

        {/* Looks like a large Primary button, so it is clear what to do, but
            the whole card is the link. The arrow points the other way in Arabic. */}
        <span className={buttonClasses({ size: "lg", className: "mt-6" })}>
          {action}
          <ArrowRight className="size-5 rtl:-scale-x-100" />
        </span>
      </div>

      {/* Until themes have pictures of their own: a large white map icon on
          a Teal 700 circle, in the brand's illustration style (section 6.2).
          The circle grows a little when the card is hovered. */}
      <div className="grid aspect-video place-items-center bg-brand-50 md:aspect-auto md:w-2/5 md:shrink-0">
        <span className="grid size-28 place-items-center rounded-full bg-brand-700 transition-transform group-hover:scale-105 sm:size-32">
          <MapIcon className="size-14 text-white sm:size-16" />
        </span>
      </div>
    </Link>
  );
}
