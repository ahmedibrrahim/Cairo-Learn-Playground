import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { Link } from "@/i18n/navigation";
import { ContinueButton } from "@/components/lesson/ContinueButton";
import { Markdown } from "@/components/lesson/Markdown";
import { getFlow, projectCode } from "@/lib/content/lessonFlow";
import {
  getKit,
  getLessonPage,
  getProject,
  listImages,
  listProjectParams,
} from "@/lib/content/loadContent";
import { imageBaseUrl } from "@/lib/content/urls";

// Build one intro page per written project, e.g. /en/learn/intro/e1-hello-robot.
export function generateStaticParams() {
  return listProjectParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[pathway]/[project]">): Promise<Metadata> {
  const { pathway, project } = await params;
  const loaded = getProject(pathway, project);
  if (!loaded) return {};
  return { title: getLessonPage(loaded.ref, await currentLocale(), "intro").title };
}

// The project's start page: what you'll make, learn and need.
export default async function ProjectIntroPage({
  params,
}: PageProps<"/[locale]/learn/[pathway]/[project]">) {
  const { pathway: pathwayId, project: projectId } = await params;
  const loaded = getProject(pathwayId, projectId);
  if (!loaded) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("Project");
  const tLesson = await getTranslations("Lesson");
  const { ref, project } = loaded;
  const intro = getLessonPage(ref, locale, "intro");
  const kit = getKit(ref.kitId);
  const flow = getFlow(pathwayId, project);

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-3xl px-6 py-10">
        {/* The arrow is mirrored in Arabic, where "back" points right. */}
        <Link
          href={`/learn/${pathwayId}`}
          className="inline-flex items-center gap-2 font-bold text-brand-dark underline"
        >
          <ArrowLeft className="size-5 rtl:-scale-x-100" />
          {t("backToPathway")}
        </Link>

        <p className="mt-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand/15 px-3 py-1 text-sm font-bold text-brand-dark">
            {projectCode(project.id)}
          </span>
          <span className="text-neutral-600">
            {t("meta", { minutes: project.minutes, steps: project.steps.length })}
          </span>
        </p>
        <h1 className="mt-2 text-4xl font-bold text-neutral-900">{intro.title}</h1>

        <div className="mt-4 text-lg text-neutral-900">
          <Markdown
            source={intro.body}
            imageBase={imageBaseUrl(ref)}
            availableImages={listImages(ref)}
            labels={{ imagePlaceholder: tLesson("imagePlaceholder"), tip: tLesson("tip") }}
          />
        </div>

        {/* Modules and ports, with names from kit.json. */}
        <section className="mt-8 rounded-2xl bg-brand/10 p-5">
          <h2 className="text-xl font-bold text-brand-dark">{t("modulesTitle")}</h2>
          <ul className="mt-2 space-y-1 text-lg">
            {project.modules.map(({ module, port }) => {
              const name = kit.modules.find((m) => m.id === module)?.name[locale] ?? module;
              return <li key={module}>{t("moduleOnPort", { name, port })}</li>;
            })}
          </ul>
        </section>

        <div className="mt-10">
          <ContinueButton
            projectId={project.id}
            steps={flow.filter((page) => page.kind === "step")}
            quizHref={flow[flow.length - 1].href}
          />
        </div>
      </div>
    </main>
  );
}
