import fs from "node:fs";
import path from "node:path";
import { routing } from "@/i18n/routing";
import { parseFrontMatter } from "./frontMatter";
import { readJson, relative } from "./paths";
import type { ProjectConfig, Quiz } from "./types";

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
