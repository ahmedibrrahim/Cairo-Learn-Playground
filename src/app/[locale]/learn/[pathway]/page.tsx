import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { LockedProjectCard } from "@/components/lesson/LockedProjectCard";
import { ProjectCard } from "@/components/lesson/ProjectCard";
import { projectCode, projectHref } from "@/lib/content/lessonFlow";
import {
  getLessonPage,
  getPathway,
  getProject,
  listImages,
  listPathways,
} from "@/lib/content/loadContent";
import { imageBaseUrl } from "@/lib/content/urls";

// Build one page per pathway, e.g. /en/learn/intro.
export function generateStaticParams() {
  return listPathways().map(({ pathwayId }) => ({ pathway: pathwayId }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[pathway]">): Promise<Metadata> {
  const { pathway: pathwayId } = await params;
  const found = getPathway(pathwayId);
  return found ? { title: found.pathway.title[await currentLocale()] } : {};
}

// The pathway page: every project, grouped into Explore, Design and Invent.
export default async function PathwayPage({
  params,
}: PageProps<"/[locale]/learn/[pathway]">) {
  const { pathway: pathwayId } = await params;
  const found = getPathway(pathwayId);
  if (!found) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("Pathway");
  const { pathway } = found;

  return (
    <main className="flex-1 bg-brand/5">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <p className="font-bold text-brand-dark">{t("eyebrow", { ages: pathway.ages })}</p>
        <h1 className="mt-1 text-4xl font-extrabold text-neutral-900">{pathway.title[locale]}</h1>
        <p className="mt-3 max-w-2xl text-lg text-neutral-700">{pathway.summary[locale]}</p>

        {pathway.categories.map((category) => (
          <section key={category.id} className="mt-10" aria-labelledby={`cat-${category.id}`}>
            <h2 id={`cat-${category.id}`} className="text-2xl font-extrabold text-brand-dark">
              {category.title[locale]}
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.projects.map((projectId) => {
                const loaded = getProject(pathwayId, projectId);
                if (!loaded) {
                  return <LockedProjectCard key={projectId} code={projectCode(projectId)} />;
                }
                const intro = getLessonPage(loaded.ref, locale, "intro");
                const hasImage = intro.image && listImages(loaded.ref).includes(intro.image);
                return (
                  <ProjectCard
                    key={projectId}
                    projectId={projectId}
                    code={projectCode(projectId)}
                    href={projectHref(pathwayId, projectId)}
                    title={intro.title}
                    summary={intro.summary ?? ""}
                    minutes={loaded.project.minutes}
                    stepIds={loaded.project.steps}
                    imageUrl={hasImage ? `${imageBaseUrl(loaded.ref)}/${intro.image}` : null}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
