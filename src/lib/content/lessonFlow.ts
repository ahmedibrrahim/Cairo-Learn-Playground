import type { ProjectConfig } from "./types";

// The order of pages in a project, used for the Next/Back buttons:
// intro -> step-1 ... step-N -> upgrade (if any) -> quiz

export type FlowPage = {
  /** "intro", "step-1", "upgrade" or "quiz" */
  id: string;
  kind: "intro" | "step" | "upgrade" | "quiz";
  href: string;
};

// Web addresses (without the language prefix):
//   /learn                                          choose your robot (kit)
//   /learn/cairo-robot-v1                           the kit's themes (pathways)
//   /learn/cairo-robot-v1/intro                     one theme's missions
//   /learn/cairo-robot-v1/intro/e1-hello-robot      one mission (project)

/** The web address of a kit's themes page. */
export function kitHref(kitId: string) {
  return `/learn/${kitId}`;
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
    { id: "intro", kind: "intro", href: base },
    ...project.steps.map((step) => ({
      id: step,
      kind: "step" as const,
      href: `${base}/${step}`,
    })),
    ...(project.hasUpgrade
      ? [{ id: "upgrade", kind: "upgrade" as const, href: `${base}/upgrade` }]
      : []),
    { id: "quiz", kind: "quiz", href: `${base}/quiz` },
  ];
}

/** The pages just before and after `pageId`. */
export function getNeighbours(flow: FlowPage[], pageId: string) {
  const index = flow.findIndex((page) => page.id === pageId);
  return {
    previous: index > 0 ? flow[index - 1] : null,
    next: index >= 0 && index < flow.length - 1 ? flow[index + 1] : null,
  };
}

/** "e2-robot-on-the-move" -> "E2", shown on locked "Coming soon" cards. */
export function projectCode(projectId: string) {
  return projectId.split("-")[0].toUpperCase();
}
