import { ArrowLeft, BookOpen, Brain, Plug } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { Link } from "@/i18n/navigation";
import { ContinueButton } from "@/components/lesson/ContinueButton";
import { Markdown } from "@/components/lesson/Markdown";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { getFlow, pathwayHref, projectCode } from "@/lib/content/lessonFlow";
import {
  getLessonPage,
  getProject,
  getStory,
  listImages,
  listProjectParams,
} from "@/lib/content/loadContent";
import { imageBaseUrl } from "@/lib/content/urls";

// Build one intro page per written project, e.g. /en/learn/cairo-robot-v1/intro/e1-hello-robot.
export function generateStaticParams() {
  return listProjectParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]">): Promise<Metadata> {
  const { kit, pathway, project } = await params;
  const loaded = getProject(kit, pathway, project);
  if (!loaded) return {};
  return { title: getLessonPage(loaded.ref, await currentLocale(), "intro").title };
}

// The project's start page: what you'll make, learn and need.
export default async function ProjectIntroPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]">) {
  const { kit: kitId, pathway: pathwayId, project: projectId } = await params;
  const loaded = getProject(kitId, pathwayId, projectId);
  if (!loaded) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("Project");
  const tLesson = await getTranslations("Lesson");
  const { ref, project, kit } = loaded;
  const intro = getLessonPage(ref, locale, "intro");
  const flow = getFlow(kitId, pathwayId, project);
  const story = project.hasStory ? getStory(ref, locale) : null;
  const tStory = await getTranslations("Story");
  const thinkPage = flow.find((page) => page.kind === "think");
  const tThink = await getTranslations("Think");

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-reading px-4 py-10 sm:px-6">
        {/* "Back" is a secondary button (brand kit section 7.1), 44 px tall so
            it is easy to tap. The arrow is mirrored in Arabic, where "back"
            points right. */}
        <div className="flex flex-wrap items-center gap-3">
          <Link href={pathwayHref(kitId, pathwayId)} className={buttonClasses({ variant: "secondary" })}>
            <ArrowLeft className="size-5 rtl:-scale-x-100" />
            {t("backToMissions")}
          </Link>
          {/* Back to the friend's story, for learners who skipped it or
              want to read it again. */}
          {story && flow[0].kind === "story" && (
            <Link href={flow[0].href} className={buttonClasses({ variant: "ghost" })}>
              <BookOpen className="size-5" />
              {tStory("storyLink", { name: story.character.name })}
            </Link>
          )}
          {/* Back to the Think cards (Design missions), to read or change them. */}
          {thinkPage && (
            <Link href={thinkPage.href} className={buttonClasses({ variant: "ghost" })}>
              <Brain className="size-5" />
              {tThink("title")}
            </Link>
          )}
        </div>

        {/* The project code, then the time and number of steps in muted text. */}
        <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-muted">
          <Chip>{projectCode(project.id)}</Chip>
          <span>{t("meta", { minutes: project.minutes, steps: project.steps.length })}</span>
        </p>
        <h1 className="mt-2 text-h1-mobile font-bold sm:text-h1">{intro.title}</h1>

        <div className="mt-4 text-lg">
          <Markdown
            source={intro.body}
            imageBase={imageBaseUrl(ref)}
            availableImages={listImages(ref)}
            labels={{ imagePlaceholder: tLesson("imagePlaceholder"), tip: tLesson("tip") }}
          />
        </div>

        {/* Modules and ports, with names from kit.json, on a white card. */}
        <section className={cardClasses({ className: "mt-8 p-5" })}>
          {/* A card title: 20 px, semibold (the kit's H3 look), no negative
              letter-spacing because it is smaller than 24 px. */}
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-normal">
            <Plug className="size-5 shrink-0 text-ink-3" />
            {t("modulesTitle")}
          </h2>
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
            checklistHref={flow.find((page) => page.kind === "checklist")?.href}
            reflectHref={flow.find((page) => page.kind === "reflect")?.href}
          />
        </div>
      </div>
    </main>
  );
}
