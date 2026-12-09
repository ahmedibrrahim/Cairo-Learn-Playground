import type { ProjectRef } from "./loadContent";

/** Web address where the "Before you start" pictures of a kit are served. */
export function setupImageBaseUrl(kitId: string) {
  return `/content-files/${kitId}/setup/images`;
}

/** Web address where a project's pictures are served (see src/app/content-files). */
export function imageBaseUrl(ref: ProjectRef) {
  return `/content-files/${ref.kitId}/${ref.pathwayId}/${ref.projectId}/images`;
}
