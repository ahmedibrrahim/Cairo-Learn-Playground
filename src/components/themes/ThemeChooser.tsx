"use client";

import { useTranslations } from "next-intl";
import { cardClasses } from "@/components/ui/cardClasses";
import { useAllProgress } from "@/lib/progress/localProgress";
import { getThemeStatuses, type TrailStatus } from "@/lib/progress/trailStatus";
import { ThemeRow } from "./ThemeRow";
import { ThemeSpotlight } from "./ThemeSpotlight";
import type { ThemeInfo } from "./themeTypes";

type Props = {
  themes: ThemeInfo[];
  /** How many grey "New theme · Coming soon" rows to show after the real themes. */
  comingSoonCount: number;
};

// The "Choose a theme" screen's main part: the learner's current theme in
// a big spotlight card, then the other themes as a slim list in order.
// Each of the three screens has its own shape, so learners always know
// where they are: robots are a grid, themes are a spotlight and a list,
// missions are a trail.
//
// Themes unlock in order: finishing every mission of a theme opens the next
// one. This runs in the browser ("use client") because it reads the
// learner's progress, which is saved in this browser for now. On the server
// (and for a moment in the browser) progress is empty, so Theme 1 is in the
// spotlight; the real statuses appear right after.
export function ThemeChooser({ themes, comingSoonCount }: Props) {
  const t = useTranslations("ThemeMap");
  const allProgress = useAllProgress();
  const statuses = getThemeStatuses(themes, allProgress);
  const spotlight = pickSpotlight(statuses);

  // Every theme except the one in the spotlight, still in order.
  const others = themes
    .map((theme, index) => ({ theme, status: statuses[index], index }))
    .filter(({ index }) => index !== spotlight);
  const hasRows = others.length + comingSoonCount > 0;

  return (
    <div className="flex flex-col gap-10">
      {spotlight >= 0 && (
        <section aria-labelledby="your-theme">
          <h2 id="your-theme" className="text-2xl font-bold">
            {t("yourTheme")}
          </h2>
          <div className="mt-5">
            <ThemeSpotlight theme={themes[spotlight]} status={statuses[spotlight]} />
          </div>
        </section>
      )}

      {hasRows && (
        <section aria-labelledby="more-themes">
          <h2 id="more-themes" className="text-2xl font-bold">
            {spotlight >= 0 ? t("moreThemes") : t("allThemes")}
          </h2>
          {/* One card with a thin line between rows. The first and last
              rows get the card's rounded corners, so their hover colour
              doesn't poke out of it. */}
          <ul
            className={cardClasses({
              radius: "xl",
              className:
                "mt-5 divide-y divide-line [&>li:first-child>*]:rounded-t-xl [&>li:last-child>*]:rounded-b-xl",
            })}
          >
            {others.map(({ theme, status }) => (
              <li key={theme.pathwayId}>
                <ThemeRow
                  number={theme.number}
                  title={theme.title}
                  status={status}
                  href={theme.href}
                  missionCount={theme.missions.length}
                />
              </li>
            ))}

            {/* Placeholders for themes that are planned but not added yet. */}
            {Array.from({ length: comingSoonCount }, (_, index) => {
              const number = themes.length + index + 1;
              return (
                <li key={`coming-soon-${number}`}>
                  <ThemeRow number={number} title={null} status="comingSoon" href={null} missionCount={null} />
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

/**
 * Which theme goes in the spotlight: the learner's current one (the first
 * open theme that isn't finished). When every theme is finished, the last
 * one, to review. -1 when no theme can be opened yet (for example, Theme 1
 * has no written missions), and then the page shows only the list.
 */
function pickSpotlight(statuses: TrailStatus[]): number {
  const current = statuses.findIndex((s) => s === "ready" || s === "inProgress");
  return current >= 0 ? current : statuses.lastIndexOf("done");
}
