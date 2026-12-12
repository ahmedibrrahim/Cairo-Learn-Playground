import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { Quiz } from "@/components/lesson/Quiz";
import { StepNav } from "@/components/lesson/StepNav";
import { getBadgeFacts } from "@/lib/content/badgeFacts";
import { getFlow, getNeighbours, linkLabel, pathwayHref } from "@/lib/content/lessonFlow";
import {
  getLessonPage,
  getPathway,
  getProject,
  getQuiz,
  listPathwayProjectSteps,
  listProjectParams,
} from "@/lib/content/loadContent";

// Build this page for every written project.
export function generateStaticParams() {
  return listProjectParams();
}


/**
 * Share of correct answers needed to pass a quiz: two thirds, rounded up.
 * So one wrong answer is fine: 2 of 3 (Design) or 3 of 4 (Explore).
 */
const PASS_RATIO = 2 / 3;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Quiz");
  return { title: t("title") };
}

// The "Reflect" quiz at the end of a project.
export default async function QuizPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/quiz">) {
  const { kit, pathway, project } = await params;
  const loaded = getProject(kit, pathway, project);
  if (!loaded) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("Quiz");
  const tStep = await getTranslations("Step");
  const { questions } = getQuiz(loaded.ref, locale);
  const badgeFacts = getBadgeFacts();
  const intro = getLessonPage(loaded.ref, locale, "intro");
  const { previous } = getNeighbours(getFlow(kit, pathway, loaded.project), "quiz");
  // getProject found the mission in this pathway, so the pathway exists.
  const theme = {
    title: getPathway(kit, pathway)?.title[locale] ?? "",
    missions: listPathwayProjectSteps(kit, pathway),
  };

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-reading px-4 py-10 sm:px-6">
        {/* The project's name, then the page title and a muted intro line. */}
        <p className="font-semibold text-brand-700">{intro.title}</p>
        <h1 className="mt-1 text-h1-mobile font-bold sm:text-h1">{t("title")}</h1>
        <p className="mt-2 mb-8 text-lg text-muted">{t("intro")}</p>

        <Quiz
          projectId={loaded.project.id}
          questions={questions}
          passMark={Math.ceil(questions.length * PASS_RATIO)}
          finishHref={pathwayHref(kit, pathway)}
          badgeMissions={badgeFacts.missions}
          badgeCategories={badgeFacts.categories}
          theme={theme}
        />

        <StepNav
          previous={previous && { href: previous.href, label: tStep(linkLabel(previous, "back", loaded.project.category)) }}
          next={null}
        />
      </div>
    </main>
  );
}
