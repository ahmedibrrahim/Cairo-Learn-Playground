# Lesson content format

This file explains how lesson content is organised, so the platform can render it.
All lesson content lives in `content/`. Learners never see this file.

**Words:** learners see things like in a game, so the interface uses different words
from the files. Folder and field names keep the left-hand words.

| In these files | What learners see | Example |
| --- | --- | --- |
| kit | **robot** | `cairo-robot-v1`, "Cairo Robot Kit" |
| pathway | **theme** | `intro`, "Intro to Cairo Robot Kit" (Theme 1) |
| project | **mission** | `e1-hello-robot`, "Hello, Robot!" |

Learners first **choose a robot**, then **choose a theme**, then solve the theme's
**missions** one by one. Finishing a theme opens the next one.

## Folder layout

```
content/
  CONTENT_FORMAT.md                     <- this file
  kits/
    cairo-robot-v1/
      kit.json                          <- the kit: name, tagline, pathway order, board, ports, modules
      pathways/
        intro/
          pathway.json                  <- the pathway: title, categories, project order, badges
          e1-hello-robot/
            project.json                <- project settings: category, time, concepts, steps, rewards
            en/                         <- English files
              intro.md                  <- project start page
              step-1.md ... step-5.md   <- one file per step
              upgrade.md                <- optional extra challenge after the last step
              quiz.json                 <- the "Reflect" quiz
            ar/                         <- Arabic files, same names as en/
            images/                     <- pictures and GIFs, shared by both languages
            starters/                   <- .cairo files learners open in the playground
```

Every file in `en/` must have a matching file in `ar/`. The build (and later
`npm run content:sync`) must fail if one is missing.

## Web addresses

| Address | Page |
| --- | --- |
| `/en/learn` | "Choose your robot": one card per kit |
| `/en/learn/cairo-robot-v1` | "Choose a theme": the current theme in a big card, then a list of the others |
| `/en/learn/cairo-robot-v1/intro` | One theme's missions, as a trail |
| `/en/learn/cairo-robot-v1/intro/e1-hello-robot` | A mission's start page (`intro.md`) |
| `.../e1-hello-robot/step-1`, `/upgrade`, `/quiz` | Steps, the Upgrade challenge, the quiz |

Arabic pages are the same with `/ar` at the start. A mission's address must use the
pathway it belongs to; any other pathway shows "not found".

## Order and unlocking

**Themes (pathways):**
- Themes come in the order `kit.json` → `pathways` lists them: the first is Theme 1.
- Theme 1 is always open. Each next theme opens when **every** mission in the theme
  before it is finished. While a theme still has "Coming soon" missions, it can't be
  finished, so the theme after it stays locked.
- After the real themes, the "Choose a theme" list shows 2 "New theme · Coming soon"
  rows (set in `src/app/[locale]/learn/[kit]/page.tsx`).

**Missions (projects), inside one theme:**
- Missions come in the order the theme's `pathway.json` lists its categories and
  projects.
- The first mission of an open theme is open. Each next mission opens when the one
  before it is **finished**: every step marked "I did it!" and its quiz passed. The
  Upgrade challenge is an optional bonus.
- In a locked theme every mission shows as locked, except missions already finished.
- Projects listed in `pathway.json` without a folder yet show as "Coming soon".
- Every project id must be unique across **all** kits and pathways, because saved
  progress uses the id alone. The build fails if an id is used twice.

Lesson pages themselves are never blocked: the locks only guide learners on the trails.

## How to add a theme

1. Make a folder `content/kits/<kit>/pathways/<theme-id>/`, for example
   `pathways/moving-robots/`. Use lowercase words joined by `-`.
2. Inside it, add a `pathway.json` (see the table below). Its `id` must be the folder
   name and its `kit` must be the kit's id.
3. Add the id to `kit.json` → `pathways`, in the place learners should meet it, for
   example `"pathways": ["intro", "moving-robots"]`.
4. Add mission folders inside the theme folder, as for any project. Missions you list
   in `pathway.json` but haven't written yet show as "Coming soon".
5. Run `npm run build`. It fails, with a message saying what to fix, if the folder and
   `kit.json` don't match, or if a title or summary is missing a language.

## pathway.json

| Field | Meaning |
| --- | --- |
| `id` | The pathway id, same as the folder name, e.g. `intro`. It appears in web addresses |
| `kit` | The id of the kit it belongs to, e.g. `cairo-robot-v1` |
| `title` | The theme's name in every language, shown on its card and missions page |
| `summary` | One or two short sentences in every language, shown on its card and missions page |
| `ages` | The age range, e.g. `10-12` |
| `categories` | `explore`, `design`, `invent` in order, each with a `title` in every language, its `projects` in order, and the `badge` earned for finishing it |

