---
paths:
  - "content/**/*"
  - "src/components/lesson/**/*"
  - "src/components/think/**/*"
  - "src/components/checklist/**/*"
  - "src/components/missions/**/*"
  - "src/components/trail/**/*"
  - "src/components/themes/**/*"
  - "src/lib/progress/**/*"
  - "src/lib/content/**/*"
  - "src/app/**/learn/**/*"
  - "supabase/**/*"
---

# Learning design rules

- `docs/LEARNING-DESIGN.md` is the source of truth for the learning experience: the
  human-centred loop (Story → Think → Guess → Build → Test → Reflect), how much thinking
  each category has (Explore / Design / Invent), the content files `story.json`, `guess`
  front matter, `think.json`, `checklist.json` and `reflect.json`, the rewards (XP, levels,
  badges) and the Maker Journal. Read it before changing lessons, mission pages, progress
  or rewards. `docs/DESIGN-MISSIONS.md` explains the Design missions (D1–D2).
- Learners are 10–12: **tap first, type little.** Text answers are optional, one short line
  (80 characters; 150 in Invent). Thinking cards are never marked wrong.
- Every thinking moment earns XP and is saved to the Maker Journal.
- No diamonds, no shop, no currency, no leaderboards or comparisons between learners.
- Keep `content/CONTENT_FORMAT.md` and `src/lib/content/types.ts` in step with any new
  content file or field, and make the build fail with a clear message when an English
  file has no Arabic twin.
