"use client";

import { Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import type { TrailMission } from "./trailTypes";

type Props = {
  mission: TrailMission;
  status: "locked" | "comingSoon";
  /** The code of the mission before this one, e.g. "E1", for "Finish E1 to unlock it." */
  previousCode: string | null;
  /** The heading tag for the title, so headings stay in order on the page. */
  heading: "h3" | "h4";
};

// A slim card for a mission the learner can't open yet. It is not a link,
// so it has no hover effect and the Tab key skips it. Locked things use the
// "locked" colour with a lock icon (brand kit section 3.4), and never
// colour alone: the chip says "Locked" or "Coming soon" in words, and a
// locked mission also says what to do next (section 8).
export function LockedMissionCard({ mission, status, previousCode, heading: Heading }: Props) {
  const t = useTranslations("MissionMap");

  return (
    <div className={cardClasses({ className: "flex-1 p-4 sm:p-5" })}>
      {/* Coming-soon missions aren't written yet, so only their code is known. */}
      <Heading className="text-lg font-semibold tracking-normal text-ink-3">
        {mission.title ? t("cardTitle", { code: mission.code, title: mission.title }) : mission.code}
      </Heading>
      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
        <Chip tone="locked" icon={<Lock />}>
          {status === "comingSoon" ? t("comingSoon") : t("locked")}
        </Chip>
        {status === "locked" && previousCode && (
          <span className="text-sm text-muted">{t("unlockHint", { code: previousCode })}</span>
        )}
      </p>
    </div>
  );
}
