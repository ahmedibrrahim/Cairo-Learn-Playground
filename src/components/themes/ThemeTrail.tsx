"use client";

import { TrailStop } from "@/components/trail/TrailStop";
import { useAllProgress } from "@/lib/progress/localProgress";
import { getThemeStatuses } from "@/lib/progress/trailStatus";
import { LockedThemeCard } from "./LockedThemeCard";
import { ThemeCard } from "./ThemeCard";
import type { TrailTheme } from "./themeTypes";

type Props = {
  themes: TrailTheme[];
  /** How many grey "New theme · Coming soon" stops to show after the real themes. */
  comingSoonCount: number;
};

// The theme trail: a path down the page with a round stop for each theme
// and its card beside it. Themes unlock in order: finishing every mission of
// a theme opens the next one.
//
// It runs in the browser ("use client") because it reads the learner's
// progress, which is saved in this browser for now. On the server (and for
// a moment in the browser) progress is empty, so the first theme shows as
// next and the others as locked; the real statuses appear right after.
export function ThemeTrail({ themes, comingSoonCount }: Props) {
  const allProgress = useAllProgress();
  const statuses = getThemeStatuses(themes, allProgress);
  // The learner's next theme: the first open one that isn't done.
  const nextIndex = statuses.findIndex((s) => s === "ready" || s === "inProgress");
  const totalStops = themes.length + comingSoonCount;

  return (
    // An ordered list, so screen readers say "1 of 3" and so on.
    <ol>
      {themes.map((theme, index) => {
        const status = statuses[index];
        return (
          <TrailStop
            key={theme.pathwayId}
            status={status}
            label={String(theme.number)}
            isNext={index === nextIndex}
            isLast={index === totalStops - 1}
          >
            {status === "locked" || status === "comingSoon" ? (
              <LockedThemeCard number={theme.number} title={theme.title} status={status} />
            ) : (
              <ThemeCard theme={theme} status={status} />
            )}
          </TrailStop>
        );
      })}

      {/* Placeholders for themes that are planned but not added yet. */}
      {Array.from({ length: comingSoonCount }, (_, index) => {
        const number = themes.length + index + 1;
        return (
          <TrailStop
            key={`coming-soon-${number}`}
            status="comingSoon"
            label={String(number)}
            isNext={false}
            isLast={number === totalStops}
          >
            <LockedThemeCard number={number} title={null} status="comingSoon" />
          </TrailStop>
        );
      })}
    </ol>
  );
}
