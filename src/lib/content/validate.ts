import fs from "node:fs";
import path from "node:path";
import { routing } from "@/i18n/routing";
import { parseFrontMatter } from "./frontMatter";
import { kitDir, listFolders, pathwayDir, readJson, relative } from "./paths";
import type { KitConfig, PathwayConfig, ProjectConfig, Quiz } from "./types";

// Checks kit.json. Like validateProject below, any problem throws an error
// and stops `npm run build`.
export function validateKit(kitId: string, kit: KitConfig): void {
  const problems: string[] = [];

  // 1. The kit's name and tagline exist in every language (they are shown
  //    on the "Choose your robot" screen).
  for (const locale of routing.locales) {
    if (!kit.name?.[locale]) problems.push(`"name" has no ${locale} text`);
    if (!kit.tagline?.[locale]) problems.push(`"tagline" has no ${locale} text`);
  }

  // 2. "pathways" lists exactly the folders in pathways/, so a new pathway is
  //    never forgotten (and never listed without its folder).
  const listed = kit.pathways ?? [];
  const folders = listFolders(path.join(kitDir(kitId), "pathways"));
  for (const id of listed) {
    if (!folders.includes(id)) problems.push(`"pathways" lists "${id}", but pathways/${id}/ is missing`);
  }
  for (const id of folders) {
    if (!listed.includes(id)) problems.push(`pathways/${id}/ exists, but "pathways" doesn't list it`);
  }

  // 3. Each pathway.json says it belongs to this kit, under its own folder name,
  //    and has its title and summary in every language (learners see a pathway
  //    as a "theme" card on the "Choose a theme" screen).
  for (const id of listed.filter((id) => folders.includes(id))) {
    const pathway = readJson<PathwayConfig>(path.join(pathwayDir(kitId, id), "pathway.json"));
    if (pathway.id !== id) problems.push(`pathways/${id}/pathway.json has "id": "${pathway.id}"`);
    if (pathway.kit !== kitId) problems.push(`pathways/${id}/pathway.json has "kit": "${pathway.kit}"`);
    for (const locale of routing.locales) {
      if (!pathway.title?.[locale]) problems.push(`pathways/${id}/pathway.json "title" has no ${locale} text`);
      if (!pathway.summary?.[locale]) problems.push(`pathways/${id}/pathway.json "summary" has no ${locale} text`);
    }
  }

  if (problems.length > 0) {
    throw new Error(
      `Content error in ${relative(path.join(kitDir(kitId), "kit.json"))}:\n- ${problems.join("\n- ")}`,
    );
  }
}

// Saved progress is stored by project id alone (see localProgress.ts), so two
// projects with the same id would share progress. This stops the build if
// any project id is used twice, in any kit or pathway.
export function validateUniqueProjectIds(entries: { kitId: string; pathwayId: string; projectId: string }[]): void {
  const seen = new Map<string, string>();
  const problems: string[] = [];
  for (const { kitId, pathwayId, projectId } of entries) {
    const where = `kits/${kitId}/pathways/${pathwayId}`;
    const earlier = seen.get(projectId);
    if (earlier) problems.push(`"${projectId}" is used in both ${earlier} and ${where}`);
    else seen.set(projectId, where);
  }
  if (problems.length > 0) {
    throw new Error(`Content error: every project id must be unique.\n- ${problems.join("\n- ")}`);
  }
}

// Checks a project folder before it is shown. Any problem throws an error,
// which makes `npm run build` fail, so broken or half-translated lessons
// never reach learners. CONTENT_FORMAT.md: "Every file in en/ must have a
// matching file in ar/."
export function validateProject(dir: string, project: ProjectConfig): void {
  const problems: string[] = [];
  const [first, ...others] = routing.locales;

  // 1. Every required file exists in every language.
  const required = [
    "intro.md",
    ...project.steps.map((step) => `${step}.md`),
    ...(project.hasUpgrade ? ["upgrade.md"] : []),
    "quiz.json",
  ];
  for (const locale of routing.locales) {
    for (const file of required) {
      if (!fs.existsSync(path.join(dir, locale, file))) {
        problems.push(`${locale}/${file} is missing`);
      }
    }
  }

  // 2. The language folders contain exactly the same file names.
  const filesIn = (locale: string) => {
    const folder = path.join(dir, locale);
    return fs.existsSync(folder) ? fs.readdirSync(folder).sort() : [];
  };
  for (const locale of others) {
    const a = new Set(filesIn(first));
    const b = new Set(filesIn(locale));
    for (const file of a) {
      if (!b.has(file)) problems.push(`${locale}/${file} is missing`);
    }
    for (const file of b) {
      if (!a.has(file)) problems.push(`${first}/${file} is missing`);
    }
  }

  // Stop here if files are missing: the checks below need them.
  if (problems.length === 0) {
    // 3. Every Markdown file has a title, and starter programs exist.
    for (const locale of routing.locales) {
      for (const file of required.filter((f) => f.endsWith(".md"))) {
        const filePath = path.join(dir, locale, file);
        const { data } = parseFrontMatter(fs.readFileSync(filePath, "utf8"), relative(filePath));
        if (!data.title) problems.push(`${locale}/${file} has no title`);
        if (data.starter && !fs.existsSync(path.join(dir, "starters", data.starter))) {
          problems.push(`${locale}/${file} uses starter "${data.starter}", but starters/${data.starter} is missing`);
        }
      }
    }

    // 4. Quiz questions, options and answers match between languages.
    const shape = (locale: string) => {
      const quiz = readJson<Quiz>(path.join(dir, locale, "quiz.json"));
      return JSON.stringify(
        quiz.questions.map((q) => [q.id, q.options.map((o) => o.id), q.answer]),
      );
    };
    for (const locale of others) {
      if (shape(first) !== shape(locale)) {
        problems.push(`quiz.json ids or answers differ between ${first}/ and ${locale}/`);
      }
    }
  }

  if (problems.length > 0) {
    throw new Error(
      `Content error in ${relative(dir)}:\n- ${[...new Set(problems)].join("\n- ")}`,
    );
  }
}
