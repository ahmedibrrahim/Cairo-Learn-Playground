# CLAUDE.md — Cairo Learn Platform (learn.makesomestuff.org)

## What this project is
A gamified, bilingual (English + Arabic) learning platform for children aged 10–12 who
learn programming and hardware with the **Cairo Robot Kit** (ESP32-S3 robot car with
4 ports for modules: LEDs, servo, LDR, ultrasonic; built-in buzzer and two DC motors).
Learners study self-paced at home, with no mentor. Each lesson page embeds the
**Cairo Coding Playground** (code.makesomestuff.org) so they read a step and code it
in the same tab. Every mission is human-centred: learners meet a friend with a need,
then think, guess, build, test and reflect. Progress, XP, levels, badges and their
Maker Journal (a personal portfolio) are saved to their account.

The project will be published as open source. Write code that a newcomer can read.

## Who you are working with
Ahmed, the project owner, is **not a programmer/developer**. Always:
- Plan before coding. For anything bigger than a small fix, propose a short plan first.
- Work in **small steps**: one feature or fix at a time, each one testable on its own.
- After each change, explain **in simple words** what you changed, why, and
  **exactly how to test it** (which page to open, what to click, what should happen).
- Explain new concepts briefly the first time they appear (for example: server vs client
  component, Row Level Security, migration, environment variable).
- Ask before adding a new npm package, and say why it is needed. Prefer fewer dependencies.
- If something is risky or irreversible, stop and ask first.

## Tech stack
- **Next.js (App Router) + TypeScript** — the web app. Code lives in `src/`.
- **Tailwind CSS** — all styling, using only the brand tokens in `branding/BRAND-KIT.md` (section 12.2).
- **lucide-react** — icons.
- **next-intl** — English/Arabic routing (`/en/...`, `/ar/...`) and interface text.
- **MDX** — lesson content, stored as files in `content/`.
- **Supabase** — Auth (parent accounts), Postgres database, Storage. Use `@supabase/ssr`.
- **Vercel** — hosting, with a preview deployment for every branch.
- **canvas-confetti** + CSS animations — celebrations.

## Commands
- `npm run dev` — run the site locally at http://localhost:3000
- `npm run build` — production build (also catches type and content errors)
- `npm run lint` — ESLint
- `npm run content:sync` — copy the project/step index from `content/` into the
  Supabase `projects` and `steps` tables (to be created)
- `npx supabase migration new <name>` — create a new database migration file

## Project structure (target)
```
src/app/[locale]/        pages for /en and /ar
    learn/                       "Choose your robot" (one card per kit)
    learn/[kit]/                 "Choose a theme": the kit's pathways, as a trail
    learn/[kit]/[pathway]/       one theme's missions, as a trail that unlocks in order
    learn/[kit]/[pathway]/[project]/...   a mission: story, think, intro, steps, upgrade,
                                 checklist, reflect, quiz (think and checklist: Design, Invent)
    journal/                     the Maker Journal, shown to learners as "My Invention Lab": level,
                                 charts, badges and each mission's answers (opened from the level chip)
src/components/          React components (kits/, setup/, themes/, missions/, trail/, lesson/, story/,
                         think/, checklist/, reflect/, journal/, rewards/, ui/)
src/lib/progress/        learner progress and photos (browser-only for now) and theme/mission
                         unlock rules
src/lib/rewards/         XP amounts, levels and badges, worked out from the saved progress
src/lib/supabase/        Supabase clients (browser + server)
src/lib/content/         reading MDX lessons from content/
messages/en.json         English interface text
messages/ar.json         Arabic interface text
content/kits/<kit>/pathways/<pathway>/<project>/
    project.json         category, minutes, concepts, character, hasStory/hasThink/hasChecklist/
                         hasReflect, badges, unlocks
    en/intro.md, en/step-1.md ...   English lesson files (front matter + Markdown)
    en/story.json, en/think.json, en/checklist.json, en/reflect.json
                         story, Think cards, checklist, reflection
    ar/...                          the same files in Arabic
    images/  starters/   block pictures, story pictures and .cairo starter programs
docs/LEARNING-DESIGN.md  the learning approach, content files for it, and rewards
docs/DESIGN-MISSIONS.md  the Design missions D1–D2 and the parts built for them
docs/INVENT-MISSION.md   the Invent mission I1 and the parts it needs
supabase/migrations/     every database change, as SQL files
scripts/                 small Node scripts such as content:sync
```

## Languages and right-to-left (RTL)
- Every piece of interface text goes in **both** `messages/en.json` and `messages/ar.json`.
  Never hard-code visible text in components.
- Arabic pages set `lang="ar"` and `dir="rtl"`.
- Use Tailwind **logical** classes so layouts mirror automatically:
  `ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-`, `text-start`/`text-end`.
  **Never** use `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right`.
- Code blocks, block pictures and block names stay **left-to-right** in English, even on
  Arabic pages. Wrap them with `dir="ltr"`.
