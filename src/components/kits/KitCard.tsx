import { ArrowRight, Bot, Map as MapIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { MissionsProgress } from "@/components/trail/MissionsProgress";

type Props = {
  href: string;
  name: string;
  tagline: string;
  /** How many themes the kit has. */
  themeCount: number;
  /** How many missions the kit has in all, "Coming soon" ones included. */
  missionCount: number;
  /** The kit's written missions, for the progress bar. */
  missions: { projectId: string; stepIds: string[] }[];
};

// One robot on the "Choose your robot" screen, like a character card in a
// game. It is a clickable lesson-style card (brand kit section 7.2): a
// picture area on Teal 50, the name, one line about the kit, then a row
// with the number of themes and the learner's progress over all missions.
export async function KitCard(props: Props) {
  const t = await getTranslations("KitSelect");

  return (
    <Link
      href={props.href}
      className={cardClasses({ clickable: true, radius: "xl", className: "group flex h-full flex-col overflow-hidden" })}
    >
      {/* The kit's "character" picture. Until the kit has a picture of its
          own, it is a white robot icon on a Teal 700 circle, in the brand's
          illustration style (section 6.2: white line art on a solid teal
          circle). The circle grows a little when the card is hovered. */}
      <div className="grid aspect-video place-items-center bg-brand-50">
        <span className="grid size-24 place-items-center rounded-full bg-brand-700 transition-transform group-hover:scale-105">
          <Bot className="size-12 text-white" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* A card title: 20 px, semibold (the kit's H3 look), no negative
            letter-spacing because it is smaller than 24 px. */}
        <h2 className="text-xl font-semibold tracking-normal transition-colors group-hover:text-brand-700">
          {props.name}
        </h2>
        <p className="mt-1 text-muted">{props.tagline}</p>

        {/* mt-auto pushes the rest to the bottom, so cards side by side line up. */}
        <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-3 pt-4">
          <Chip icon={<MapIcon />}>{t("themesCount", { count: props.themeCount })}</Chip>
          <MissionsProgress missions={props.missions} total={props.missionCount} />
        </div>

        {/* Looks like a Primary button, so it is clear what to do, but the
            whole card is the link. The arrow points the other way in Arabic. */}
        <span className={buttonClasses({ className: "mt-5 self-start" })}>
          {t("choose")}
          <ArrowRight className="size-5 rtl:-scale-x-100" />
        </span>
      </div>
    </Link>
  );
}
