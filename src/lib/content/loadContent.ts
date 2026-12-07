import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { Locale } from "@/i18n/routing";
import { parseFrontMatter } from "./frontMatter";
import {
  KITS_DIR,
  kitDir,
  listFolders,
  pathwayDir,
  projectDir,
  readJson,
  relative,
} from "./paths";
import type {
  KitConfig,
  LessonPage,
  PathwayConfig,
  ProjectConfig,
  Quiz,
} from "./types";
import { validateProject } from "./validate";

// Functions that read lesson content from the content/ folder.
// They run on the server only (they use the file system), mostly while the
// site is being built. `cache` makes sure each file is read once per render.

/** Identifies one project: which kit, pathway and project folder. */
export type ProjectRef = { kitId: string; pathwayId: string; projectId: string };

export const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".gif", ".webp"];

export const getKit = cache((kitId: string): KitConfig => {
  return readJson<KitConfig>(path.join(kitDir(kitId), "kit.json"));
});

/** All pathways in all kits, e.g. [{ kitId: "cairo-robot-v1", pathwayId: "intro" }]. */
export function listPathways(): { kitId: string; pathwayId: string }[] {
  return listFolders(KITS_DIR).flatMap((kitId) =>
    listFolders(path.join(kitDir(kitId), "pathways")).map((pathwayId) => ({
      kitId,
      pathwayId,
    })),
  );
}

/** Finds a pathway by its id (pathway ids are unique across kits). */
export const getPathway = cache((pathwayId: string) => {
  const found = listPathways().find((p) => p.pathwayId === pathwayId);
  if (!found) return null;
  const pathway = readJson<PathwayConfig>(
    path.join(pathwayDir(found.kitId, pathwayId), "pathway.json"),
  );
  return { kitId: found.kitId, pathway };
});

/** True when the project's folder exists (written projects; others are "Coming soon"). */
export function projectExists(kitId: string, pathwayId: string, projectId: string) {
  return fs.existsSync(path.join(projectDir(kitId, pathwayId, projectId), "project.json"));
}

/** The project ids of a pathway, in order, that have content. */
export function listExistingProjects(pathwayId: string): string[] {
  const found = getPathway(pathwayId);
  if (!found) return [];
  return found.pathway.categories
    .flatMap((category) => category.projects)
    .filter((projectId) => projectExists(found.kitId, pathwayId, projectId));
}

/** Reads and checks project.json. Returns null if the project doesn't exist. */
export const getProject = cache((pathwayId: string, projectId: string) => {
  const found = getPathway(pathwayId);
  if (!found || !projectExists(found.kitId, pathwayId, projectId)) return null;

  const dir = projectDir(found.kitId, pathwayId, projectId);
  const project = readJson<ProjectConfig>(path.join(dir, "project.json"));
  validateProject(dir, project); // throws (and fails the build) on problems
  const ref: ProjectRef = { kitId: found.kitId, pathwayId, projectId };
  return { ref, project };
});

/** Reads one Markdown page: "intro", a step such as "step-1", or "upgrade". */
export const getLessonPage = cache(
  (ref: ProjectRef, locale: Locale, page: string): LessonPage => {
    const filePath = path.join(
      projectDir(ref.kitId, ref.pathwayId, ref.projectId),
      locale,
      `${page}.md`,
    );
    const { data, body } = parseFrontMatter(
      fs.readFileSync(filePath, "utf8"),
      relative(filePath),
    );
    return {
      title: data.title,
      summary: data.summary,
      image: data.image,
      starter: data.starter,
      body,
    };
  },
);

export const getQuiz = cache((ref: ProjectRef, locale: Locale): Quiz => {
  return readJson<Quiz>(
    path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), locale, "quiz.json"),
  );
});

/** File names of the pictures that exist in the project's images/ folder. */
export const listImages = cache((ref: ProjectRef): string[] => {
  const dir = path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), "images");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE_EXTENSIONS.includes(path.extname(file).toLowerCase()));
});

/** The text of a starter program (.cairo file) from the project's starters/ folder. */
export function getStarter(ref: ProjectRef, fileName: string): string {
  return fs.readFileSync(
    path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), "starters", fileName),
    "utf8",
  );
}

/**
 * Every written project as page parameters, e.g.
 * [{ pathway: "intro", project: "e1-hello-robot" }].
 * Used by generateStaticParams to build each project's pages ahead of time.
 */
export function listProjectParams(): { pathway: string; project: string }[] {
  return listPathways().flatMap(({ pathwayId }) =>
    listExistingProjects(pathwayId).map((project) => ({ pathway: pathwayId, project })),
  );
}
