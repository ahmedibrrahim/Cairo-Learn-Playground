# Lesson content format

This file explains how lesson content is organised, so the platform can render it.
All lesson content lives in `content/`. Learners never see this file.

**Words:** in these files a kit's lessons are called **projects**. Learners see things
differently, like in a game: they first **choose a robot** (a kit), then pick one of its
**missions** (projects). The interface text says "robot" and "mission"; folder and field
names keep "kit" and "project".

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
| `/en/learn/cairo-robot-v1` | The kit's missions, as a trail |
| `/en/learn/cairo-robot-v1/e1-hello-robot` | A mission's start page (`intro.md`) |
| `.../e1-hello-robot/step-1`, `/upgrade`, `/quiz` | Steps, the Upgrade challenge, the quiz |

Arabic pages are the same with `/ar` at the start.

## Mission order and unlocking

- The order of a kit's missions comes from the files: the pathways in the order
  `kit.json` lists them, then each pathway's categories and projects in the order
  `pathway.json` lists them.
- The first mission is always open. Each next mission opens when the one before it is
  **finished**: every step marked "I did it!" and its quiz passed. The Upgrade challenge
  is an optional bonus.
- Projects listed in `pathway.json` without a folder yet show as "Coming soon".
- Every project id must be unique across **all** kits, because saved progress uses the
  id alone. The build fails if an id is used twice.

## kit.json

| Field | Meaning |
| --- | --- |
| `id` | The kit id, same as the folder name, e.g. `cairo-robot-v1`. It appears in web addresses |
| `name` | The kit's name in every language, shown on its card and missions page |
| `tagline` | One short line about the kit in every language, shown on its card |
| `pathways` | The kit's pathway folders, in the order learners meet them |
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
| `unlocks` | The project id that opens when this one is finished. Keep it matching the order in `pathway.json`: the site unlocks missions in that order (see "Mission order and unlocking") |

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
