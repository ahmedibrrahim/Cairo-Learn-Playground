import type { ProjectRef } from "./loadContent";

/** Web address where a project's pictures are served (see src/app/content-files). */
export function imageBaseUrl(ref: ProjectRef) {
  return `/content-files/${ref.kitId}/${ref.pathwayId}/${ref.projectId}/images`;
}
