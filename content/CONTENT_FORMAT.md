# Lesson content format

This file explains how lesson content is organised, so the platform can render it.
All lesson content lives in `content/`. Learners never see this file.

**How learners learn** (the story, guesses, reflection, XP, levels, badges and the
Maker Journal) is described in [docs/LEARNING-DESIGN.md](../docs/LEARNING-DESIGN.md).
This file only says which files hold it. If the two disagree, LEARNING-DESIGN.md wins.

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
      setup/                            <- the "Before you start" page (see below)
        setup.json                      <- the order of its parts, and the app to download
        en/  ar/                        <- one .md file per part, same names in both
        images/                         <- its pictures, with a README list
      pathways/
        intro/
          pathway.json                  <- the pathway: title, categories, project order, badges
          e1-hello-robot/
            project.json                <- project settings: category, time, concepts, friend, steps
            en/                         <- English files
              story.json                <- the friend and their need, before the intro (optional)
              think.json                <- the Think cards, after the story (Design and Invent)
              intro.md                  <- project start page
              step-1.md ... step-5.md   <- one file per step (a step may have a "guess")
              upgrade.md                <- optional extra challenge after the last step
              checklist.json            <- what the robot should do, ticked by the learner (Design and Invent)
              reflect.json              <- short reflection questions before the quiz (optional)
              quiz.json                 <- the quiz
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
| `/en/learn/cairo-robot-v1/before-you-start` | "Before you start": the set-up checklist. Add `#safety` (or another part's name) to open that part |
| `/en/learn/cairo-robot-v1/intro` | One theme's missions, as a trail |
| `/en/learn/cairo-robot-v1/intro/e1-hello-robot/story` | The friend's story (`story.json`). Missions with a story open here from the trail |
| `/en/learn/cairo-robot-v1/intro/d1-robot-performer/think` | The Think cards (`think.json`) of a Design or Invent mission, after the story (cards with `showIn` appear inside their step instead) |
| `/en/learn/cairo-robot-v1/intro/e1-hello-robot` | A mission's start page (`intro.md`) |
| `.../e1-hello-robot/step-1`, `/upgrade` | Steps and the Upgrade challenge |
| `.../d1-robot-performer/checklist` | The checklist (`checklist.json`) of a Design or Invent mission, after the Upgrade and before the reflection |
| `.../e1-hello-robot/reflect` | The reflection (`reflect.json`), just before the quiz |
| `.../e1-hello-robot/quiz` | The quiz |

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

**Pages, inside one mission** (a page is left out if the mission doesn't have its file):

story → Think cards → start page (`intro.md`) → steps → Upgrade → checklist → reflection → quiz

Lesson pages themselves are never blocked: the locks only guide learners on the trails.

## How to add a theme

1. Make a folder `content/kits/<kit>/pathways/<theme-id>/`, for example
   `pathways/moving-robots/`. Use lowercase words joined by `-`.
2. Inside it, add a `pathway.json` (see the table below). Its `id` must be the folder
   name and its `kit` must be the kit's id. The name `before-you-start` is taken: it is
   the address of the set-up page.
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
| `modules` | Modules that plug into ports: each has an `id`, its `port` number and a `name` in every language. "Before you start" draws its port map from this |

The build fails if `name` or `tagline` is missing a language, or if `pathways` doesn't
list exactly the folders in `pathways/`. It also fails if a module's `port` isn't in
`ports`, or if a mission uses a module in a different port from the one given here.

## The setup folder ("Before you start")

The page learners do once, with a grown-up, before the first mission. It gives no XP and
never blocks a mission. The ticks are saved in the learner's browser. A kit without a
`setup/` folder has no such page.

`setup.json`:

| Field | Meaning |
| --- | --- |
| `parts` | The parts in order: `gather`, `install`, `connect`, `ports`, `safety`. Each is a file, e.g. `en/gather.md` |
| `agent.version` | The Cairo Code Agent version to download, e.g. `1.0.1` |
| `agent.releasesUrl` | The app's releases page on GitHub |
| `agent.files` | The file name for `windows`, `macApple` and `macIntel`, with `{version}` where the number goes |

**When a new version of the app comes out,** change `agent.version`, then click the three
download buttons on the page to check that they work.

Each part is a Markdown file with a `title`, written like a step ("Test it" and "Not
working?" work too). Some parts have something extra that the page adds after the text:
the browser check in `gather`, the download buttons and the steps from `install-windows.md`
or `install-mac.md` in `install`, the playground button in `connect`, and the port map in
`ports`.

The build fails if a part is missing in a language.

## project.json

| Field | Meaning |
| --- | --- |
| `id` | Project id, same as the folder name, e.g. `e1-hello-robot`. Unique across all kits |
| `order` | Position in the pathway (1, 2, 3 ...) |
| `category` | `explore`, `design` or `invent` |
| `minutes` | Estimated time to finish |
| `difficulty` | 1 (easiest) to 3 |
| `concepts` | Ids of concepts the project introduces |
| `modules` | Modules needed and the port each one uses. Both must be listed in `kit.json` |
| `builtIn` | Optional. Parts already inside the robot that the mission uses, e.g. `["motors", "buzzer"]`. The ids come from `kit.json` → `builtIn` |
| `character` | Optional. The id of the friend the mission helps, e.g. `laila`. Must match `story.json` → `character.id` |
| `steps` | Step file names in order, without `.md` |
| `hasStory` | `true` if `story.json` exists (in every language). Explore missions need one |
| `hasReflect` | `true` if `reflect.json` exists (in every language). Every category needs one |
| `hasThink` | `true` if `think.json` exists (in every language). Design and Invent missions need one |
| `hasChecklist` | `true` if `checklist.json` exists (in every language). Design and Invent missions need one |
| `hasUpgrade` | `true` if `upgrade.md` exists |
| `badgesOnComplete` | Badge ids awarded when the project is finished, e.g. `first-light` |
| `unlocks` | The project id that opens when this one is finished. Keep it matching the order in `pathway.json`: the site unlocks missions in that order (see "Order and unlocking") |

There is no `rewards` field: XP amounts are the same for every mission
(LEARNING-DESIGN.md section 6). There are no diamonds.

The build fails if a `has...` switch is `true` but its file is missing in a language,
or if the file exists but its switch isn't `true` (it would never be shown). It also fails
if the mission uses a module, port or built-in part that `kit.json` doesn't list.

## Markdown files (intro, steps, upgrade)

Each file starts with a front matter header between `---` lines, then Markdown.

Front matter fields:

| Field | Used in | Meaning |
| --- | --- | --- |
| `title` | all | Title shown at the top |
| `summary` | intro | One-line description for the mission's card |
| `image` | all, optional | Main picture for the page or step (file in `images/`) |
| `starter` | step, optional | A `.cairo` file in `starters/`; show a "Download program" button |
| `guess` | step, optional | A "My guess" card shown at the top of the step (see below) |

**The `guess` block** (Explore steps, before an upload). It is the only indented part
of a front matter header: a `prompt`, then 2 to 4 `options`, each on a `- ` line:

```yaml
guess:
  prompt: "Before you upload: what do you think the light will do?"
  options:
    - Turn on and stay on
    - Blink once, then stop
    - Blink again and again
```

There is no right answer to store: the robot shows what happens. After "I did it!" the
learner is asked "Was your guess right?". The Arabic file must have a `guess` too, with
the same number of options, in the same order.

Writing conventions the renderer must support:

- **Normal Markdown**: paragraphs, `###` sub-headings, numbered and bullet lists,
  bold, tables, and images `![alt text](images/file.png)` (paths relative to the project folder).
- **Inline code** (`` `LEDs Module` ``) is used for block names, button names and values
  the learner sees in the playground. Always render inline code **left-to-right** (`dir="ltr"`),
  including on Arabic pages, because the playground is in English.
- **Test it**: a paragraph starting with `**Test it:**` (English) or `**جرّب:**` (Arabic)
  is the step's check. Render it as a highlighted box near the "I did it!" button.
  A bullet list right after it goes in the box too.
- **Hint** (Design and Invent steps): every `## Hint` heading (English) or `## تلميح` (Arabic)
  starts one hint; its text runs to the next `##` heading. Hints come after the "Test it"
  paragraph and before `## Not working?`. They open one at a time ("Need a hint? (1 of 3)").
  Both languages need the same number of hints. Explore steps don't use them.
- **Not working?**: a `## Not working?` heading (English) or `## لا يعمل؟` (Arabic)
  starts the troubleshooting section. Everything after it, to the end of the file,
  goes into a collapsible panel that is closed by default.
- **Tip**: a paragraph starting with `**Tip:**` or `**نصيحة:**` can be shown as a small tip box.
- **Links**: `[Before you start](/learn/cairo-robot-v1/before-you-start)`. For a page of this
  site, start with `/learn`, without `/en` or `/ar`: the link keeps the learner's language and
  opens in the same tab. Links to other sites (`https://...`) open in a new tab.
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

## story.json

The friend and their need, shown before the mission intro (LEARNING-DESIGN.md 5.1).

```json
{
  "character": { "id": "laila", "name": "Laila", "avatar": "char-laila.png" },
  "cards": [
    { "text": "Meet Laila. She is 11 and loves the sea.", "image": "e1-story-1.png" }
  ],
  "question": {
    "prompt": "How should a lighthouse say hello?",
    "options": ["Blink on and off", "Stay on all the time", "Change colours"],
    "response": "All great ideas! Let's find out which one works best."
  },
  "mission": "Help Laila turn her robot into a tiny lighthouse."
}
```

| Field | Meaning |
| --- | --- |
| `character` | The friend: `id` (same in every language), `name` and `avatar` (a picture in `images/`) |
| `cards` | One card per screen: `text` and an optional `image` from `images/`. Keep each text to one or two short sentences |
| `question` | One tap question: `prompt`, 2 to 4 `options`, and the friend's `response` after any answer. No answer is wrong |
| `mission` | The mission in one line, shown with the "Let's build!" button ("Let's plan!" when Think cards come next) |

Every language must have the same friend id, the same number of cards and the same
number of options, in the same order (the learner's answer is saved by its position).

## think.json

The Think cards of a Design or Invent mission, so learners think before they build
(LEARNING-DESIGN.md sections 4 and 5.3). Explore missions don't have one.

```json
{
  "cards": [
    { "id": "who", "type": "choice", "prompt": "Who is your show for?",
      "options": ["Baby Yassin's Sebou' guests", "Teta Samira's Eid visitors"], "allowText": true },
    { "id": "idea", "type": "text", "prompt": "My show idea, and why", "maxChars": 80, "allowPhoto": true }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `id` | Which card it is. Design missions need `who`, `need`, `idea` and `guess`. Invent missions need all seven: those four plus `test-plan`, `fit` and `helps`, which only Invent missions use |
| `type` | `choice` (tap one), `text` (one short line) or `ask` (only the `helps` card of an Invent mission: the learner records what their real person said, as a tap rating plus one short line). Any card can take a photo with `allowPhoto` |
| `prompt` | The question |
| `options` | 2 to 4 choices, for `choice` and `ask` |
| `allowText` | `true` if a `choice` or `ask` card also lets the learner write one short line |
| `textPrompt` | Optional. The label of that short line, e.g. "What did they say?". Without it, the line is labelled "In my own words (optional)" |
| `maxChars` | The longest line: up to 80 in Design (also used when it is left out), up to 150 in Invent |
| `allowPhoto` | `true` if the learner may add a photo, such as a paper sketch. A photo alone counts as an answer. Photos are saved only in the learner's browser and are never uploaded |
| `showIn` | Invent only. A step id from `project.json` → `steps`, e.g. `"step-3"`. The card is shown **inside that step**, under the "Test it" box, instead of on the Think cards page. It is the same card and the same saved answer. `fit` and `helps` need it; a step can show only one card |

Every language must have the same cards, types and number of options, in the same order
(a tapped answer is saved by its position), and the same `showIn` steps. No answer is
wrong, and any card can be skipped.

An Invent example, for a card shown inside step 4:

```json
{ "id": "helps", "type": "ask", "showIn": "step-4", "prompt": "Does it help? Ask them!",
  "options": ["It helps a lot", "It helps a bit", "Not yet"],
  "allowText": true, "textPrompt": "What did they say?", "maxChars": 150, "allowPhoto": true }
```

The build fails if a card uses `ask`, `showIn`, `test-plan`, `fit` or `helps` outside an
Invent mission, if a `showIn` step doesn't exist, or if two cards use the same step.

## checklist.json

What the finished robot should do, in a Design or Invent mission (LEARNING-DESIGN.md 5.5).
Learners tick each item themselves. Ticking them all earns XP, but the next page is always open.

```json
{
  "items": [
    { "id": "time", "text": "My show lasts 30 to 60 seconds and runs from start to end without help." }
  ],
  "photo": { "prompt": "Add a photo of your robot in its costume (optional)", "optional": true }
}
```

| Field | Meaning |
| --- | --- |
| `items` | One line per requirement, each with an `id` (unique in the file) and a `text`, written as the learner would say it ("My robot ...") |
| `photo` | Optional. The `prompt` that invites the learner to add one photo. `optional` is always `true`: a photo is never required. It is saved only in the learner's browser |
| `rubric` | Optional, Invent only. A self-review shown under the items (see below) |

Every language must have the same item ids, in the same order.

**The rubric** (Invent): the learner rates their own work on a few criteria, one tap each.
It is never marked, never required and earns no XP; it goes to My Invention Lab.

```json
"rubric": {
  "prompt": "Now check your own work. Be honest: this is just for you.",
  "levels": ["Getting there", "Done", "Above and beyond"],
  "criteria": [
    { "id": "helps", "name": "It helps my person",
      "levels": ["The idea is a little linked to my person", "It clearly helps my person",
                 "My person says it helps, and used it more than once"] }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `prompt` | The line above the criteria |
| `levels` | The names of the levels, shown as tap buttons: 2 to 4, usually 3 |
| `criteria` | Each has an `id` (unique in the rubric), a `name`, and `levels`: one description per level, in the same order. The chosen level's description is shown under the buttons |

Every language must have the same criterion ids and the same number of levels, in the
same order. The build fails if a criterion has more or fewer `levels` than the rubric.

## reflect.json

A few short questions after everything else in the mission, just before the quiz
(LEARNING-DESIGN.md 5.4).

```json
{
  "questions": [
    { "id": "feel", "type": "emoji", "prompt": "How did this mission feel?", "options": ["😄", "🙂", "😕"] },
    { "id": "helped", "type": "choice", "prompt": "Did your robot help Laila?", "options": ["Yes!", "Almost", "Not yet"] },
    { "id": "next", "type": "text", "prompt": "One thing you'd add next time (optional)", "maxChars": 80, "optional": true }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `id` | A short id, unique in the file and the same in every language |
| `type` | `emoji` (big emoji buttons), `choice` (tap one) or `text` (one short line) |
| `prompt` | The question |
| `options` | 2 to 4 choices, for `emoji` and `choice` |
| `maxChars` | For `text`: the longest answer, 80 in Explore and Design |
| `optional` | `true` to show "Skip for now" |

Every language must have the same questions, types and number of options, in the same
order. There are no right or wrong answers here: the quiz is the only place with those.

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

Learners pass with two thirds of the answers right, rounded up: 2 of 3, or 3 of 4.
Question and option ids are the same in `en/quiz.json` and `ar/quiz.json`; only the text differs.
Put the options in the same order in both, and mix where the right answer is, so it
isn't always the first one.

## Starter files (.cairo)

A `.cairo` file is the Blockly XML that the Cairo Coding Playground saves with
**Save as Cairo Code file**. Learners download it and open it in the playground with
**Load Cairo Code file**.

## Images

`images/README.md` lists every picture a project needs and what it should show.
Until real photos exist, the renderer should show a neutral placeholder with the alt text.
