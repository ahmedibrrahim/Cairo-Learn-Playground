# Learning design — Cairo Learn

This is the source of truth for **how learners learn** on the platform: the human-centred
approach, the thinking moments in every mission, the content files that hold them, and
the rewards system. `content/CONTENT_FORMAT.md` describes file layout; this file describes
the learning experience those files create. If they disagree, this file wins.

## 1. The idea in one paragraph

Every mission starts with **a person and a need**, not a gadget. Learners meet a friend
with an interest or a problem, then **think, guess, build, test and reflect**. The amount
of thinking grows across the three categories: Explore is mostly guided building inside a
story, Design adds a short plan, and Invent asks the learner to think the whole project
through. Learners tap more than they type, and every thinking moment earns rewards, so
thinking feels like part of the game, not homework.

The loop used everywhere: **Story → Think → Guess → Build → Test → Reflect.**
A failed test is a step, not a mistake.

## 2. The three categories (same structure, different weights)

| | Explore | Design | Invent |
| --- | --- | --- | --- |
| **Story / context** | A friend and a fun context, 3–4 story cards + 1 tap question | A friend with a need; the learner picks one of 2–3 friends | A real person the learner knows (family, neighbour, classmate) |
| **Think before building** | One tap question in the story | 4 Think cards: Who · Need · Idea · My guess | 7 Think cards: the full set (section 4) |
| **Guess** | 1–2 "My guess" cards inside steps, before an upload | "My guess" is one of the Think cards | "My guess" is one of the Think cards |
| **Build** | Fully guided steps with complete block pictures | Semi-guided phases, partial starters, hints | Brief + checklist only |
| **Test** | "Test it" in each step | "Test it" in each step + the checklist | Test result + "Does it help?" asked to the real person |
| **Reflect** | 2 tap questions + 1 optional short line | "Did it help?", in the mission's own words (this also looks back at the guess) + "What would you change?" | Feedback from the person + one improvement made |
| **Writing** | None required | Optional, up to 1 short line per card | Up to 3 short answers + photos |

**Explore example:** "Meet Mostafa. He loves biology and wants a butterfly that lights up
at night. Let's build its glowing wings with an LED!" The concept (LED output, delays) is
learned while helping Mostafa.

## 3. Writing rules (keep it fun, never homework)

- **Tap first.** Every Think, Guess and Reflect card offers 2–4 tappable choices.
  Free text is optional unless the card says otherwise (Invent only).
- **Short text only.** A text answer is one line: max 80 characters in Explore and Design,
  max 150 in Invent. Show a friendly counter, never an error.
- **Photos instead of words.** Design and Invent cards may ask for a photo of a paper
  sketch or the build (optional in Design, encouraged in Invent). A photo alone counts as an
  answer. Photos are made smaller, lose hidden details such as the place they were taken,
  and stay in the learner's browser: nothing is uploaded.
- **No wrong answers in thinking cards.** Story questions, guesses and Think cards are
  never marked wrong. Quizzes are the only place with right and wrong answers.
- **One question per screen**, large buttons, a progress dot row, and a "Skip for now"
  link on optional cards (skipping earns no XP but never blocks the learner).
- Characters talk in the brand voice (BRAND-KIT section 8): short, kind, "you".

## 4. The Think cards

| Card id | Prompt (English) | Explore | Design | Invent |
| --- | --- | --- | --- | --- |
| `who` | Who is it for? | (in story) | ✓ | ✓ |
| `need` | What do they need? | (in story) | ✓ | ✓ |
| `idea` | My idea, and why | | ✓ | ✓ |
| `test-plan` | How will I test it? | | | ✓ |
| `guess` | My guess: what will happen? | (in steps) | ✓ | ✓ |
| `fit` | Does it work? If not, what happened? | (Test it) | (checklist) | ✓ |
| `helps` | Does it help? Ask them! | (reflect) | (reflect) | ✓ |

In Invent, `fit` and `helps` can only be answered once the robot exists, so they are shown
**inside the steps** where they happen (`showIn`, section 5.3): `fit` after the learner's own
test, `helps` after the test with the real person. The other five come before building.

## 5. Content files

These files sit next to the existing ones in each mission folder, with one copy per
language in `en/` and `ar/` (same ids, different text). All are optional except where a
category needs them (Explore → `story.json` and `reflect.json`; Design → also
`think.json` and `checklist.json`, plus hints in the steps; Invent → full `think.json`
and `checklist.json`).

