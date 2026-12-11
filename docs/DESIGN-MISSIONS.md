# Design missions D1–D2

This page explains the two Design missions of the "Intro to Cairo Robot Kit" theme and the
parts of the platform made for them, which are all built. The lesson files are in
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

## What the platform has for them

A learner goes through: story → Think cards → intro → 5 steps → Upgrade → checklist →
reflection → quiz. Nothing is ever locked inside a mission.

1. **Think cards page** (`.../d1-robot-performer/think`,
   `src/components/think/ThinkCards.tsx`): one card per screen, then "My plan" with every
   answer. Every card can be skipped. Each answered card earns its XP once; a photo alone
   counts on the `idea` card. Answering all four cards of one mission earns the
   **Deep Thinker** badge, announced on "My plan".
2. **"My plan" box** on every step (`src/components/lesson/MyPlanBox.tsx`): the learner's four
   answers. It is not on the Upgrade page. "Change my plan" leads straight back to the same
   step, because the playground closes if the learner goes too far away from it.
3. **Hints** (`src/components/lesson/HintCards.tsx`): each `## Hint` / `## تلميح` section is a
   closed card, "Need a hint? (1 of 3)". Opening one offers the next. Opened hints are not
   saved and never cost XP.
4. **Checklist page** (`.../checklist`, `src/components/checklist/DesignChecklist.tsx`): one
   tick box per item and one optional photo. Ticking every item earns 40 XP, and un-ticking
   one takes it back. The reflection is always open.
5. **Page order and validation** (`src/lib/content/lessonFlow.ts` and `validate.ts`): the
   build stops with a clear message if a switch and its file don't match, or if English and
   Arabic differ in ids, options, hints or checklist items.
6. **Unlocking**: D1 opens after E6, D2 after D1, and the **Designer** badge comes after D2's
   quiz. I1 (Invent) is still "Coming soon", so the theme can't be finished yet.
7. **Quiz**: 3 questions, and 2 right answers are enough to pass.
8. **Photos** (`src/lib/progress/photos.ts`): made smaller (1000 pixels on the longest side)
   and kept in the learner's browser, never uploaded. So a photo added on a phone doesn't
   appear on a laptop until accounts exist.
9. **My Invention Lab** shows the plan, the ticked items and both photos in each mission's card.

## Known dependency (same as E5 and E6)

D1 (step 3 hint) and D2 (behaviours) use `Buzzer: Play tone ... Hz for ... milliseconds`,
which still has to be added to the Cairo Coding Playground in its own repo. Until then, a
learner can't honestly tick D1's checklist item "the buzzer plays at least one sound".

## Words used in the lessons

The lessons use the platform's own words: **My Invention Lab** (مختبر اختراعاتي),
**Think cards** (بطاقات التفكير), **I fixed it!** (أصلحتها!), and the Arabic wording rules
in CONTENT_FORMAT.md (روبوت كايرو, منصة كايرو للبرمجة, الروبوت الخاص بك).
