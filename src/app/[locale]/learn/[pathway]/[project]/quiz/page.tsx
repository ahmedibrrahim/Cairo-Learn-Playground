import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { Quiz } from "@/components/lesson/Quiz";
import { StepNav } from "@/components/lesson/StepNav";
import { getFlow, getNeighbours } from "@/lib/content/lessonFlow";
import { getLessonPage, getProject, getQuiz, listProjectParams } from "@/lib/content/loadContent";

// Build this page for every written project.
export function generateStaticParams() {
  return listProjectParams();
}


/** Share of correct answers needed to pass a quiz (3 of 4 = 75%). */
const PASS_RATIO = 0.75;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Quiz");
  return { title: t("title") };
}

// The "Reflect" quiz at the end of a project.
export default async function QuizPage({
  params,
}: PageProps<"/[locale]/learn/[pathway]/[project]/quiz">) {
  const { pathway, project } = await params;
  const loaded = getProject(pathway, project);
  if (!loaded) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("Quiz");
  const tStep = await getTranslations("Step");
  const { questions } = getQuiz(loaded.ref, locale);
  const intro = getLessonPage(loaded.ref, locale, "intro");
  const { previous } = getNeighbours(getFlow(pathway, loaded.project), "quiz");

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-2xl px-6 py-10">
        <p className="font-bold text-brand-dark">{intro.title}</p>
        <h1 className="mt-1 text-4xl font-extrabold text-neutral-900">{t("title")}</h1>
        <p className="mt-2 mb-8 text-lg text-neutral-700">{t("intro")}</p>

        <Quiz
          projectId={loaded.project.id}
          questions={questions}
          passMark={Math.ceil(questions.length * PASS_RATIO)}
          finishHref={`/learn/${pathway}`}
        />

        <StepNav
          previous={previous ? { href: previous.href, label: tStep("back") } : null}
          next={null}
        />
      </div>
    </main>
  );
}
