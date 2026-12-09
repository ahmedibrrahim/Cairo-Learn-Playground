import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { MissionTrail } from "@/components/missions/MissionTrail";
import type { TrailMission, TrailZone } from "@/components/missions/trailTypes";
import { SetupReminder } from "@/components/setup/SetupReminder";
import { MissionsProgress } from "@/components/trail/MissionsProgress";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { getFriend } from "@/lib/content/friend";
import { kitHref, missionStartHref, projectCode, projectHref, setupHref } from "@/lib/content/lessonFlow";
import {
  getKit,
  getLessonPage,
  getPathway,
  getProject,
  getSetup,
  listImages,
  listPathwayParams,
  listPathwayProjectSteps,
} from "@/lib/content/loadContent";
import { imageBaseUrl } from "@/lib/content/urls";

// Build one missions page per theme (pathway), e.g. /en/learn/cairo-robot-v1/intro.
export function generateStaticParams() {
  return listPathwayParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]">): Promise<Metadata> {
  const { kit: kitId, pathway: pathwayId } = await params;
  const pathway = getPathway(kitId, pathwayId);
  return pathway ? { title: pathway.title[await currentLocale()] } : {};
}

// Everything the trail needs to show one mission, read from its content files.
function toTrailMission(
  kitId: string,
  pathwayId: string,
  projectId: string,
  locale: Locale,
): TrailMission {
  const base = {
    projectId,
    code: projectCode(projectId),
    href: projectHref(kitId, pathwayId, projectId),
  };
  const loaded = getProject(kitId, pathwayId, projectId);
  if (!loaded) {
    // Not written yet: learners see it as "Coming soon".
    return { ...base, exists: false, title: null, summary: "", minutes: 0, friend: null, imageUrl: null, stepIds: [] };
  }
  const intro = getLessonPage(loaded.ref, locale, "intro");
  const hasImage = intro.image && listImages(loaded.ref).includes(intro.image);
  return {
    ...base,
    // Written missions open on their story, if they have one.
    href: missionStartHref(kitId, pathwayId, loaded.project),
    exists: true,
    title: intro.title,
    summary: intro.summary ?? "",
    minutes: loaded.project.minutes,
    friend: getFriend(loaded.ref, loaded.project, locale),
    imageUrl: hasImage ? `${imageBaseUrl(loaded.ref)}/${intro.image}` : null,
    stepIds: loaded.project.steps,
  };
}

// A theme's missions page: the Ink band with the theme's title and
// progress, then the mission trail. This part runs on the server and reads
// the content files; the trail itself runs in the browser to read the
// learner's progress.
export default async function ThemeMissionsPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]">) {
  const { kit: kitId, pathway: pathwayId } = await params;
  const kit = getKit(kitId);
  const pathway = getPathway(kitId, pathwayId);
  if (!kit || !pathway) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("ThemeMap");

  // The theme's place in the kit ("Theme 1"), and the theme before it,
  // which must be finished before this one opens.
  const index = kit.pathways.indexOf(pathwayId);
  const previousId = index > 0 ? kit.pathways[index - 1] : null;
  const previousTheme = previousId
    ? { number: index, missions: listPathwayProjectSteps(kitId, previousId) }
    : null;

  const zones: TrailZone[] = pathway.categories.map((category) => ({
    key: category.id,
    title: category.title[locale],
    missions: category.projects.map((projectId) =>
      toTrailMission(kitId, pathwayId, projectId, locale),
    ),
  }));
  const missions = zones.flatMap((zone) => zone.missions);

  // "Before you start", if the kit has it, and the kit's very first mission.
  const setup = getSetup(kitId);
  const firstMission = listPathwayProjectSteps(kitId, kit.pathways[0]).find((m) => m.exists) ?? null;

  return (
    <main className="flex flex-1 flex-col">
      {/* The Ink brand band (section 6.1), carrying on from the header. */}
      <section className="brand-band brand-band-under-header">
        <div className="mx-auto max-w-page px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8">
          {/* Back to "Choose a theme". On the dark band, buttons use the
              white outline style (section 7.1). The arrow is mirrored in
              Arabic, where "back" points right. */}
          <Link href={kitHref(kitId)} className={buttonClasses({ variant: "onDark" })}>
            <ArrowLeft className="size-5 rtl:-scale-x-100" />
            {t("backToThemes")}
          </Link>

          <p className="mt-8 font-semibold text-brand-100">
            {kit.name[locale]} · {t("themeNumber", { number: index + 1 })}
          </p>
          <h1 className="mt-1 text-h1-mobile font-bold text-white sm:text-h1">
            {pathway.title[locale]}
          </h1>
          <p className="mt-3 max-w-[60ch] text-lg text-white/80">{pathway.summary[locale]}</p>
          <div className="mt-6 max-w-md">
            <MissionsProgress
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
          {setup && (
            <SetupReminder
              kitId={kitId}
              href={setupHref(kitId)}
              partIds={setup.parts}
              firstMission={firstMission}
            />
          )}
          <MissionTrail zones={zones} previousTheme={previousTheme} />
        </div>
      </div>
    </main>
  );
}
