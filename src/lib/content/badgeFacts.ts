import type { CategoryFacts, MissionFacts } from "@/lib/rewards/badges";
import { getKitPathways, getProject, listAllProjectRefs, listKits, listPathwayProjects } from "./loadContent";

/**
 * What the badge rules (src/lib/rewards/badges.ts) need to know about the
 * content: every written mission, and every category of every theme, with
 * whether all its missions are written yet. A server page reads this from
 * the content files and hands it to the components that show badges (the
 * Maker Journal and the quiz result), which run in the browser.
 */
export function getBadgeFacts(): { missions: MissionFacts[]; categories: CategoryFacts[] } {
  const missions = listAllProjectRefs().flatMap((ref) => {
    const project = getProject(ref.kitId, ref.pathwayId, ref.projectId)?.project;
    if (!project) return [];
    return [
      {
        projectId: project.id,
        pathwayId: ref.pathwayId,
        category: project.category,
        stepIds: project.steps,
        badgesOnComplete: project.badgesOnComplete,
      },
    ];
  });

  const categories = listKits().flatMap((kitId) =>
    getKitPathways(kitId).flatMap((pathway) => {
      const written = new Set(
        listPathwayProjects(kitId, pathway.id).filter((p) => p.exists).map((p) => p.projectId),
      );
      return pathway.categories.map((category) => ({
        pathwayId: pathway.id,
        category: category.id,
        badge: category.badge,
        projectIds: category.projects,
        allWritten: category.projects.every((id) => written.has(id)),
      }));
    }),
  );

  return { missions, categories };
}
