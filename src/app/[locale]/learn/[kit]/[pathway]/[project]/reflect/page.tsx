import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { StepNav } from "@/components/lesson/StepNav";
import { ReflectionCards } from "@/components/reflect/ReflectionCards";
import { getFlow, getNeighbours } from "@/lib/content/lessonFlow";
import { getLessonPage, getProject, getReflection, listAllProjectRefs } from "@/lib/content/loadContent";

// Build one reflection page per mission that has a reflect.json.
export function generateStaticParams() {
  return listAllProjectRefs()
    .filter((ref) => getProject(ref.kitId, ref.pathwayId, ref.projectId)?.project.hasReflect)
    .map(({ kitId, pathwayId, projectId }) => ({ kit: kitId, pathway: pathwayId, project: projectId }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Reflect");
  return { title: t("title") };
}

// Looking back after building, before the quiz (docs/LEARNING-DESIGN.md
// section 5.4): how it felt, whether the robot helped the friend, and one
// optional idea. This part runs on the server and reads reflect.json;
// ReflectionCards runs in the browser to save the answers.
export default async function ReflectPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/reflect">) {
  const { kit, pathway, project } = await params;
  const loaded = getProject(kit, pathway, project);
  const locale = await currentLocale();
  const reflection = loaded?.project.hasReflect ? getReflection(loaded.ref, locale) : null;
  if (!loaded || !reflection) notFound();

  const t = await getTranslations("Reflect");
  const tStep = await getTranslations("Step");
  const intro = getLessonPage(loaded.ref, locale, "intro");
  const flow = getFlow(kit, pathway, loaded.project);
  const { previous } = getNeighbours(flow, "reflect");
  // The quiz is always the last page of a mission.
  const quizHref = flow[flow.length - 1].href;

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-reading px-4 py-10 sm:px-6">
        {/* The mission's name, then the page title and a muted intro line. */}
        <p className="font-semibold text-brand-700">{intro.title}</p>
        <h1 className="mt-1 text-h1-mobile font-bold sm:text-h1">{t("title")}</h1>
        <p className="mt-2 mb-8 text-lg text-muted">{t("intro")}</p>

        <ReflectionCards
          projectId={loaded.project.id}
          reflection={reflection}
          quizHref={quizHref}
        />

        <StepNav
          // Names the page it leads to, so it isn't confused with the
          // question's own Back button above.
          previous={
            previous
              ? { href: previous.href, label: previous.kind === "upgrade" ? tStep("toUpgrade") : tStep("back") }
              : null
          }
          next={null}
        />
      </div>
    </main>
  );
}
