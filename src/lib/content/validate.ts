import fs from "node:fs";
import path from "node:path";
import { routing } from "@/i18n/routing";
import { parseFrontMatter } from "./frontMatter";
import { SETUP_PAGE } from "./lessonFlow";
import { HINT_HEADINGS, NOT_WORKING_HEADINGS, TEST_IT_MARKERS } from "./markers";
import { kitDir, listFolders, pathwayDir, readJson, relative } from "./paths";
import { isHeading, splitStep } from "./splitStep";
import type {
  Checklist,
  KitConfig,
  PathwayConfig,
  ProjectConfig,
  Quiz,
  Reflection,
  SetupConfig,
  Story,
  Think,
} from "./types";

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
  if (listed.includes(SETUP_PAGE)) {
    problems.push(`a pathway can't be called "${SETUP_PAGE}": that address is the "Before you start" page`);
  }

  // Every module says which port it uses, and no two share one (learners
  // see this as the port map on the "Before you start" page).
  const portOwner = new Map<number, string>();
  for (const { id, port } of kit.modules) {
    if (!kit.ports.includes(port)) problems.push(`module "${id}" needs a "port" from the kit's "ports"`);
    const owner = portOwner.get(port);
    if (owner) problems.push(`modules "${owner}" and "${id}" both use port ${port}`);
    portOwner.set(port, id);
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

// Checks a kit's setup/ folder (its "Before you start" page): every part, and
// the install steps for each system, exist in every language with a title.
export function validateSetup(dir: string, setup: SetupConfig): void {
  const problems: string[] = [];
  const pages = [...setup.parts, ...(setup.parts.includes("install") ? ["install-windows", "install-mac"] : [])];
  for (const locale of routing.locales) {
    for (const page of pages) {
      const filePath = path.join(dir, locale, `${page}.md`);
      if (!fs.existsSync(filePath)) {
        problems.push(`${locale}/${page}.md is missing`);
        continue;
      }
      const { data } = parseFrontMatter(fs.readFileSync(filePath, "utf8"), relative(filePath));
      if (!data.title) problems.push(`${locale}/${page}.md has no title`);
    }
    // A file that setup.json doesn't list would never be shown.
    const folder = path.join(dir, locale);
    const files = fs.existsSync(folder) ? fs.readdirSync(folder) : [];
    for (const file of files.filter((f) => f.endsWith(".md"))) {
      if (!pages.includes(file.slice(0, -3))) problems.push(`${locale}/${file} exists, but setup.json "parts" doesn't list it`);
    }
  }
  if (!/^\d+\.\d+\.\d+$/.test(setup.agent?.version ?? "")) problems.push(`setup.json "agent.version" must look like "1.0.1"`);
  if (problems.length > 0) {
    throw new Error(`Content error in ${relative(dir)}:\n- ${problems.join("\n- ")}`);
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
export function validateProject(dir: string, project: ProjectConfig, kit: KitConfig): void {
  const problems: string[] = [];
  const [first, ...others] = routing.locales;

  // 1. Every required file exists in every language.
  const required = [
    "intro.md",
    ...project.steps.map((step) => `${step}.md`),
    ...(project.hasUpgrade ? ["upgrade.md"] : []),
    ...(project.hasStory ? ["story.json"] : []),
    ...(project.hasReflect ? ["reflect.json"] : []),
    ...(project.hasThink ? ["think.json"] : []),
    ...(project.hasChecklist ? ["checklist.json"] : []),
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

  // A story, reflection, Think or checklist file without its switch in
  // project.json would never be shown, so ask the writer to switch it on.
  const firstFiles = filesIn(first);
  const switches = {
    "story.json": "hasStory",
    "reflect.json": "hasReflect",
    "think.json": "hasThink",
    "checklist.json": "hasChecklist",
  } as const;
  for (const [file, flag] of Object.entries(switches)) {
    if (!project[flag] && firstFiles.includes(file)) {
      problems.push(`${first}/${file} exists, but project.json doesn't set "${flag}": true`);
    }
  }

  // Design and Invent missions ask learners to think first and to check
  // their own work, so they need both files.
  if (project.category !== "explore") {
    if (!project.hasThink) problems.push(`a ${project.category} mission needs think.json, and "hasThink": true in project.json`);
    if (!project.hasChecklist) problems.push(`a ${project.category} mission needs checklist.json, and "hasChecklist": true in project.json`);
  }

  // The mission only uses modules, ports and built-in parts the kit has.
  for (const { module, port } of project.modules) {
    const inKit = kit.modules.find((m) => m.id === module);
    if (!inKit) problems.push(`project.json uses module "${module}", but kit.json doesn't list it`);
    else if (inKit.port !== port) problems.push(`project.json uses port ${port} for "${module}", but the kit's port map (kit.json) says port ${inKit.port}`);
  }
  for (const id of project.builtIn ?? []) {
    if (!kit.builtIn.some((part) => part.id === id)) problems.push(`project.json uses built-in part "${id}", but kit.json doesn't list it`);
  }

  // Stop here if there are problems already: the checks below need every file.
  if (problems.length === 0) {
    // 3. Every Markdown file has a title, starter programs exist, a "guess:"
    //    block has a prompt and 2 to 4 options, and hints are in their place.
    const pageShapes: Record<string, string> = {}; // "en/step-3.md" -> "no guess and 3 hints"
    for (const locale of routing.locales) {
      for (const file of required.filter((f) => f.endsWith(".md"))) {
        const filePath = path.join(dir, locale, file);
        const { data, blocks, body } = parseFrontMatter(fs.readFileSync(filePath, "utf8"), relative(filePath));
        if (!data.title) problems.push(`${locale}/${file} has no title`);
        checkHints(`${locale}/${file}`, body, project, problems);
        if (data.starter && !fs.existsSync(path.join(dir, "starters", data.starter))) {
          problems.push(`${locale}/${file} uses starter "${data.starter}", but starters/${data.starter} is missing`);
        }
        for (const name of Object.keys(blocks)) {
          if (name !== "guess") problems.push(`${locale}/${file} has an unknown front matter block "${name}:"`);
        }
        const guess = blocks.guess;
        if (guess) {
          if (typeof guess.prompt !== "string" || guess.prompt === "") {
            problems.push(`${locale}/${file}: "guess:" needs a "prompt:" line`);
          }
          const options = Array.isArray(guess.options) ? guess.options : [];
          if (options.length < 2 || options.length > 4) {
            problems.push(`${locale}/${file}: "guess:" needs 2 to 4 "options:" (it has ${options.length})`);
          }
        }
        const guessShape = guess
          ? `a guess with ${Array.isArray(guess.options) ? guess.options.length : 0} options`
          : "no guess";
        pageShapes[`${locale}/${file}`] = `${guessShape} and ${splitStep(body).hints.length} hints`;
      }
    }
    for (const locale of others) {
      for (const file of required.filter((f) => f.endsWith(".md"))) {
        const a = pageShapes[`${first}/${file}`];
        const b = pageShapes[`${locale}/${file}`];
        if (a !== b) problems.push(`${file}: ${first}/ has ${a}, but ${locale}/ has ${b}`);
      }
    }

    // 4. The other JSON files are complete and match between languages.
    if (project.hasStory) checkStory(dir, project, problems);
    if (project.hasThink) checkThink(dir, project, problems);
    if (project.hasChecklist) checkChecklist(dir, project, problems);
    if (project.hasReflect) checkReflection(dir, problems);

    // 5. Quiz questions, options and answers match between languages.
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

// story.json (docs/LEARNING-DESIGN.md section 5.1): a friend, story cards,
// one tap question with 2 to 4 answers, and the mission line. The languages
// must have the same friend, number of cards and number of answers.
function checkStory(dir: string, project: ProjectConfig, problems: string[]): void {
  const shapes = routing.locales.map((locale) => {
    const story = readJson<Story>(path.join(dir, locale, "story.json"));
    const where = `${locale}/story.json`;
    if (!story.character?.id || !story.character?.name) problems.push(`${where} needs a "character" with an "id" and a "name"`);
    if (project.character && story.character?.id !== project.character) {
      problems.push(`${where} has character "${story.character?.id}", but project.json says "${project.character}"`);
    }
    if (!Array.isArray(story.cards) || story.cards.length === 0) problems.push(`${where} needs at least one card`);
    story.cards?.forEach((card, i) => {
      if (!card.text) problems.push(`${where}: card ${i + 1} has no "text"`);
    });
    const options = story.question?.options ?? [];
    if (!story.question?.prompt) problems.push(`${where}: "question" needs a "prompt"`);
    if (options.length < 2 || options.length > 4) problems.push(`${where}: "question" needs 2 to 4 "options" (it has ${options.length})`);
    if (!story.question?.response) problems.push(`${where}: "question" needs a "response"`);
    if (!story.mission) problems.push(`${where} needs a "mission" line`);
    return { locale, shape: `friend "${story.character?.id}", ${story.cards?.length ?? 0} cards, ${options.length} answers` };
  });
  compareShapes("story.json", shapes, problems);
}

// Hints (section 5.6): "## Hint" headings in the steps of Design and Invent
// missions, after the "Test it" paragraph and before "## Not working?".
function checkHints(where: string, body: string, project: ProjectConfig, problems: string[]): void {
  const lines = body.replace(/\r\n/g, "\n").split("\n");

  // "## Hints", "### Hint" and so on would show as normal text with the hint
  // already open, so ask for the exact heading.
  for (const line of lines) {
    if (/^#+\s*(hints?|تلميح)/i.test(line) && !isHeading(line, HINT_HEADINGS)) {
      problems.push(`${where}: the heading "${line.trim()}" must be exactly ${HINT_HEADINGS.map((h) => `"## ${h}"`).join(" or ")}`);
    }
  }

  const hintLines = lines.flatMap((line, i) => (isHeading(line, HINT_HEADINGS) ? [i] : []));
  if (hintLines.length === 0) return;

  if (project.category === "explore") {
    problems.push(`${where} has hints, but Explore steps give every block, so they don't use hints`);
  }
  if (where.endsWith("/intro.md")) problems.push(`${where} has hints, but only steps can have them`);

  const testIt = lines.findIndex((line) => TEST_IT_MARKERS.some((marker) => line.startsWith(marker)));
  const notWorking = lines.findIndex((line) => isHeading(line, NOT_WORKING_HEADINGS));
  if (testIt > hintLines[0]) problems.push(`${where}: hints must come after the "Test it" paragraph`);
  if (notWorking !== -1 && notWorking < hintLines[hintLines.length - 1]) {
    problems.push(`${where}: hints must come before "## Not working?"`);
  }
  if (splitStep(body).hints.some((hint) => hint === "")) problems.push(`${where} has an empty hint`);
}

// The Think cards every Design mission has: the learner's plan. Invent
// missions use all seven (docs/LEARNING-DESIGN.md section 4): the three
// extra ones only make sense there, because they need a real person.
const DESIGN_THINK_CARDS = ["who", "need", "idea", "guess"];
const INVENT_ONLY_CARDS = ["test-plan", "fit", "helps"];
const ALL_THINK_CARDS = ["who", "need", "idea", "test-plan", "guess", "fit", "helps"];

// The Invent cards that can only be answered once the robot exists, so they
// are shown inside a step ("showIn") instead of on the Think cards page.
const CARDS_SHOWN_IN_STEPS = ["fit", "helps"];

// think.json (section 5.3): cards with unique ids from the list above. Choice
// and ask cards need 2 to 4 options; text cards are one short line (80
// characters in Design, 150 in Invent). The languages must have the same
// cards in the same order, because an answer is saved by its position.
function checkThink(dir: string, project: ProjectConfig, problems: string[]): void {
  const isInvent = project.category === "invent";
  const longestText = isInvent ? 150 : 80;
  const shapes = routing.locales.map((locale) => {
    const think = readJson<Think>(path.join(dir, locale, "think.json"));
    const where = `${locale}/think.json`;
    const cards = Array.isArray(think.cards) ? think.cards : [];
    const ids = new Set<string>();
    // Which card each step shows, e.g. "step-3" -> "fit".
    const cardInStep = new Map<string, string>();
    for (const card of cards) {
      if (!ALL_THINK_CARDS.includes(card.id)) {
        problems.push(`${where}: a card has id "${card.id}"; use one of ${ALL_THINK_CARDS.join(", ")}`);
      }
      if (!isInvent && INVENT_ONLY_CARDS.includes(card.id)) {
        problems.push(`${where}: the "${card.id}" card is only for Invent missions`);
      }
      if (ids.has(card.id)) problems.push(`${where}: the id "${card.id}" is used twice`);
      ids.add(card.id);
      if (!card.prompt) problems.push(`${where}: card "${card.id}" has no "prompt"`);

      if (card.type === "choice" || card.type === "ask") {
        const count = card.options?.length ?? 0;
        if (count < 2 || count > 4) problems.push(`${where}: card "${card.id}" needs 2 to 4 "options" (it has ${count})`);
      } else if (card.type !== "text") {
        problems.push(`${where}: card "${card.id}" has type "${card.type}"; use "choice", "text" or "ask"`);
      }
      // "ask" records what a real person said, which only happens in Invent.
      if (card.type === "ask" && (!isInvent || card.id !== "helps")) {
        problems.push(`${where}: card "${card.id}" has type "ask", which only the "helps" card of an Invent mission can use`);
      }

      if (card.maxChars !== undefined && !(card.maxChars > 0 && card.maxChars <= longestText)) {
        problems.push(`${where}: card "${card.id}" has "maxChars": ${card.maxChars}; use 1 to ${longestText}`);
      }
      // A text card's prompt is already the label of its line.
      if (card.textPrompt !== undefined && (card.type === "text" || !card.allowText || !card.textPrompt.trim())) {
        problems.push(`${where}: card "${card.id}" has a "textPrompt", which needs "allowText": true, a choice or ask card, and some words`);
      }

      if (card.showIn !== undefined) {
        if (!isInvent) {
          problems.push(`${where}: card "${card.id}" has "showIn", which only Invent missions use`);
        } else if (!project.steps.includes(card.showIn)) {
          problems.push(`${where}: card "${card.id}" has "showIn": "${card.showIn}", but project.json "steps" has no such step`);
        }
        const other = cardInStep.get(card.showIn);
        if (other) {
          problems.push(`${where}: cards "${other}" and "${card.id}" both have "showIn": "${card.showIn}"; a step can show only one card`);
        }
        cardInStep.set(card.showIn, card.id);
      }
    }

    for (const id of isInvent ? ALL_THINK_CARDS : DESIGN_THINK_CARDS) {
      if (!ids.has(id)) problems.push(`${where} needs a card with the id "${id}"`);
    }
    if (isInvent) {
      for (const id of CARDS_SHOWN_IN_STEPS) {
        const card = cards.find((c) => c.id === id);
        if (card && !card.showIn) problems.push(`${where}: card "${id}" needs "showIn": the step it is answered in, e.g. "step-3"`);
      }
    }

    const shape = cards
      .map((card) => {
        const details = [
          card.type,
          card.options ? `${card.options.length} options` : "",
          card.allowText ? "allowText" : "",
          // Only whether there is one: its words are different in each language.
          card.textPrompt ? "textPrompt" : "",
          card.maxChars ? `maxChars ${card.maxChars}` : "",
          card.allowPhoto ? "allowPhoto" : "",
          card.showIn ? `showIn ${card.showIn}` : "",
        ];
        return `${card.id} (${details.filter(Boolean).join(", ")})`;
      })
      .join(", ");
    return { locale, shape };
  });
  compareShapes("think.json", shapes, problems);
}

// checklist.json (section 5.5): items with unique ids and a text, and maybe
// an invitation to add a photo. Invent missions may add a self-review rubric.
// The languages must have the same items, and the same rubric criteria and
// number of levels, in the same order.
function checkChecklist(dir: string, project: ProjectConfig, problems: string[]): void {
  const shapes = routing.locales.map((locale) => {
    const checklist = readJson<Checklist>(path.join(dir, locale, "checklist.json"));
    const where = `${locale}/checklist.json`;
    const items = Array.isArray(checklist.items) ? checklist.items : [];
    if (items.length === 0) problems.push(`${where} needs at least one item`);
    const ids = new Set<string>();
    for (const item of items) {
      if (!item.id) problems.push(`${where}: every item needs an "id"`);
      if (ids.has(item.id)) problems.push(`${where}: the id "${item.id}" is used twice`);
      ids.add(item.id);
      if (!item.text) problems.push(`${where}: item "${item.id}" has no "text"`);
    }
    if (checklist.photo && !checklist.photo.prompt) problems.push(`${where}: "photo" needs a "prompt"`);
    const rubricShape = checklist.rubric ? checkRubric(where, checklist.rubric, project, problems) : "no rubric";
    const shape = `${items.map((item) => item.id).join(", ")} (${checklist.photo ? "with" : "no"} photo, ${rubricShape})`;
    return { locale, shape };
  });
  compareShapes("checklist.json", shapes, problems);
}

// The rubric of an Invent checklist: a prompt, 2 to 4 level names (usually
// "Getting there", "Done", "Above and beyond"), and criteria with unique ids,
// a name, and one description for each level. Returns its shape, to compare
// between languages.
function checkRubric(where: string, rubric: NonNullable<Checklist["rubric"]>, project: ProjectConfig, problems: string[]): string {
  if (project.category !== "invent") problems.push(`${where} has a "rubric", which only Invent missions use`);
  if (!rubric.prompt) problems.push(`${where}: "rubric" needs a "prompt"`);

  const levels = Array.isArray(rubric.levels) ? rubric.levels : [];
  if (levels.length < 2 || levels.length > 4) problems.push(`${where}: "rubric" needs 2 to 4 "levels" (it has ${levels.length})`);
  if (levels.some((level) => !level)) problems.push(`${where}: "rubric" has an empty level name`);

  const criteria = Array.isArray(rubric.criteria) ? rubric.criteria : [];
  if (criteria.length === 0) problems.push(`${where}: "rubric" needs at least one criterion in "criteria"`);
  const ids = new Set<string>();
  for (const criterion of criteria) {
    if (!criterion.id) problems.push(`${where}: every rubric criterion needs an "id"`);
    if (ids.has(criterion.id)) problems.push(`${where}: the rubric criterion id "${criterion.id}" is used twice`);
    ids.add(criterion.id);
    if (!criterion.name) problems.push(`${where}: rubric criterion "${criterion.id}" has no "name"`);
    const count = Array.isArray(criterion.levels) ? criterion.levels.length : 0;
    if (count !== levels.length) {
      problems.push(`${where}: rubric criterion "${criterion.id}" has ${count} "levels", but the rubric has ${levels.length}; give it one description per level`);
    }
    if (criterion.levels?.some((level) => !level)) problems.push(`${where}: rubric criterion "${criterion.id}" has an empty level`);
  }

  const criteriaShape = criteria.map((c) => `${c.id} (${Array.isArray(c.levels) ? c.levels.length : 0} levels)`).join(", ");
  return `a rubric with ${levels.length} levels: ${criteriaShape}`;
}

// reflect.json (section 5.4): questions with unique ids. emoji and choice
// questions need 2 to 4 options; text questions are one short line. The
// languages must have the same questions in the same order.
function checkReflection(dir: string, problems: string[]): void {
  const shapes = routing.locales.map((locale) => {
    const reflection = readJson<Reflection>(path.join(dir, locale, "reflect.json"));
    const where = `${locale}/reflect.json`;
    const questions = Array.isArray(reflection.questions) ? reflection.questions : [];
    if (questions.length === 0) problems.push(`${where} needs at least one question`);
    const ids = new Set<string>();
    for (const q of questions) {
      if (!q.id) problems.push(`${where}: every question needs an "id"`);
      if (ids.has(q.id)) problems.push(`${where}: the id "${q.id}" is used twice`);
      ids.add(q.id);
      if (!q.prompt) problems.push(`${where}: question "${q.id}" has no "prompt"`);
      if (q.type === "emoji" || q.type === "choice") {
        const count = q.options?.length ?? 0;
        if (count < 2 || count > 4) problems.push(`${where}: question "${q.id}" needs 2 to 4 "options" (it has ${count})`);
      } else if (q.type !== "text") {
        problems.push(`${where}: question "${q.id}" has type "${q.type}"; use "emoji", "choice" or "text"`);
      }
    }
    const shape = questions
      .map((q) => `${q.id} (${q.type}${q.options ? `, ${q.options.length} options` : ""}${q.optional ? ", optional" : ""})`)
      .join(", ");
    return { locale, shape };
  });
  compareShapes("reflect.json", shapes, problems);
}

/** Adds a problem when a file's shape differs between the first language and another. */
function compareShapes(file: string, shapes: { locale: string; shape: string }[], problems: string[]): void {
  const [first, ...others] = shapes;
  for (const other of others) {
    if (other.shape !== first.shape) {
      problems.push(`${file} differs between languages: ${first.locale}/ has ${first.shape}, but ${other.locale}/ has ${other.shape}`);
    }
  }
}
