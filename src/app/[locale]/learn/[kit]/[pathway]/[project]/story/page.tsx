import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { StoryCards } from "@/components/story/StoryCards";
import { getFlow, getNeighbours, pathwayHref, projectHref } from "@/lib/content/lessonFlow";
import { getProject, getStory, listAllProjectRefs, listImages } from "@/lib/content/loadContent";
import { imageBaseUrl } from "@/lib/content/urls";

// Build one story page per mission that has a story.json.
export function generateStaticParams() {
  return listAllProjectRefs()
    .filter((ref) => getProject(ref.kitId, ref.pathwayId, ref.projectId)?.project.hasStory)
    .map(({ kitId, pathwayId, projectId }) => ({ kit: kitId, pathway: pathwayId, project: projectId }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/story">): Promise<Metadata> {
  const { kit, pathway, project } = await params;
  const loaded = getProject(kit, pathway, project);
  const story = loaded && getStory(loaded.ref, await currentLocale());
  if (!story) return {};
  const t = await getTranslations("Story");
  return { title: t("storyOf", { name: story.character.name }) };
}

// The start of a mission: meet a friend with a need (docs/LEARNING-DESIGN.md
// section 5.1). Story cards, one tap question, then the mission in one line
// and a button to the next page: "Let's plan!" for the Think cards of a
// Design mission, or "Let's build!" for the mission intro. This part runs on
// the server and reads story.json; StoryCards runs in the browser to save
// the learner's answer.
export default async function StoryPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/story">) {
  const { kit: kitId, pathway: pathwayId, project: projectId } = await params;
  const loaded = getProject(kitId, pathwayId, projectId);
  const story = loaded?.project.hasStory ? getStory(loaded.ref, await currentLocale()) : null;
  if (!loaded || !story) notFound();
  const { next } = getNeighbours(getFlow(kitId, pathwayId, loaded.project), "story");

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-reading px-4 py-8 sm:px-6 sm:py-10">
        <StoryCards
          projectId={projectId}
          story={story}
          imageBase={imageBaseUrl(loaded.ref)}
          availableImages={listImages(loaded.ref)}
          nextHref={next?.href ?? projectHref(kitId, pathwayId, projectId)}
          planNext={next?.kind === "think"}
          missionsHref={pathwayHref(kitId, pathwayId)}
        />
      </div>
    </main>
  );
}
