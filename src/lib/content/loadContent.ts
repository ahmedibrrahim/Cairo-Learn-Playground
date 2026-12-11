import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { Locale } from "@/i18n/routing";
import { parseFrontMatter, type FrontMatterBlock } from "./frontMatter";
import {
  KITS_DIR,
  kitDir,
  listFolders,
  pathwayDir,
  projectDir,
  readJson,
  relative,
  setupDir,
} from "./paths";
import type {
  CategoryId,
  Checklist,
  KitConfig,
  LessonPage,
  PathwayConfig,
  ProjectConfig,
  Quiz,
  Reflection,
  SetupConfig,
  Story,
  Think,
} from "./types";
import { validateKit, validateProject, validateSetup, validateUniqueProjectIds } from "./validate";

// Functions that read lesson content from the content/ folder.
// They run on the server only (they use the file system), mostly while the
// site is being built. `cache` makes sure each file is read once per render.
//
// Words: in the code and content a kit has "pathways", and a pathway has
// "projects". Learners see these like a game: a kit is a "robot", a pathway
// is a "theme" and a project is a "mission".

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

/**
 * Reads and checks a kit's setup/setup.json (its "Before you start" page).
 * Returns null if the kit has no setup/ folder: then it has no such page.
 */
export const getSetup = cache((kitId: string): SetupConfig | null => {
  if (!getKit(kitId) || !fs.existsSync(setupDir(kitId))) return null;
  const setup = readJson<SetupConfig>(path.join(setupDir(kitId), "setup.json"));
  validateSetup(setupDir(kitId), setup); // throws (and fails the build) on problems
  return setup;
});

/** The kit's pathways, in the order kit.json lists them. */
export const getKitPathways = cache((kitId: string): PathwayConfig[] => {
  const kit = getKit(kitId);
  if (!kit) return [];
  return kit.pathways.map((pathwayId) =>
    readJson<PathwayConfig>(path.join(pathwayDir(kitId, pathwayId), "pathway.json")),
  );
});

/**
 * One pathway (theme) of a kit. Returns null if the kit doesn't list it (for
 * example, a mistyped web address), so the page can show "not found".
 */
export const getPathway = cache((kitId: string, pathwayId: string): PathwayConfig | null => {
  return getKitPathways(kitId).find((pathway) => pathway.id === pathwayId) ?? null;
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

/** The projects of one pathway (theme), in mission order. */
export const listPathwayProjects = cache((kitId: string, pathwayId: string): KitProject[] =>
  listKitProjects(kitId).filter((p) => p.pathwayId === pathwayId),
);

/**
 * Reads and checks a project's project.json. Returns null if the kit, the
 * pathway or the project doesn't exist, or if the project isn't part of that
 * pathway, so the page can show "not found".
 */
export const getProject = cache((kitId: string, pathwayId: string, projectId: string) => {
  const kit = getKit(kitId);
  const entry = listPathwayProjects(kitId, pathwayId).find((p) => p.projectId === projectId);
  if (!kit || !entry?.exists) return null;

  const dir = projectDir(kitId, pathwayId, projectId);
  const project = readJson<ProjectConfig>(path.join(dir, "project.json"));
  validateProject(dir, project, kit); // throws (and fails the build) on problems
  const ref: ProjectRef = { kitId, pathwayId, projectId };
  return { ref, project, kit };
});

/**
 * A pathway's projects in order, with their step ids, e.g.
 * [{ projectId: "e1-hello-robot", exists: true, stepIds: ["step-1", ...] }].
 * The trails use this to work out progress and what is unlocked.
 */
export const listPathwayProjectSteps = cache((kitId: string, pathwayId: string) =>
  listPathwayProjects(kitId, pathwayId).map(({ projectId, exists }) => ({
    projectId,
    exists,
    stepIds: exists ? (getProject(kitId, pathwayId, projectId)?.project.steps ?? []) : [],
  })),
);

/** Reads one Markdown page: "intro", a step such as "step-1", or "upgrade". */
export const getLessonPage = cache(
  (ref: ProjectRef, locale: Locale, page: string): LessonPage =>
    readPage(path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), locale, `${page}.md`)),
);