- Pictures of the robot turning left or right are **never** mirrored.
- Every lesson step must exist in both languages. `content:sync` and the build should
  fail if an Arabic file is missing.

## Brand and design
- The brand kit in `branding/` is the source of truth for every visual and wording
  decision. Detailed rules are in `.claude/rules/brand-ui.md`, which loads when you
  work on UI or content files.
- In short: Teal #00A99D brand, Ink #08282B header bands with the Cairo star lattice,
  Mist #F3F8F8 page background, one Coral moment per screen; white text only on
  Teal 700 or Coral 700; Space Grotesk / Inter / JetBrains Mono / IBM Plex Sans Arabic;
  rounded everywhere; a kind, short voice.
- If the brand kit disagrees with older code or framework defaults, the brand kit wins.
  Ask before changing anything in `branding/`.

## Security and data rules (very important — children's data)
- Parents own accounts. Children are **profiles** under a parent (nickname, avatar,
  4-digit PIN stored hashed). Never collect a child's email or real name.
- **Row Level Security is on for every table.** A parent can only read their own
  children's data. Write the RLS policy in the same migration that creates the table.
- XP, badges, step completions, journal entries and unlocks are written **only by Postgres
  functions** (for example `complete_step`, `submit_quiz`, `save_journal_entry`), called
  from server actions. The browser must never insert into `reward_ledger`,
  `step_completions`, `journal_entries` or `learner_badges` directly.
- The Supabase **service role key** is secret: only in server code and environment
  variables, never in client components, never in the repo, never in logs.
  Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` may be public.
- `.env.local` is never committed. Keep `.env.example` up to date with variable names only.
- No public profiles, no chat between learners, no public leaderboard.

## Database rules
- Every schema change is a migration file in `supabase/migrations/`. Never change the
  database by hand in the dashboard without a matching migration.
- Apply migrations to the **development** project (`cairo-learn-dev`) only.
  **Never** run commands against the production project (`cairo-learn-prod`);
  Ahmed applies production migrations himself after testing.
- Reward amounts live in the `reward_rules` table, not in code.
  Until Supabase is connected, they are constants in `src/lib/rewards/rules.ts`
  (one place, so they are easy to move).

## Embedded playground
- Lesson pages show steps on one side and the playground in an iframe on the other
  (tabs on small screens).
- The iframe loads `https://code.makesomestuff.org` and **must** have:
  `allow="local-network-access; local-network; loopback-network"`
  so the playground can reach the Cairo Code Agent on the learner's computer.
- Do not modify the playground or the agent from this repo. A lesson-to-playground
  "bridge" (postMessage events) is planned for later; keep the lesson page and
  `activity_log` table easy to extend for it.

## Learning approach and rewards (summary)
- Full details: `docs/LEARNING-DESIGN.md` (rules in `.claude/rules/learning-design.md`
  load when you work on lessons, missions, progress or rewards).
- Every mission follows **Story → Think → Guess → Build → Test → Reflect**, with more
  thinking in each category: Explore = a story with a friend + guess cards + guided steps;
  Design = 4 Think cards (Who, Need, Idea, My guess) before a semi-guided build with hints,
  then a checklist;
  Invent = all 7 Think cards (5 before building, "Does it work?" and "Does it help?"
  inside the test steps), no block pictures, testing with a real person, then a
  checklist with a self-review rubric.
- Learners tap more than they type: text is optional and one short line.
- Rewards: XP and levels for steps, guesses, Think cards, reflections, fixing after a
  failed test, quizzes and upgrades; badges for categories and good habits (Good Guesser,
  Great Debugger, Deep Thinker...). A gentle weekly streak. **No diamonds, shop,
  leaderboards or comparisons.**
- The Maker Journal collects each learner's story answers, guesses, Think cards, photos,
  reflections and badges across all missions and kits.
- Learners mark steps done themselves with "I did it!" (until the bridge exists).

## Coding conventions
- TypeScript everywhere, no `any` unless explained.
- Server components by default; add `"use client"` only where interaction is needed.
- Small, well-named components and functions. Add short comments where the "why"
  is not obvious; Ahmed reads this code to learn.
- Accessible UI: real buttons and labels, keyboard friendly, good contrast,
  large tap targets for children.
- Keep pages fast: optimise images, avoid heavy libraries.

## Workflow
1. Work on a git branch, never directly on `main`.
2. After a change: run `npm run lint` and `npm run build`, test in the browser in
   **both** English and Arabic, then tell Ahmed what to check.
3. Ahmed commits with GitHub Desktop and tests the Vercel preview link before merging.
4. Do not run `git push`, deploy, or touch production unless Ahmed asks.

## Reference documents
The full plan lives in Ahmed's docs (architecture and learning pathway). Key facts:
pathway = 6 Explore projects (E1–E6), 2 Design (D1–D2), 1 Invent (I1);
target age 10–12; English first with an Arabic switch.
