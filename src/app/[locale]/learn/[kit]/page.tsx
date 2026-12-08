import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { Link } from "@/i18n/navigation";
import { ThemeChooser } from "@/components/themes/ThemeChooser";
import type { ThemeInfo } from "@/components/themes/themeTypes";
import { MissionsProgress } from "@/components/trail/MissionsProgress";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { pathwayHref } from "@/lib/content/lessonFlow";
import { getKit, getKitPathways, listKits, listPathwayProjectSteps } from "@/lib/content/loadContent";

/** How many grey "New theme · Coming soon" rows to show after the real themes. */
const COMING_SOON_THEMES = 2;

// Build one themes page per kit, e.g. /en/learn/cairo-robot-v1.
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

// "Choose a theme": a kit's themes (pathways in the content files), with
// the learner's current theme in a big spotlight card and the others in a
// list. Finishing every mission of a theme unlocks the next one. This part
// runs on the server and reads the content files; ThemeChooser runs in the
// browser to read the learner's progress.
export default async function KitThemesPage({ params }: PageProps<"/[locale]/learn/[kit]">) {
  const { kit: kitId } = await params;
  const kit = getKit(kitId);
  if (!kit) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("ThemeMap");

  const themes: ThemeInfo[] = getKitPathways(kitId).map((pathway, index) => ({
    pathwayId: pathway.id,
    number: index + 1,
    title: pathway.title[locale],
    summary: pathway.summary[locale],
    href: pathwayHref(kitId, pathway.id),
    missions: listPathwayProjectSteps(kitId, pathway.id),
  }));
  const allMissions = themes.flatMap((theme) => theme.missions);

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
          <p className="mt-3 max-w-[60ch] text-lg text-white/80">{kit.tagline[locale]}</p>
          <div className="mt-6 max-w-md">
            <MissionsProgress
              missions={allMissions.filter((m) => m.exists)}
              total={allMissions.length}
              onDark
              alwaysShow
            />
          </div>
        </div>
      </section>

      {/* Lines up with the band's text and stays at a comfortable width. */}
      <div className="mx-auto w-full max-w-page px-4 py-10 sm:px-6">
        <div className="max-w-4xl">
          <ThemeChooser themes={themes} comingSoonCount={COMING_SOON_THEMES} />
        </div>
      </div>
    </main>
  );
}
