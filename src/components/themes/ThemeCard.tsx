"use client";

import { ArrowRight, Flag, Map as MapIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MissionsProgress } from "@/components/trail/MissionsProgress";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import type { TrailStatus } from "@/lib/progress/trailStatus";
import type { TrailTheme } from "./themeTypes";

type Props = {
  theme: TrailTheme;
  /** "ready", "inProgress" or "done": decides the button's words. */
  status: TrailStatus;
};

// A theme the learner can open. Like the mission card (brand kit section
// 7.2): a picture area, then "Theme 1", the title, one line about the
// theme, the number of missions and the learner's progress. On phones the
// picture is on top; on wider screens it sits at the start side.
export function ThemeCard({ theme, status }: Props) {
  const t = useTranslations("ThemeMap");
  const action = status === "done" ? t("review") : status === "inProgress" ? t("continue") : t("start");

  return (
    <Link
      href={theme.href}
      className={cardClasses({
        clickable: true,
        radius: "xl",
        className: "group flex flex-1 flex-col overflow-hidden sm:flex-row",
      })}
    >
      {/* Until themes have pictures of their own: a white map icon on a
          Teal 700 circle, in the brand's illustration style (section 6.2). */}
      <div className="grid aspect-video place-items-center bg-brand-50 sm:aspect-auto sm:w-56 sm:shrink-0">
        <span className="grid size-20 place-items-center rounded-full bg-brand-700 transition-transform group-hover:scale-105">
          <MapIcon className="size-10 text-white" />
        </span>
      </div>

      {/* items-start keeps the chips and the button as wide as their text. */}
      <div className="flex flex-1 flex-col items-start p-5">
        <Chip>{t("themeNumber", { number: theme.number })}</Chip>
        {/* A card title: 20 px, semibold, no negative letter-spacing. */}
        <h2 className="mt-2 text-xl font-semibold tracking-normal transition-colors group-hover:text-brand-700">
          {theme.title}
        </h2>
        <p className="mt-1 text-muted">{theme.summary}</p>

        <div className="mt-auto flex w-full flex-wrap items-center gap-x-2 gap-y-3 pt-4">
          <Chip icon={<Flag />}>{t("missionsCount", { count: theme.missions.length })}</Chip>
          <MissionsProgress
            missions={theme.missions.filter((m) => m.exists)}
            total={theme.missions.length}
          />
        </div>

        {/* Looks like a Primary button, so it is clear what to do, but the
            whole card is the link. The arrow points the other way in Arabic. */}
        <span className={buttonClasses({ className: "mt-5" })}>
          {action}
          <ArrowRight className="size-5 rtl:-scale-x-100" />
        </span>
      </div>
    </Link>
  );
}
