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
  CategoryId,
  KitConfig,
  LessonPage,
  PathwayConfig,
  ProjectConfig,
  Quiz,
} from "./types";
import { validateKit, validateProject, validateUniqueProjectIds } from "./validate";

// Functions that read lesson content from the content/ folder.
// They run on the server only (they use the file system), mostly while the
// site is being built. `cache` makes sure each file is read once per render.
//
// Words: in the code and content a kit's lessons are "projects". Learners
// see a project as a "mission" and a kit as a "robot".

/** Identifies one project: which kit, pathway and project folder. */
export type ProjectRef = { kitId: string; pathwayId: string; projectId: string };

/**
 * One project in a kit's mission order (see listKitProjects).
 * `exists` is false for projects listed in pathway.json but not written yet:
 * learners see those as "Coming soon".
 */
export type KitProject = {
  projectId: string;
  pathwayId: string;
  category: CategoryId;
  exists: boolean;
};

export const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".gif", ".webp"];

/** Ids of every kit: the folders in content/kits that have a kit.json. */
export function listKits(): string[] {
  return listFolders(KITS_DIR).filter((kitId) =>
    fs.existsSync(path.join(kitDir(kitId), "kit.json")),
  );
}

/**
 * Reads and checks kit.json. Returns null if there is no such kit (for
 * example, a mistyped web address), so the page can show "not found".
 */
export const getKit = cache((kitId: string): KitConfig | null => {
  if (!listKits().includes(kitId)) return null;
  const kit = readJson<KitConfig>(path.join(kitDir(kitId), "kit.json"));
  validateKit(kitId, kit); // throws (and fails the build) on problems
  return kit;
});

/** The kit's pathways, in the order kit.json lists them. */
export const getKitPathways = cache((kitId: string): PathwayConfig[] => {
  const kit = getKit(kitId);
  if (!kit) return [];
  return kit.pathways.map((pathwayId) =>
    readJson<PathwayConfig>(path.join(pathwayDir(kitId, pathwayId), "pathway.json")),
  );
});

/** True when the project's folder exists (written projects; others are "Coming soon"). */
export function projectExists(kitId: string, pathwayId: string, projectId: string) {
  return fs.existsSync(path.join(projectDir(kitId, pathwayId, projectId), "project.json"));
}

/**
 * Every project of a kit in mission order: pathway by pathway (as listed in
 * kit.json), then category by category and project by project (as listed in
 * pathway.json). This order decides which mission unlocks which.
 */
export const listKitProjects = cache((kitId: string): KitProject[] =>
  getKitPathways(kitId).flatMap((pathway) =>
    pathway.categories.flatMap((category) =>
      category.projects.map((projectId) => ({
        projectId,
        pathwayId: pathway.id,
        category: category.id,
        exists: projectExists(kitId, pathway.id, projectId),
      })),
    ),
  ),
);

/**
 * Reads and checks a kit's project.json. Returns null if the kit or the
 * project doesn't exist, so the page can show "not found".
 */
export const getProject = cache((kitId: string, projectId: string) => {
  const kit = getKit(kitId);
  const entry = listKitProjects(kitId).find((p) => p.projectId === projectId);
  if (!kit || !entry?.exists) return null;

  const dir = projectDir(kitId, entry.pathwayId, projectId);
  const project = readJson<ProjectConfig>(path.join(dir, "project.json"));
  validateProject(dir, project); // throws (and fails the build) on problems
  const ref: ProjectRef = { kitId, pathwayId: entry.pathwayId, projectId };
  return { ref, project, kit };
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
 * Every written project of every kit, e.g.
 * [{ kitId: "cairo-robot-v1", pathwayId: "intro", projectId: "e1-hello-robot" }].
 * Also checks that no project id is used twice (that stops the build).
 */
export const listAllProjectRefs = cache((): ProjectRef[] => {
  const all = listKits().flatMap((kitId) =>
    listKitProjects(kitId).map((p) => ({ ...p, kitId })),
  );
  validateUniqueProjectIds(all);
  return all
    .filter((p) => p.exists)
    .map(({ kitId, pathwayId, projectId }) => ({ kitId, pathwayId, projectId }));
});

/**
 * Every written project as page parameters, e.g.
 * [{ kit: "cairo-robot-v1", project: "e1-hello-robot" }].
 * Used by generateStaticParams to build each project's pages ahead of time.
 */
export function listProjectParams(): { kit: string; project: string }[] {
  return listAllProjectRefs().map(({ kitId, projectId }) => ({ kit: kitId, project: projectId }));
}
