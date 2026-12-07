import type { ProjectConfig } from "./types";

// The order of pages in a project, used for the Next/Back buttons:
// intro -> step-1 ... step-N -> upgrade (if any) -> quiz

export type FlowPage = {
  /** "intro", "step-1", "upgrade" or "quiz" */
  id: string;
  kind: "intro" | "step" | "upgrade" | "quiz";
  href: string;
};

/** The web address of a project, without the language prefix. */
export function projectHref(pathwayId: string, projectId: string) {
  return `/learn/${pathwayId}/${projectId}`;
}

export function getFlow(pathwayId: string, project: ProjectConfig): FlowPage[] {
  const base = projectHref(pathwayId, project.id);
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
