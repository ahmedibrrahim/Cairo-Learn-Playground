import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { MissionChecklist } from "@/components/checklist/MissionChecklist";
import { SelfReviewRubric } from "@/components/checklist/SelfReviewRubric";
import { StepNav } from "@/components/lesson/StepNav";
import { cardClasses } from "@/components/ui/cardClasses";
import { PhotoPicker } from "@/components/ui/PhotoPicker";
import { getFlow, getNeighbours, linkLabel } from "@/lib/content/lessonFlow";
import { getChecklist, getLessonPage, getProject, listAllProjectRefs } from "@/lib/content/loadContent";

// Build one checklist page per mission that has a checklist.json.
export function generateStaticParams() {
  return listAllProjectRefs()
    .filter((ref) => getProject(ref.kitId, ref.pathwayId, ref.projectId)?.project.hasChecklist)
    .map(({ kitId, pathwayId, projectId }) => ({ kit: kitId, pathway: pathwayId, project: projectId }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/checklist">): Promise<Metadata> {
  const { kit, pathway, project } = await params;
  const t = await getTranslations("Checklist");
  const isInvent = getProject(kit, pathway, project)?.project.category === "invent";
  return { title: isInvent ? t("titleInvent") : t("title") };
}

// Checking the finished robot against what the mission asks for, after the
// Upgrade and before the reflection (docs/LEARNING-DESIGN.md section 5.5).
// Invent missions add a self-review rubric under the items.
// This part runs on the server and reads checklist.json; MissionChecklist
// and SelfReviewRubric run in the browser to save the learner's taps.
export default async function ChecklistPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/checklist">) {
  const { kit, pathway, project } = await params;
  const loaded = getProject(kit, pathway, project);
  const locale = await currentLocale();
  const checklist = loaded?.project.hasChecklist ? getChecklist(loaded.ref, locale) : null;
  if (!loaded || !checklist) notFound();

  const t = await getTranslations("Checklist");
  const tStep = await getTranslations("Step");
  const tPhoto = await getTranslations("Photo");
  const intro = getLessonPage(loaded.ref, locale, "intro");
  const { previous, next } = getNeighbours(getFlow(kit, pathway, loaded.project), "checklist");
  const { category } = loaded.project;

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-reading px-4 py-10 sm:px-6">
        {/* The mission's name, then the page title and a muted intro line. */}
        <p className="font-semibold text-brand-700">{intro.title}</p>
        <h1 className="mt-1 text-h1-mobile font-bold sm:text-h1">
          {category === "invent" ? t("titleInvent") : t("title")}
        </h1>
        <p className="mt-2 mb-8 text-lg text-muted">{t("intro")}</p>

        <MissionChecklist projectId={loaded.project.id} items={checklist.items} category={category} />

        {checklist.rubric && <SelfReviewRubric projectId={loaded.project.id} rubric={checklist.rubric} />}

        {/* One photo of the finished robot. It is optional and earns no XP. */}
        {checklist.photo && (
          <section className={cardClasses({ className: "mt-6 p-5" })}>
            <h2 className="mb-4 text-xl font-semibold tracking-normal">{checklist.photo.prompt}</h2>
            <PhotoPicker projectId={loaded.project.id} slot="checklist" alt={tPhoto("robotAlt")} />
          </section>
        )}

        <StepNav
          previous={previous && { href: previous.href, label: tStep(linkLabel(previous, "back", category)) }}
          next={next && { href: next.href, label: tStep(linkLabel(next, "next", category)) }}
        />
      </div>
    </main>
  );
}