## kit.json

| Field | Meaning |
| --- | --- |
| `id` | The kit id, same as the folder name, e.g. `cairo-robot-v1`. It appears in web addresses |
| `name` | The kit's name in every language, shown on its card and on its theme and missions pages |
| `tagline` | One short line about the kit in every language, shown on its card and its "Choose a theme" page |
| `pathways` | The kit's pathway (theme) folders, in the order learners meet them |
| `playgroundUrl` | The playground shown beside each step |
| `playgroundBoard` | The board name to pick in the playground |
| `ports` | The kit's module ports |
| `builtIn` | Parts built into the kit, with names in every language |
| `modules` | Modules that plug into ports, with names in every language |

The build fails if `name` or `tagline` is missing a language, or if `pathways` doesn't
list exactly the folders in `pathways/`.

## project.json

| Field | Meaning |
| --- | --- |
| `id` | Project id, same as the folder name, e.g. `e1-hello-robot`. Unique across all kits |
| `order` | Position in the pathway (1, 2, 3 ...) |
| `category` | `explore`, `design` or `invent` |
| `minutes` | Estimated time to finish |
| `difficulty` | 1 (easiest) to 3 |
| `concepts` | Ids of concepts the project introduces |
| `modules` | Modules needed and the port each one uses |
| `steps` | Step file names in order, without `.md` |
| `hasUpgrade` | `true` if `upgrade.md` exists |
| `rewards` | XP and diamonds for steps, quiz and upgrade (moved to the database later) |
| `badgesOnComplete` | Badge ids awarded when the project is finished |
| `unlocks` | The project id that opens when this one is finished. Keep it matching the order in `pathway.json`: the site unlocks missions in that order (see "Order and unlocking") |

## Markdown files (intro, steps, upgrade)

Each file starts with a front matter header between `---` lines, then Markdown.

Front matter fields:

| Field | Used in | Meaning |
| --- | --- | --- |
| `title` | all | Title shown at the top |
| `summary` | intro | One-line description for the mission's card |
| `image` | all, optional | Main picture for the page or step (file in `images/`) |
| `starter` | step, optional | A `.cairo` file in `starters/`; show a "Download program" button |

Writing conventions the renderer must support:

- **Normal Markdown**: paragraphs, `###` sub-headings, numbered and bullet lists,
  bold, tables, and images `![alt text](images/file.png)` (paths relative to the project folder).
- **Inline code** (`` `LEDs Module` ``) is used for block names, button names and values
  the learner sees in the playground. Always render inline code **left-to-right** (`dir="ltr"`),
  including on Arabic pages, because the playground is in English.
- **Test it**: a paragraph starting with `**Test it:**` (English) or `**جرّب:**` (Arabic)
  is the step's check. Render it as a highlighted box near the "I did it!" button.
- **Not working?**: a `## Not working?` heading (English) or `## لا يعمل؟` (Arabic)
  starts the troubleshooting section. Everything after it, to the end of the file,
  goes into a collapsible panel that is closed by default.
- **Tip**: a paragraph starting with `**Tip:**` or `**نصيحة:**` can be shown as a small tip box.
- Images of block programs are screenshots from the playground in English. Show them
  left-to-right on both language pages. Never mirror pictures of the robot.
- **Arabic wording**: in lesson text, titles, quizzes and picture descriptions alike:
  - write "Cairo Robot" and "Cairo Robot Kit" as **روبوت كايرو**
    (not "روبوت القاهرة", and without "عُدّة");
  - write "Cairo Coding Playground" as **منصة كايرو للبرمجة**, with no English name
    in brackets. Later on the same page, the short form **منصة البرمجة** is fine;
  - write "your robot" as **الروبوت الخاص بك** (not "روبوتك"),
    e.g. "وصّل الروبوت الخاص بك بمنصة البرمجة";
  - keep block and button names in English, as inline code (see above).

## quiz.json

```json
{
  "questions": [
    {
      "id": "q1",
      "prompt": "Question text",
      "options": [
        { "id": "a", "text": "Option A" },
        { "id": "b", "text": "Option B" }
      ],
      "answer": "b",
      "explanation": "Shown after answering, right or wrong."
    }
  ]
}
```

Question and option ids are the same in `en/quiz.json` and `ar/quiz.json`; only the text differs.

## Starter files (.cairo)

A `.cairo` file is the Blockly XML that the Cairo Coding Playground saves with
**Save as Cairo Code file**. Learners download it and open it in the playground with
**Load Cairo Code file**.

## Images

`images/README.md` lists every picture a project needs and what it should show.
Until real photos exist, the renderer should show a neutral placeholder with the alt text.
