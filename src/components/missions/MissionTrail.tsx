"use client";

import { Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { TrailStop } from "@/components/trail/TrailStop";
import { cardClasses } from "@/components/ui/cardClasses";
import { useAllProgress } from "@/lib/progress/localProgress";
import { getMissionStatuses, isThemeDone, type MissionInfo } from "@/lib/progress/trailStatus";
import { LockedMissionCard } from "./LockedMissionCard";
import { MissionCard } from "./MissionCard";
import type { TrailZone } from "./trailTypes";

type Props = {
  zones: TrailZone[];
  /**
   * The theme before this one, or null for the first theme. This theme
   * opens only when every mission of the theme before it is finished.
   */
  previousTheme: { number: number; missions: MissionInfo[] } | null;
};

// The mission trail of one theme: a path down the page with a round stop
// for each mission and its card beside it, zone by zone (Explore, Design,
// Invent).
//
// It runs in the browser ("use client") because it reads the learner's
// progress, which is saved in this browser for now. On the server (and for
// a moment in the browser) progress is empty, so the first mission shows as
// next and the others as locked; the real statuses appear right after.
export function MissionTrail({ zones, previousTheme }: Props) {
  const t = useTranslations("MissionMap");
  const tTheme = useTranslations("ThemeMap");
  const allProgress = useAllProgress();

  // Is this theme open? (Someone can type the address of a locked theme.)
  const themeOpen = !previousTheme || isThemeDone(previousTheme.missions, allProgress);

  // Statuses are worked out over the whole theme in order, so finishing the
  // last Explore mission unlocks the first Design mission.
  const missions = zones.flatMap((zone) => zone.missions);
  const statusList = getMissionStatuses(missions, allProgress, themeOpen);
  const statusOf = new Map(missions.map((m, i) => [m.projectId, statusList[i]]));
  const previousCodeOf = new Map(
    missions.map((m, i) => [m.projectId, i > 0 ? missions[i - 1].code : null]),
  );
  // The learner's next mission: the first open one that isn't done.
  const nextId = missions.find((m) => {
    const status = statusOf.get(m.projectId);
    return status === "ready" || status === "inProgress";
  })?.projectId;

  return (
    <div className="space-y-12">
      {/* A locked theme still shows its missions, all locked, with a note
          that says what to do next. */}
      {!themeOpen && previousTheme && (
        <div className={cardClasses({ className: "flex items-center gap-3 p-4" })}>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-locked">
            <Lock className="size-5 text-white" />
          </span>
          <p className="font-medium">{tTheme("lockedNotice", { number: previousTheme.number })}</p>
        </div>
      )}

      {zones.map((zone) => {
        const done = zone.missions.filter((m) => statusOf.get(m.projectId) === "done").length;
        return (
          <section key={zone.key} aria-labelledby={`zone-${zone.key}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 id={`zone-${zone.key}`} className="text-2xl font-bold">
                {zone.title}
              </h2>
              <p className="text-sm font-medium text-muted">
                {t("zoneDone", { done, total: zone.missions.length })}
              </p>
            </div>

            {/* An ordered list, so screen readers say "1 of 6" and so on. */}
            <ol className="mt-5">
              {zone.missions.map((mission, index) => {
                const status = statusOf.get(mission.projectId) ?? "locked";
                return (
                  <TrailStop
                    key={mission.projectId}
                    status={status}
                    label={mission.code}
                    isNext={mission.projectId === nextId}
                    isLast={index === zone.missions.length - 1}
                  >
                    {status === "locked" || status === "comingSoon" ? (
                      <LockedMissionCard
                        mission={mission}
                        status={status}
                        previousCode={previousCodeOf.get(mission.projectId) ?? null}
                      />
                    ) : (
                      <MissionCard mission={mission} isNext={mission.projectId === nextId} />
                    )}
                  </TrailStop>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