/** Reads one part of a kit's "Before you start" page, e.g. "gather". */
export const getSetupPart = cache(
  (kitId: string, locale: Locale, part: string): LessonPage =>
    readPage(path.join(setupDir(kitId), locale, `${part}.md`)),
);

function readPage(filePath: string): LessonPage {
  const { data, blocks, body } = parseFrontMatter(fs.readFileSync(filePath, "utf8"), relative(filePath));
  return {
    title: data.title,
    summary: data.summary,
    image: data.image,
    starter: data.starter,
    guess: toGuess(blocks.guess),
    body,
  };
}

/**
 * Turns a "guess:" front matter block into a Guess, or undefined if the step
 * has none. validateProject has already checked its shape, so this only
 * picks out the two fields.
 */
export function toGuess(block: FrontMatterBlock | undefined): LessonPage["guess"] {
  if (!block || typeof block.prompt !== "string" || !Array.isArray(block.options)) return undefined;
  return { prompt: block.prompt, options: block.options };
}

/** Reads story.json (the friend and their need), or null if the mission has none. */
export const getStory = cache((ref: ProjectRef, locale: Locale): Story | null => {
  const filePath = path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), locale, "story.json");
  return fs.existsSync(filePath) ? readJson<Story>(filePath) : null;
});

/** Reads think.json (the Think cards after the story), or null if the mission has none. */
export const getThink = cache((ref: ProjectRef, locale: Locale): Think | null => {
  const filePath = path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), locale, "think.json");
  return fs.existsSync(filePath) ? readJson<Think>(filePath) : null;
});

/** Reads checklist.json (what the mission asks for), or null if the mission has none. */
export const getChecklist = cache((ref: ProjectRef, locale: Locale): Checklist | null => {
  const filePath = path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), locale, "checklist.json");
  return fs.existsSync(filePath) ? readJson<Checklist>(filePath) : null;
});

/** Reads reflect.json (the questions before the quiz), or null if the mission has none. */
export const getReflection = cache((ref: ProjectRef, locale: Locale): Reflection | null => {
  const filePath = path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), locale, "reflect.json");
  return fs.existsSync(filePath) ? readJson<Reflection>(filePath) : null;
});

export const getQuiz = cache((ref: ProjectRef, locale: Locale): Quiz => {
  return readJson<Quiz>(
    path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), locale, "quiz.json"),
  );
});

/** File names of the pictures that exist in the project's images/ folder. */
export const listImages = cache((ref: ProjectRef): string[] =>
  imagesIn(path.join(projectDir(ref.kitId, ref.pathwayId, ref.projectId), "images")),
);

/** File names of the pictures that exist for a kit's "Before you start" page. */
export const listSetupImages = cache((kitId: string): string[] =>
  imagesIn(path.join(setupDir(kitId), "images")),
);

function imagesIn(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE_EXTENSIONS.includes(path.extname(file).toLowerCase()));
}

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
 * [{ kit: "cairo-robot-v1", pathway: "intro", project: "e1-hello-robot" }].
 * Used by generateStaticParams to build each project's pages ahead of time.
 */
export function listProjectParams(): { kit: string; pathway: string; project: string }[] {
  return listAllProjectRefs().map(({ kitId, pathwayId, projectId }) => ({
    kit: kitId,
    pathway: pathwayId,
    project: projectId,
  }));
}

/**
 * Every pathway (theme) of every kit as page parameters, e.g.
 * [{ kit: "cairo-robot-v1", pathway: "intro" }].
 */
export function listPathwayParams(): { kit: string; pathway: string }[] {
  return listKits().flatMap((kitId) =>
    getKitPathways(kitId).map((pathway) => ({ kit: kitId, pathway: pathway.id })),
  );
}
