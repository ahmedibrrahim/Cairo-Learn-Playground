# Invent mission I1 — brief for building

This brief explains the Invent mission of the "Intro to Cairo Robot Kit" theme and the new
parts the platform needs for it. The lesson files are in
`content/kits/cairo-robot-v1/pathways/intro/i1-robot-for-a-real-need/`. They follow
`content/CONTENT_FORMAT.md` and `docs/LEARNING-DESIGN.md` (sections 4, 5.3, 5.5, 5.6, 5.8
and 6 matter here). Most of what Invent needs is already built for Design: this brief lists
only what is new.

## How Invent differs from Design

| | Design (D1–D2) | Invent (I1) |
| --- | --- | --- |
| Story | A family member sets up a situation; the learner picks one of 3 people | **Engineer Hoda** (Mama's colleague) explains how inventors work. The learner finds a **real person they know** and asks them 3 questions |
| Think cards | 4 cards, all before building | **7 cards**: 5 before building (who, need, idea, test-plan, guess), then `fit` inside step 3 and `helps` inside step 4 |
| Steps | Plan → Build → Code → Test → Make it yours (5) | **Plan → Prototype (body) → Prototype (rules) → Test with your person → Improve → Share** (6) |
| Help while building | Partial starter, hints with blocks | **No block pictures and no starter.** Hints only point back to the mission and step where the learner learned it (real links) |
| After the steps | Upgrade → checklist → reflection → quiz | Upgrade (stretch goals) → checklist **+ self-review rubric** → reflection → quiz (3 questions) |
| Text | 1 short line per card (80 characters) | Up to 150 characters, still optional; photos encouraged |

The story recaps every friend of the theme (Laila, Teta Samira, Omar, Khalto Mona,
Amm Fathy, Khalo Khaled, Mama, Malak), so the theme ends as one connected story.

## The mission

| # | Mission (folder) | Story by (relationship) | Situation | Modules and ports |
| --- | --- | --- | --- | --- |
| I1 | `i1-robot-for-a-real-need` | Engineer Hoda (Mama's colleague) | "I never start with the machine. I start with a person." The learner invents for someone they know | Any: LEDs → 1, ultrasonic → 2, LDR → 3, servo → 4, motors and buzzer built in |

The folder has, in `en/` and `ar/`: `story.json`, `think.json`, `intro.md`, `step-1.md` to
`step-6.md` (with `## Hint` sections), `upgrade.md`, `checklist.json`, `reflect.json`,
`quiz.json`. Plus `project.json` and `images/README.md`. There is no `starters/` folder.

## What the platform needs to build

Work in this order, one commit each. The content already passes every current check except
the new `ask` card type, so step 1 makes the build pass.

1. **Content rules** (nothing changes on screen). In `src/lib/content/types.ts`,
   `validate.ts` and `content/CONTENT_FORMAT.md`:
   - `ThinkCard.type` gets `"ask"`: like `choice` (2 to 4 options, here a rating) plus one
     line for what the person said. Only allowed in Invent missions, and only with the id
     `helps`.
   - New optional `ThinkCard.showIn`: a step id from `project.json` → `steps`, e.g.
     `"step-3"`. The card is shown **inside that step**, not on the Think page. The build
     fails if the step doesn't exist, if two cards use the same step, or if `showIn` is
     used outside Invent.
   - New optional `ThinkCard.textPrompt`: the label of the short line (e.g. "What did they
     say?"). Without it, the line keeps today's label ("In my own words (optional)").
   - Invent missions need all 7 card ids (`who`, `need`, `idea`, `test-plan`, `guess`,
     `fit`, `helps`), and `fit` and `helps` must have `showIn`.
   - New optional `Checklist.rubric`: `{ prompt, levels: [3 names], criteria: [{ id, name,
     levels: [3 descriptions] }] }`. Same ids and counts in every language; every
     criterion has exactly as many `levels` as the rubric. Only allowed in Invent.
   - Add `showIn`, `textPrompt` and `rubric` to the shapes compared between languages.
2. **Think page for Invent**: show only the cards **without** `showIn` ("Card 1 of 5").
   For Invent the intro line says: "Talk to your person first, using Hoda's three
   questions. Then answer the cards. You can change them any time." "My plan" lists all 7:
   the two later cards show "You'll answer this in step 3" / "in step 4" with a link to
   that step until they are answered.
3. **A Think card inside a step**: on a step whose id a card's `showIn` names, show that
   card directly under the "Test it" box, above the hints. It saves to the same answer as
   on the Think page (`progress.think[cardId]`), earns the same 10 XP once, and never
   blocks "I did it!". The `ask` card shows its rating buttons, the `textPrompt` line, and
   an optional photo (slot `think-helps`; ask the learner to take one only if the person
   says yes). The "My plan" box on Invent steps shows the 5 plan cards only.
4. **Feedback reward and Helper badge**: tapping a rating on an Invent `helps` card earns
   `XP.inventFeedback` (40) once, on top of the 10 for the card. The **Helper** badge
   (`src/lib/rewards/badges.ts`, today `() => false`) is earned when any Invent mission's
   `helps` card has a rating. Deep Thinker already works: it needs all 7 cards.
5. **Checklist page for Invent**: the title says "Invent checklist" (Arabic: «قائمة تحقّق
   الاختراع»). Ticking every item earns the same 40 XP as in Design (rename
   `XP.designChecklist` to `XP.checklistComplete`). Under the items, show the **rubric**:
   its prompt, then one row per criterion with 3 tap buttons (the level names), and the
   chosen level's description under the row. One tap per criterion, changeable, no XP,
   never required. Save as `progress.checklist.rubric: Record<criterionId, levelIndex>`.
6. **Finishing the theme**: I1 opens after D2 (already in `d2-robot-pet/project.json`).
   Finishing I1 gives the **Inventor** badge and finishes the whole theme. On I1's quiz
   result, after "You passed!", show a "Theme complete!" message: "You finished Intro to
   Cairo Robot Kit, from your first blinking light to a real invention. New themes are
   coming soon." Remove "Coming soon" from I1 on the trail. Keep it gentle: no ranking,
   and the reduced-motion rules for celebrations still apply.
7. **My Invention Lab**: I1's card shows the person (`who`), the plan, "Does it work?",
   "Does it help?" with what the person said, the ticked items, the rubric, and up to three
   photos (`think-idea`, `think-helps`, `checklist`).

Add every new interface text to both `messages/en.json` and `messages/ar.json`.

## Not in this mission yet

- **Showcase page.** The pathway plan mentions a gallery of learners' builds. It needs
  accounts, a parent's permission and moderation, so it waits for Supabase. Step 6 asks
  learners to share their story offline (family, class) and keeps the photo in the
  browser.
- **Recording videos in the platform.** Step 6 suggests a video filmed on a grown-up's
  phone; the platform stores nothing but the photos it already handles.

## Privacy

I1 is the first mission where learners may photograph **another person**. Photos stay in
the learner's browser, are made smaller and lose hidden details, exactly like Design
photos. The lessons tell learners to ask before taking or showing a photo of someone.
Never upload them, never show them outside My Invention Lab.

## Checks before calling it done

- `npm run lint` and `npm run build` pass. The build fails on purpose if you remove an
  Arabic file, rename a `showIn` step, or give a rubric criterion only 2 levels.
- In `/en` and `/ar`: the trail opens I1 after D2's quiz; story (5 cards) → Think (5 cards)
  → intro → steps 1–6 → Upgrade → checklist with rubric → reflection → quiz.
- Step 3 shows "Does it work?", step 4 shows "Does it help? Ask them!" with "What did they
  say?" and a photo button; both answers also appear in "My plan".
- Rating the `helps` card adds 50 XP (10 + 40) once and shows the Helper badge; answering
  all 7 cards shows Deep Thinker.
- Every hint link opens the right step of an earlier mission in the same language.
- Passing I1's quiz shows the Inventor badge and "Theme complete!".

## Words used in the lessons

Same as the rest of the theme: **My Invention Lab** (مختبر اختراعاتي), **Think cards**
(بطاقات التفكير), **My plan** (خطتي), **I did it!** (أنجزتها!), **I fixed it!** (أصلحتها!),
and the Arabic wording rules in CONTENT_FORMAT.md (روبوت كايرو, منصة كايرو للبرمجة,
الروبوت الخاص بك). Engineer Hoda is «المهندسة هدى». Block and button names stay in English
as inline code.
