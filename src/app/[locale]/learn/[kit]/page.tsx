import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { KitProgress } from "@/components/kits/KitProgress";
import { MissionTrail } from "@/components/missions/MissionTrail";
import type { TrailMission, TrailZone } from "@/components/missions/trailTypes";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { projectCode, projectHref } from "@/lib/content/lessonFlow";
import {
  getKit,
  getKitPathways,
  getLessonPage,
  getProject,
  listImages,
  listKits,
} from "@/lib/content/loadContent";
import { imageBaseUrl } from "@/lib/content/urls";

// Build one missions page per kit, e.g. /en/learn/cairo-robot-v1.
export function generateStaticParams() {
  return listKits().map((kit) => ({ kit }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[kit]">): Promise<Metadata> {
  const { kit: kitId } = await params;
  const kit = getKit(kitId);
  return kit ? { title: kit.name[await currentLocale()] } : {};
}

// Everything the trail needs to show one mission, read from its content files.
function toTrailMission(kitId: string, projectId: string, locale: Locale): TrailMission {
  const base = { projectId, code: projectCode(projectId), href: projectHref(kitId, projectId) };
  const loaded = getProject(kitId, projectId);
  if (!loaded) {
    // Not written yet: learners see it as "Coming soon".
    return { ...base, exists: false, title: null, summary: "", minutes: 0, imageUrl: null, stepIds: [] };
  }
  const intro = getLessonPage(loaded.ref, locale, "intro");
  const hasImage = intro.image && listImages(loaded.ref).includes(intro.image);
  return {
    ...base,
    exists: true,
    title: intro.title,
    summary: intro.summary ?? "",
    minutes: loaded.project.minutes,
    imageUrl: hasImage ? `${imageBaseUrl(loaded.ref)}/${intro.image}` : null,
    stepIds: loaded.project.steps,
  };
}

// A kit's missions page: the Ink band with the kit's name and progress, then
// the mission trail. This part runs on the server and reads the content
// files; the trail itself runs in the browser to read the learner's progress.
export default async function KitMissionsPage({
  params,
}: PageProps<"/[locale]/learn/[kit]">) {
  const { kit: kitId } = await params;
  const kit = getKit(kitId);
  if (!kit) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("MissionMap");
  const pathways = getKitPathways(kitId);
  const showPathwayTitles = pathways.length > 1;

  const zones: TrailZone[] = pathways.flatMap((pathway) =>
    pathway.categories.map((category, index) => ({
      key: `${pathway.id}-${category.id}`,
      pathwayTitle: showPathwayTitles && index === 0 ? pathway.title[locale] : null,
      title: category.title[locale],
      missions: category.projects.map((projectId) => toTrailMission(kitId, projectId, locale)),
    })),
  );
  const missions = zones.flatMap((zone) => zone.missions);

  return (
    <main className="flex flex-1 flex-col">
      {/* The Ink brand band (section 6.1), carrying on from the header. */}
      <section className="brand-band brand-band-under-header">
        <div className="mx-auto max-w-page px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8">
          {/* Back to "Choose your robot". On the dark band, buttons use the
              white outline style (section 7.1). The arrow is mirrored in
              Arabic, where "back" points right. */}
          <Link href="/learn" className={buttonClasses({ variant: "onDark" })}>
            <ArrowLeft className="size-5 rtl:-scale-x-100" />
            {t("backToRobots")}
          </Link>

          <p className="mt-8 font-semibold text-brand-100">{kit.name[locale]}</p>
          <h1 className="mt-1 text-h1-mobile font-bold text-white sm:text-h1">{t("title")}</h1>
          <p className="mt-3 max-w-[60ch] text-lg text-white/80">
            {pathways.length === 1 ? pathways[0].summary[locale] : kit.tagline[locale]}
          </p>
          <div className="mt-6 max-w-md">
            <KitProgress
              missions={missions
                .filter((m) => m.exists)
                .map(({ projectId, stepIds }) => ({ projectId, stepIds }))}
              total={missions.length}
              onDark
              alwaysShow
            />
          </div>
        </div>
      </section>

      {/* The trail lines up with the band's text and stays at a readable width. */}
      <div className="mx-auto w-full max-w-page px-4 py-10 sm:px-6">
        <div className="max-w-3xl">
          <MissionTrail zones={zones} showPathwayTitles={showPathwayTitles} />
        </div>
      </div>
    </main>
  );
}