**`project.json` additions:** `character` (the friend's id), `hasStory`, `hasReflect`, and
`hasThink` (Design/Invent). The old per-mission `rewards` block is removed: XP values are
global (section 6), so every mission rewards the same actions the same way.

### 5.1 `story.json` (the context, shown before the intro/steps)

```json
{
  "character": { "id": "laila", "name": "Laila", "avatar": "char-laila.png" },
  "cards": [
    { "text": "Meet Laila. She is 11, lives in Alexandria and loves the sea.", "image": "e1-story-1.png" },
    { "text": "...", "image": "e1-story-2.png" }
  ],
  "question": {
    "prompt": "How should a lighthouse say hello?",
    "options": ["Blink on and off", "Stay on all the time", "Change colours"],
    "response": "All great ideas! Let's find out which one works best."
  },
  "mission": "Help Laila turn her robot into a tiny lighthouse."
}
```

Render as swipeable cards (one per screen, Next/Back, dots), then the tap question, then
the mission line with a "Let's build!" button that leads to the mission intro. In Design
missions the button says "Let's plan!" and leads to the Think cards.
Characters are reusable: their avatars live in `content/characters/` once there are several.

### 5.2 `guess` in a step's front matter (Explore)

```yaml
guess:
  prompt: "Before you upload: what do you think the light will do?"
  options:
    - Turn on and stay on
    - Blink once, then stop
    - Blink again and again
```

Show the guess card **before** the step's instructions are unlocked or before the Upload
line (render it at the top of the step). After the learner presses "I did it!", ask
**"Was your guess right?"** with three taps: "Yes!", "Not quite", "Something else happened".
Both answers go to the Maker Journal. There is no stored right answer: the robot shows it.

Design missions don't ask this: their guess is a Think card, "how will I know it works?", and
the reflection looks back at it, e.g. "Did your show make your audience happy?"

### 5.3 `think.json` (Design and Invent)

```json
{
  "cards": [
    { "id": "who", "type": "choice", "prompt": "Who is it for?",
      "options": ["Hana, who forgets to water her plants", "Omar, who is scared of the dark"],
      "allowText": true },
    { "id": "need", "type": "choice", "prompt": "What do they need?",
      "options": ["A reminder", "A friendly light", "A warning sound"], "allowText": true },
    { "id": "idea", "type": "text", "prompt": "My idea, and why", "maxChars": 80, "allowPhoto": true },
    { "id": "guess", "type": "choice", "prompt": "My guess: how will I know it works?",
      "options": ["It lights up when...", "It beeps when...", "It moves when..."], "allowText": true }
  ]
}
```

Card `type`: `choice` (tap one, optional extra line if `allowText`), `text` (one short
line, `maxChars`), `ask` (Invent `helps` card only: the learner records what the real
person said, as a tap rating + one line). There is no separate photo type: any card can
take a photo with `allowPhoto`.

Invent cards can also have:
- `showIn`: a step id, e.g. `"step-4"`. The card is shown inside that step, under the
  "Test it" box, instead of on the Think page. It is the same card and the same saved answer.
- `textPrompt`: the label of the short line, e.g. "What did they say?".

The cards **guide, they never lock**: every card can be skipped, and the build steps are
always open, like every other lesson page. An answer is a tap, a short line, a photo (if
`allowPhoto`), or any of them together. After the last card, "My plan" shows all the
answers, and the learner can change any of them at any time.

### 5.4 `reflect.json` (all categories, shown after the last step, before the quiz)

```json
{
  "questions": [
    { "id": "feel", "type": "emoji", "prompt": "How did this mission feel?", "options": ["😄", "🙂", "😕"] },
    { "id": "helped", "type": "choice", "prompt": "Did your robot help Laila?", "options": ["Yes!", "Almost", "Not yet"] },
    { "id": "next", "type": "text", "prompt": "One thing you'd add next time (optional)", "maxChars": 80, "optional": true }
  ]
}
```

### 5.5 `checklist.json` (Design and Invent, after the last step and the Upgrade, before the reflection)

Invent checklists also have a **rubric** for self-review (see the end of this section).

```json
{
  "items": [
    { "id": "time", "text": "My show lasts 30 to 60 seconds and runs from start to end without help." },
    { "id": "moves", "text": "My robot makes at least two different moves, like march and spin." }
  ],
  "photo": { "prompt": "Add a photo of your robot in its costume (optional)", "optional": true }
}
```

The learner ticks each requirement themselves (there is no automatic check yet) and can
add one photo. Ticking every item earns the "Design checklist complete" XP once;
un-ticking one takes it back. The checklist never blocks the reflection. The
ticks and the photo go to the Maker Journal. Same ids, same number of items and the same
order in every language. `project.json` switches it on with `hasChecklist: true`.

**Rubric (Invent only).** After the items, the learner rates their own work on a few
criteria, each with three levels ("Getting there", "Done", "Above and beyond"):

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

One tap per criterion, changeable, never required and never marked. It earns no XP: it is
for the learner's own eyes, and goes to the Maker Journal.

### 5.6 Hints in Design and Invent steps

Design steps are semi-guided: they don't give every block, but each step can have
**hints**. Invent steps have no block pictures at all: their hints only point back, with a
link, to the earlier mission and step where the learner learned the idea. In a step file, every `## Hint` heading (Arabic `## تلميح`) starts one hint;
its text runs to the next `##` heading. Hints come after the "Test it" paragraph and
**before** `## Not working?`.

Show hints closed, as "Need a hint? (1 of 3)". Opening one reveals only that hint and
offers the next. Opening hints never costs XP: asking for help is part of building.
Explore steps don't use hints (they give every block already).

### 5.7 Page order for Design missions

story → Think cards → intro → step-1 ... step-N → upgrade → checklist → reflect → quiz.
The Think cards come straight after the story, so learners think before they see the
build. On every Design step, show a small **"My plan"** box with the learner's Think card
answers (who, need, idea, guess), so they can design for their person while they build.
Its "Change my plan" link opens the Think cards and leads straight back to the same step,
so the learner keeps the blocks they were working on.

### 5.8 Page order for the Invent mission

story → Think cards (the 5 without `showIn`) → intro → step-1 ... step-6 (`fit` inside
step 3, `helps` inside step 4) → upgrade → checklist + rubric → reflect → quiz.
The steps follow the inventor's cycle: Plan → Prototype → Test with your person →
Improve → Share. "My plan" on each step shows the 5 planning cards.

## 6. Rewards (hybrid model)

Inspired by Kite's care for thinking, with light game elements for learners at home.

**Principles**
- Reward **thinking, testing, fixing and finishing**, never logging in or speed.
- No rankings, leaderboards, public scores or comparisons between learners. Progress is
  personal. (Leagues may come only after the bridge verifies robot actions, and only as
  an opt-in, small-group feature.)
- No diamonds, no shop, no currency.
- A failed test that the learner fixes earns **more** than getting it right first time.

**XP** (stored in the `reward_rules` table later; until then in code constants)

| Action | XP |
| --- | --- |
| Story question answered | 5 |
| Step done ("I did it!") | 20 |
| Guess made and checked ("Was your guess right?", any answer) | 10 |
| "I fixed it!" (step finished after opening "Not working?") | 15 |
| Think card answered (Design, Invent) | 10 each |
| Reflection finished | 20 |
| Quiz passed (first pass) | 30 |
| Upgrade challenge done | 30 |
| Checklist complete (Design, Invent) | 40 |
| Invent "Does it help?" feedback recorded (a rating on the `helps` card) | 40 |

Each action rewards once per mission step or card.

**Levels** (from total XP): 1 Spark (0) · 2 Tinkerer (100) · 3 Builder (250) ·
4 Fixer (450) · 5 Engineer (700) · 6 Innovator (1000) · 7 Master Maker (1400).
Show a level-up celebration (BRAND-KIT: level colour, max ~1.2 s, reduced-motion safe).

**Badges** (solid circle + white line icon, BRAND-KIT 3.4)

| Badge | Earned when |
| --- | --- |
| First Light | Finishing E1 |
| Explorer / Designer / Inventor | Finishing every mission in that category |
| Good Guesser | 10 guesses made and checked |
| Great Debugger | 5 "I fixed it!" moments |
| Deep Thinker | Answering every Think card in a Design or Invent mission (no skips) |
| Helper | Recording "Does it help?" feedback from a real person in Invent (a rating on the `helps` card) |

**Weekly streak:** learning on 2 or more days in a week; a missed week pauses it, never
resets it to zero, and it is never shown to anyone else.

## 7. Maker Journal (the learner's portfolio)

A page that collects, automatically and in order, everything the learner thought and made:
the friends they helped, story answers, guesses and whether they were right, Think cards,
sketch and build photos, what their real person said (Invent), their self-review rubric,
reflections, badges and finished missions. It grows across
missions, themes and future kits (the robot arm uses the same journal).

- Visible to the learner and their parent only. Private by default, never public.
- Later: a printable/shareable PDF version for school or science fairs.
- Until accounts exist, journal entries are kept in browser storage with the rest of the
  progress; once Supabase is added they move to a `journal_entries` table
  (learner, mission, step or card id, type: story | guess | guess-check | think | photo |
  reflect | fixed, value, created_at), written only by database functions.

## 8. Later: the bridge

When the playground bridge exists, a guess can be checked automatically against what the
robot reported, and "I fixed it!" can be confirmed by a failed upload followed by a
working one. Keep guess and fix events in the same shape so this needs no data changes.
