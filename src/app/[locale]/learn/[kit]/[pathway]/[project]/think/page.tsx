import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { StepNav } from "@/components/lesson/StepNav";
import { ThinkCards } from "@/components/think/ThinkCards";
import { getBadgeFacts } from "@/lib/content/badgeFacts";
import { getFlow, getNeighbours, projectHref } from "@/lib/content/lessonFlow";
import { getLessonPage, getProject, getStory, getThink, listAllProjectRefs } from "@/lib/content/loadContent";

// Build one Think cards page per mission that has a think.json.
export function generateStaticParams() {
  return listAllProjectRefs()
    .filter((ref) => getProject(ref.kitId, ref.pathwayId, ref.projectId)?.project.hasThink)
    .map(({ kitId, pathwayId, projectId }) => ({ kit: kitId, pathway: pathwayId, project: projectId }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Think");
  return { title: t("title") };
}

// Thinking before building (docs/LEARNING-DESIGN.md section 5.3): who is it
// for, what do they need, what is my idea, and how will I know it works?
// It comes between the story and the mission intro. This part runs on the
// server and reads think.json; ThinkCards runs in the browser to save the
// answers.
export default async function ThinkPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/think">) {
  const { kit, pathway, project } = await params;
  const loaded = getProject(kit, pathway, project);
  const locale = await currentLocale();
  const think = loaded?.project.hasThink ? getThink(loaded.ref, locale) : null;
  if (!loaded || !think) notFound();

  const t = await getTranslations("Think");
  const tStory = await getTranslations("Story");
  const intro = getLessonPage(loaded.ref, locale, "intro");
  const story = loaded.project.hasStory ? getStory(loaded.ref, locale) : null;
  const flow = getFlow(kit, pathway, loaded.project);
  const { previous, next } = getNeighbours(flow, "think");
  const badgeFacts = getBadgeFacts();
  // In Invent, the learner first talks to their own person, with the
  // questions from the story (e.g. Engineer Hoda's three questions).
  const introLine =
    loaded.project.category === "invent" && story
      ? t("introInvent", { name: story.character.name })
      : t("intro");

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-reading px-4 py-10 sm:px-6">
        {/* The mission's name, then the page title and a muted intro line. */}
        <p className="font-semibold text-brand-700">{intro.title}</p>
        <h1 className="mt-1 text-h1-mobile font-bold sm:text-h1">{t("title")}</h1>
        <p className="mt-2 mb-8 text-lg text-muted">{introLine}</p>

        <ThinkCards
          projectId={loaded.project.id}
          think={think}
          nextHref={next?.href ?? projectHref(kit, pathway, project)}
          steps={flow.filter((page) => page.kind === "step")}
          badgeMissions={badgeFacts.missions}
          badgeCategories={badgeFacts.categories}
        />

        <StepNav
          // Names the story, so it isn't confused with the card's own Back
          // button above.
          previous={
            previous && story
              ? { href: previous.href, label: tStory("storyOf", { name: story.character.name }) }
              : null
          }
          next={null}
        />
      </div>
    </main>
  );
}
