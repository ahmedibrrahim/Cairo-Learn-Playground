import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { ProjectProgressBadge } from "./ProjectProgressBadge";

type Props = {
  projectId: string;
  code: string;
  href: string;
  title: string;
  summary: string;
  minutes: number;
  stepIds: string[];
  /** Web address of the cover picture, or null to show a placeholder. */
  imageUrl: string | null;
};

// A clickable card for a project that is ready to learn.
export async function ProjectCard(props: Props) {
  const t = await getTranslations("Pathway");

  return (
    <Link
      href={props.href}
      className="group flex flex-col overflow-hidden rounded-3xl border-2 border-brand/30 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
    >
      <span className="block px-4 pt-4">
        {props.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={props.imageUrl} alt="" className="aspect-video w-full rounded-2xl object-cover" />
        ) : (
          <ImagePlaceholder alt={props.title} label={t("pictureComingSoon")} />
        )}
      </span>
      <span className="flex flex-1 flex-col gap-2 p-5 pt-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand/15 px-3 py-1 text-sm font-bold text-brand-dark">
            {props.code}
          </span>
          <span className="text-sm text-neutral-600">{t("minutes", { minutes: props.minutes })}</span>
          <ProjectProgressBadge projectId={props.projectId} stepIds={props.stepIds} />
        </span>
        <span className="font-display text-2xl font-bold text-neutral-900 group-hover:text-brand-dark">
          {props.title}
        </span>
        <span className="text-neutral-700">{props.summary}</span>
      </span>
    </Link>
  );
}
