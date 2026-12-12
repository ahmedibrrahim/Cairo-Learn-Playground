import type { CategoryId, ProjectConfig } from "./types";

// The order of pages in a project, used for the Next/Back buttons:
// story (if any) -> think (if any) -> intro -> step-1 ... step-N
//   -> upgrade (if any) -> checklist (if any) -> reflect (if any) -> quiz

export type FlowPage = {
  /** "story", "think", "intro", "step-1", "upgrade", "checklist", "reflect" or "quiz" */
  id: string;
  kind: "story" | "think" | "intro" | "step" | "upgrade" | "checklist" | "reflect" | "quiz";
  href: string;
};

// Web addresses (without the language prefix):
//   /learn                                          choose your robot (kit)
//   /learn/cairo-robot-v1                           the kit's themes (pathways)
//   /learn/cairo-robot-v1/before-you-start          getting ready (see setupHref)
//   /learn/cairo-robot-v1/intro                     one theme's missions
//   /learn/cairo-robot-v1/intro/e1-hello-robot      one mission (project)

/** The web address of a kit's themes page. */
export function kitHref(kitId: string) {
  return `/learn/${kitId}`;
}

/** The last part of the "Before you start" address. No theme may use it as its id. */
export const SETUP_PAGE = "before-you-start";

/** The web address of a kit's "Before you start" page. */
export function setupHref(kitId: string) {
  return `${kitHref(kitId)}/${SETUP_PAGE}`;
}

/** The web address of a pathway's (theme's) missions page. */
export function pathwayHref(kitId: string, pathwayId: string) {
  return `${kitHref(kitId)}/${pathwayId}`;
}

/** The web address of a project, without the language prefix. */
export function projectHref(kitId: string, pathwayId: string, projectId: string) {
  return `${pathwayHref(kitId, pathwayId)}/${projectId}`;
}

export function getFlow(kitId: string, pathwayId: string, project: ProjectConfig): FlowPage[] {
  const base = projectHref(kitId, pathwayId, project.id);
  return [
    ...(project.hasStory ? [{ id: "story", kind: "story" as const, href: `${base}/story` }] : []),
    ...(project.hasThink ? [{ id: "think", kind: "think" as const, href: `${base}/think` }] : []),
    { id: "intro", kind: "intro", href: base },
    ...project.steps.map((step) => ({
      id: step,
      kind: "step" as const,
      href: `${base}/${step}`,
    })),
    ...(project.hasUpgrade
      ? [{ id: "upgrade", kind: "upgrade" as const, href: `${base}/upgrade` }]
      : []),
    ...(project.hasChecklist
      ? [{ id: "checklist", kind: "checklist" as const, href: `${base}/checklist` }]
      : []),
    ...(project.hasReflect
      ? [{ id: "reflect", kind: "reflect" as const, href: `${base}/reflect` }]
      : []),
    { id: "quiz", kind: "quiz", href: `${base}/quiz` },
  ];
}

/**
 * Where a mission starts when a learner opens it from the trail: its story
 * (the friend and their need) if it has one, otherwise its intro.
 */
export function missionStartHref(kitId: string, pathwayId: string, project: ProjectConfig) {
  return getFlow(kitId, pathwayId, project)[0].href;
}

/** The pages just before and after `pageId`. */
export function getNeighbours(flow: FlowPage[], pageId: string) {
  const index = flow.findIndex((page) => page.id === pageId);
  return {
    previous: index > 0 ? flow[index - 1] : null,
    next: index >= 0 && index < flow.length - 1 ? flow[index + 1] : null,
  };
}

/**
 * The words for a Back or Next button, as a key under "Step" in
 * messages/*.json. They name the page the button leads to, so it isn't
 * confused with a card's own Back button. Other pages get "Back" or "Next".
 * The checklist is called "Design checklist" or "Invent checklist", like its
 * page, so `category` is the mission's.
 */
export function linkLabel(target: FlowPage, direction: "back" | "next", category: CategoryId) {
  switch (target.kind) {
    case "intro":
      return "toIntro";
    case "upgrade":
      return "toUpgrade";
    case "checklist":
      return category === "invent" ? "toChecklistInvent" : "toChecklist";
    case "reflect":
      return "toReflect";
    case "quiz":
      return "toQuiz";
    default:
      return direction;
  }
}

/** "e2-robot-on-the-move" -> "E2", shown on locked "Coming soon" cards. */
export function projectCode(projectId: string) {
  return projectId.split("-")[0].toUpperCase();
}
