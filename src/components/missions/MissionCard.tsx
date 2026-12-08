"use client";

import { Clock, Flag } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ProjectProgress } from "@/components/lesson/ProjectProgress";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import type { TrailMission } from "./trailTypes";

type Props = {
  mission: TrailMission;
  /** true for the learner's next mission: it gets a "Your next mission" chip. */
  isNext: boolean;
  /** The heading tag for the title, so headings stay in order on the page. */
  heading: "h3" | "h4";
};

// A mission the learner can open (ready, in progress or done). It follows
// the brand kit's lesson card (section 7.2): a picture area, the title, one
// line about the mission, then a row with the time and progress. On phones
// the picture is on top; on wider screens it sits at the start side.
export function MissionCard({ mission, isNext, heading: Heading }: Props) {
  const t = useTranslations("MissionMap");

  return (
    <Link
      href={mission.href}
      className={cardClasses({
        clickable: true,
        radius: "xl",
        className: "group flex flex-1 flex-col overflow-hidden sm:flex-row",
      })}
    >
      {/* alt="" because the title below already says what the card is about. */}
      {mission.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={mission.imageUrl}
          alt=""
          className="aspect-video w-full bg-brand-50 object-cover sm:aspect-auto sm:w-56 sm:shrink-0"
        />
      ) : (
        // No cover picture yet: the logo on light teal, like the brand preview.
        <div className="grid aspect-video place-items-center bg-brand-50 sm:aspect-auto sm:w-56 sm:shrink-0">
          <Image src="/brand/mss-logo-150.png" alt="" width={72} height={72} className="size-18" />
        </div>
      )}

      {/* items-start keeps the chips as wide as their text. */}
      <div className="flex flex-1 flex-col items-start p-5">
        {isNext && <Chip icon={<Flag />}>{t("next")}</Chip>}
        <Heading
          className={`${isNext ? "mt-2" : ""} text-xl font-semibold tracking-normal transition-colors group-hover:text-brand-700`}
        >
          {t("cardTitle", { code: mission.code, title: mission.title ?? "" })}
        </Heading>
        <p className="mt-1 text-muted">{mission.summary}</p>

        {/* mt-auto pushes this row to the bottom of the card. */}
        <div className="mt-auto flex w-full flex-wrap items-center gap-x-2 gap-y-3 pt-4">
          <Chip icon={<Clock />}>{t("minutes", { minutes: mission.minutes })}</Chip>
          <ProjectProgress projectId={mission.projectId} stepIds={mission.stepIds} />
        </div>
      </div>
    </Link>
  );
}
