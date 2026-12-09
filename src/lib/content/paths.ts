import fs from "node:fs";
import path from "node:path";

// Where lesson content lives on disk: <repo>/content
export const CONTENT_ROOT = path.join(process.cwd(), "content");
export const KITS_DIR = path.join(CONTENT_ROOT, "kits");

export function kitDir(kitId: string) {
  return path.join(KITS_DIR, kitId);
}

/** The kit's "Before you start" files. */
export function setupDir(kitId: string) {
  return path.join(kitDir(kitId), "setup");
}

export function pathwayDir(kitId: string, pathwayId: string) {
  return path.join(kitDir(kitId), "pathways", pathwayId);
}

export function projectDir(kitId: string, pathwayId: string, projectId: string) {
  return path.join(pathwayDir(kitId, pathwayId), projectId);
}

/** The path relative to content/, for friendly error messages. */
export function relative(filePath: string) {
  return path.relative(CONTENT_ROOT, filePath);
}

export function readJson<T>(filePath: string): T {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  } catch (error) {
    throw new Error(
      `Content error: could not read ${relative(filePath)} (${(error as Error).message}).`,
    );
  }
}

/** Folder names inside a folder (ignores files). */
export function listFolders(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}
