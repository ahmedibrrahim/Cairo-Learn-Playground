import { Clock } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { ProjectProgress } from "./ProjectProgress";

type Props = {
  projectId: string;
  code: string;
  href: string;
  title: string;
  summary: string;
  minutes: number;
  stepIds: string[];
  /** Web address of the cover picture, or null when there isn't one yet. */
  imageUrl: string | null;
};

// A clickable card for a project that is ready to learn. It follows the
// brand kit's lesson card (section 7.2): a picture area at the top, the
// title, one line about the project, then a row with the time and progress.
export async function ProjectCard(props: Props) {
  const t = await getTranslations("Pathway");

  return (
    <Link
      href={props.href}
      className={cardClasses({ clickable: true, radius: "xl", className: "group flex h-full flex-col overflow-hidden" })}
    >
      {/* The picture fills the top of the card, edge to edge. alt="" because
          the title below already says what the card is about. */}
      {props.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={props.imageUrl} alt="" className="aspect-video w-full bg-brand-50 object-cover" />
      ) : (
        // No cover picture yet: show the logo on light teal, like the brand preview.
        <div className="grid aspect-video place-items-center bg-brand-50">
          <Image src="/brand/mss-logo-150.png" alt="" width={72} height={72} className="size-18" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold transition-colors group-hover:text-brand-700">
          {t("cardTitle", { code: props.code, title: props.title })}
        </h3>
        <p className="mt-1 text-muted">{props.summary}</p>

        {/* mt-auto pushes this row to the bottom, so the rows of cards
            standing side by side line up. */}
        <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-3 pt-4">
          <Chip icon={<Clock />}>{t("minutes", { minutes: props.minutes })}</Chip>
          <ProjectProgress projectId={props.projectId} stepIds={props.stepIds} />
        </div>
      </div>
    </Link>
  );
}
