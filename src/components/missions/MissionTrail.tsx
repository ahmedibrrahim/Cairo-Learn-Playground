"use client";

import { useTranslations } from "next-intl";
import { useAllProgress } from "@/lib/progress/localProgress";
import { getMissionStatuses } from "@/lib/progress/missionStatus";
import { LockedMissionCard } from "./LockedMissionCard";
import { MissionCard } from "./MissionCard";
import { MissionNode } from "./MissionNode";
import type { TrailZone } from "./trailTypes";

type Props = {
  zones: TrailZone[];
  /** true when the kit has more than one pathway, so pathway titles are shown. */
  showPathwayTitles: boolean;
};

// The mission trail: a path down the page with a round stop for each
// mission and its card beside it, zone by zone (Explore, Design, Invent).
//
// It runs in the browser ("use client") because it reads the learner's
// progress, which is saved in this browser for now. On the server (and for
// a moment in the browser) progress is empty, so the first mission shows as
// next and the others as locked; the real statuses appear right after.
export function MissionTrail({ zones, showPathwayTitles }: Props) {
  const t = useTranslations("MissionMap");
  const allProgress = useAllProgress();

  // Statuses are worked out over the whole kit in order, so finishing the
  // last Explore mission unlocks the first Design mission.
  const missions = zones.flatMap((zone) => zone.missions);
  const statusList = getMissionStatuses(missions, allProgress);
  const statusOf = new Map(missions.map((m, i) => [m.projectId, statusList[i]]));
  const previousCodeOf = new Map(
    missions.map((m, i) => [m.projectId, i > 0 ? missions[i - 1].code : null]),
  );
  // The learner's next mission: the first open one that isn't done.
  const nextId = missions.find((m) => {
    const status = statusOf.get(m.projectId);
    return status === "ready" || status === "inProgress";
  })?.projectId;

  // Keep headings in order: pathway (h2) > zone (h3) > card (h4) when there
  // are several pathways, otherwise zone (h2) > card (h3).
  const ZoneHeading = showPathwayTitles ? "h3" : "h2";
  const cardHeading = showPathwayTitles ? "h4" : "h3";

  return (
    <div className="space-y-12">
      {zones.map((zone) => {
        const done = zone.missions.filter((m) => statusOf.get(m.projectId) === "done").length;
        return (
          <section key={zone.key} aria-labelledby={`zone-${zone.key}`}>
            {zone.pathwayTitle && (
              <h2 className="mb-6 text-h1-mobile font-bold">{zone.pathwayTitle}</h2>
            )}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <ZoneHeading id={`zone-${zone.key}`} className="text-2xl font-bold">
                {zone.title}
              </ZoneHeading>
              <p className="text-sm font-medium text-muted">
                {t("zoneDone", { done, total: zone.missions.length })}
              </p>
            </div>

            {/* An ordered list, so screen readers say "1 of 6" and so on. */}
            <ol className="mt-5">
              {zone.missions.map((mission, index) => {
                const status = statusOf.get(mission.projectId) ?? "locked";
                const isLast = index === zone.missions.length - 1;
                return (
                  <li key={mission.projectId} className={`relative flex gap-3 sm:gap-5 ${isLast ? "" : "pb-6"}`}>
                    {/* The path from this stop down to the next one: solid
                        teal after a finished mission, dashed grey ahead.
                        "start" puts it on the left in English and on the
                        right in Arabic. It starts under the node (12 px +
                        48 px from the top) and reaches the next node. */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className={[
                          "absolute start-[23px] top-[3.75rem] -bottom-3 border-s-2",
                          status === "done" ? "border-brand-700" : "border-dashed border-line-strong",
                        ].join(" ")}
                      />
                    )}
                    <div className="pt-3">
                      <MissionNode
                        status={status}
                        code={mission.code}
                        isNext={mission.projectId === nextId}
                      />
                    </div>
                    {status === "locked" || status === "comingSoon" ? (
                      <LockedMissionCard
                        mission={mission}
                        status={status}
                        previousCode={previousCodeOf.get(mission.projectId) ?? null}
                        heading={cardHeading}
                      />
                    ) : (
                      <MissionCard
                        mission={mission}
                        isNext={mission.projectId === nextId}
                        heading={cardHeading}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
