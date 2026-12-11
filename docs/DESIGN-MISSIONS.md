# Design missions D1–D2 — brief for building

This brief explains the two Design missions of the "Intro to Cairo Robot Kit" theme and the
new parts the platform needs for them. The lesson files are in
`content/kits/cairo-robot-v1/pathways/intro/d1-robot-performer/` and `.../d2-robot-pet/`.
They follow `content/CONTENT_FORMAT.md` and `docs/LEARNING-DESIGN.md` (sections 5.3, 5.5,
5.6 and 5.7 are the ones that matter here).

## How Design differs from Explore

| | Explore (E1–E6) | Design (D1–D2) |
| --- | --- | --- |
| Story | One friend with one need | A family member sets up a situation; the learner chooses **who** the robot is for |
| Thinking | A story question + guess cards in steps | 4 **Think cards** right after the story: Who · Need · Idea · My guess |
| Steps | Every block given | **Plan → Build → Code → Test → Make it yours**, with hints that open one at a time |
| Starters | A finished program to compare | D1 has a partial starter (some My Blocks empty) |
| After the steps | Upgrade → reflection → quiz | Upgrade → **checklist** → reflection → quiz (3 questions) |

The people in the "Who is it for?" cards are friends from Explore (Teta Samira, Omar,
Amm Fathy) plus the new ones, so the theme feels like one connected neighbourhood.

## The two missions

| # | Mission (folder) | Story by (relationship) | Situation | The learner chooses to design for | Modules and ports |
| --- | --- | --- | --- | --- | --- |
| D1 | `d1-robot-performer` | Mama (mother) | Baby Yassin's Sebou' (Khalto Mona's new baby): every celebration needs a show | Baby Yassin's Sebou' guests · Teta Samira's Eid visitors · Omar's match night | LEDs → 1, servo → 4, motors and buzzer built in |
| D2 | `d2-robot-pet` | Malak (little sister) | She loves animals but is allergic to cats | Malak · Teta Samira (lonely afternoons) · Amm Fathy (a night guard) | Ultrasonic → 2, LDR → 3, LEDs → 1, servo → 4, motors and buzzer built in |

Each mission folder has, in `en/` and `ar/`: `story.json`, `think.json`, `intro.md`,
`step-1.md` to `step-5.md` (with `## Hint` sections), `upgrade.md`, `checklist.json`,
`reflect.json`, `quiz.json`. Plus `project.json`, `images/README.md`, and for D1
`starters/d1-show-starter.cairo`.

## What the platform needs to build

1. **Think cards page** (`.../d1-robot-performer/think`): after the story, before the intro.
   One card per screen, as in LEARNING-DESIGN.md 5.3: tap an option, or write one short line
   if `allowText` is true; the `idea` card is one line (max 80 characters) plus an optional
   photo. Every card can be skipped ("Skip for now"). Each answered card earns its XP once.
   Answering all four without skipping counts towards the **Deep Thinker** badge
   (`src/lib/rewards/badges.ts` already has a placeholder).
2. **"My plan" box** on every Design step: shows the learner's four Think answers.
3. **Hints**: render each `## Hint` / `## تلميح` section as a closed card,
   "Need a hint? (1 of 3)", opening one at a time (LEARNING-DESIGN.md 5.6). They sit before
   the "Not working?" panel.
4. **Checklist page** (`.../checklist`), after the Upgrade and before the reflection:
   tick boxes for each item, one optional photo, and the "Design checklist complete" XP when
   all are ticked (LEARNING-DESIGN.md 5.5). New `project.json` switch: `hasChecklist`.
5. **Page order and validation**: update `src/lib/content/lessonFlow.ts` and `validate.ts`
   for `think` and `checklist` (the same rules as `story.json`: the switch and the file must
   match, the same ids and option counts in every language). Update
   `content/CONTENT_FORMAT.md` and `src/lib/content/types.ts` to match.
6. **Unlocking**: D1 opens after E6, D2 after D1, and the Designer badge comes after D2.
   I1 (Invent) stays "Coming soon", so the theme can't be finished yet.
7. **Photos** from the Think `idea` card and the checklist are saved in the browser for now,
   like the rest of the progress, shown in My Invention Lab, and kept small
   (resize before saving).

## Known dependency (same as E5 and E6)

D1 (step 3 hint) and D2 (behaviours) use `Buzzer: Play tone ... Hz for ... milliseconds`,
which still has to be added to the Cairo Coding Playground in its own repo.

## Words used in the lessons

The lessons use the platform's own words: **My Invention Lab** (مختبر اختراعاتي),
**Think cards** (بطاقات التفكير), **I fixed it!** (أصلحتها!), and the Arabic wording rules
in CONTENT_FORMAT.md (روبوت كايرو, منصة كايرو للبرمجة, الروبوت الخاص بك).
