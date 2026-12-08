import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { LockedProjectCard } from "@/components/lesson/LockedProjectCard";
import { ProjectCard } from "@/components/lesson/ProjectCard";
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

// A kit's missions page: every project of the kit's pathways, grouped into
// Explore, Design and Invent.
export default async function KitMissionsPage({
  params,
}: PageProps<"/[locale]/learn/[kit]">) {
  const { kit: kitId } = await params;
  if (!getKit(kitId)) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("Pathway");

  return (
    // No background here: the page shows the Mist colour set on <body>.
    <main className="flex-1">
      <div className="mx-auto max-w-page px-4 py-10 sm:px-6">
        {/* Back to "Choose your robot": a secondary button (brand kit section
            7.1). The arrow is mirrored in Arabic, where "back" points right. */}
        <Link href="/learn" className={buttonClasses({ variant: "secondary" })}>
          <ArrowLeft className="size-5 rtl:-scale-x-100" />
          {t("backToRobots")}
        </Link>

        {getKitPathways(kitId).map((pathway) => (
          <div key={pathway.id} className="mt-8">
            <p className="font-semibold text-brand-700">{t("eyebrow", { ages: pathway.ages })}</p>
            <h1 className="mt-1 text-h1-mobile font-bold sm:text-h1">{pathway.title[locale]}</h1>
            <p className="mt-3 max-w-[68ch] text-lg text-muted">{pathway.summary[locale]}</p>

            {pathway.categories.map((category) => (
              <section key={category.id} className="mt-10" aria-labelledby={`cat-${category.id}`}>
                <h2 id={`cat-${category.id}`} className="text-2xl font-bold">
                  {category.title[locale]}
                </h2>
                {/* A list, so screen readers say how many projects there are. */}
                <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {category.projects.map((projectId) => {
                    const loaded = getProject(kitId, projectId);
                    if (!loaded) {
                      return (
                        <li key={projectId}>
                          <LockedProjectCard code={projectCode(projectId)} />
                        </li>
                      );
                    }
                    const intro = getLessonPage(loaded.ref, locale, "intro");
                    const hasImage = intro.image && listImages(loaded.ref).includes(intro.image);
                    return (
                      <li key={projectId}>
                        <ProjectCard
                          projectId={projectId}
                          code={projectCode(projectId)}
                          href={projectHref(kitId, projectId)}
                          title={intro.title}
                          summary={intro.summary ?? ""}
                          minutes={loaded.project.minutes}
                          stepIds={loaded.project.steps}
                          imageUrl={hasImage ? `${imageBaseUrl(loaded.ref)}/${intro.image}` : null}
                        />
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
