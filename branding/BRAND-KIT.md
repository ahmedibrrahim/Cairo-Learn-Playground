# Make Some Stuff · Cairo Brand Kit

> **Version 1.0 · December 2026**
> Owner: Ahmed Ibrahim, Make Some Stuff (makesomestuff.org) · ahmed.ibrahim@makesomestuff.org
> Applies to: **Cairo Coding Playground** (code.makesomestuff.org), **Cairo Code Agent** (desktop app), **Cairo Learn Platform** (learn.makesomestuff.org), and any future Cairo product (robot arm kit, etc.).
> Source of truth: `css/cairo-theme.css` in github.com/ahmedibrrahim/Cairo-Code-Platform, and the UI pages in github.com/ahmedibrrahim/Cairo-Code-Agent.

---

## 0. Read this first (instructions for AI tools)

You are building UI for a Make Some Stuff "Cairo" product. Follow this file exactly.

1. **Use the tokens in section 12.** Never invent new hex colours, fonts, radii or shadows. If you need a colour that isn't listed, use a token's tint or ask.
2. **Rules marked MUST are hard rules.** SHOULD = strong default; break it only with a reason.
3. **The audience is children aged 10–12** learning at home without a teacher, plus their parents. Everything must be friendly, calm, readable and obvious.
4. **Every page is bilingual: English (LTR) and Arabic (RTL).** Build with logical CSS properties (section 4.4) from the start.
5. Values marked **(existing)** are already used in the Playground and Agent. Values marked **(new)** are additions for the Learn Platform (gamification, Arabic, status). They follow the same system.
6. If a rule here conflicts with a framework default (Tailwind, shadcn/ui, MUI…), **this file wins**.

---

## 1. The brand in one minute

**Who:** Make Some Stuff is an Egyptian maker-education brand. It builds open-source educational hardware (the Cairo Robot Kit, an ESP32-S3 robot car) and the free software to program it with blocks.

**Product family:**

| Product | What it is | Where |
|---|---|---|
| Cairo Robot Kit | The robot car kit (ESP32-S3, 2 motors, 4 sensor ports) | Physical product |
| Cairo Coding Playground | Block-based coding editor in the browser | code.makesomestuff.org |
| Cairo Code Agent | Desktop app that uploads programs from the browser to the robot | Windows / macOS / Linux |
| Cairo Learn Platform | Gamified lessons: progress, badges, levels, diamonds | learn.makesomestuff.org |

**Personality (5 words):** Friendly · Hands-on · Clear · Curious · Proud-of-Cairo.

**The vibe:** *A modern maker workshop at night in Cairo.* Deep-teal "ink" surfaces like a calm night sky, bright teal energy for anything interactive, one warm coral spark for the main action, a quiet geometric star lattice that nods to Cairo's Islamic patterns, and lots of clean white space so young learners never feel lost.

**It is NOT:** a toy-store rainbow, a dark "hacker" terminal, a corporate dashboard, or a cartoon overload. Playful through shape, motion and words, never through noise.

---

## 2. Logo

**File:** `assets/mss-logo-badge.png` (5000×5000, transparent background) plus `assets/mss-logo-834.png` and `assets/mss-logo-150.png`.

**What it is:** a solid **teal circle (#00A99D)** with a faint white grid (like a cutting mat). Inside, in **white line art with rounded strokes**: a friendly robot maker wearing safety goggles, with a soldering iron and a solder spool at a workbench. Two tall lines with diagonal tops frame the robot and form a hidden **"M"** (Make Some Stuff).

**Rules**
- MUST use the logo file as-is. Never redraw, recolour, stretch, rotate, outline, or add effects (shadows, glows, gradients).
- MUST keep clear space around it of at least **25% of the logo's diameter**.
- Minimum size: **32 px** on screen (favicons may use 16 px).
- Works on: white, Mist (#F3F8F8), and dark Ink (#08282B). On Ink, keep it as is (the teal circle carries it). Never place it on bright teal or coral, or on busy photos.
- The circle is part of the logo. Don't crop it into a square.
- Wordmark: next to the logo, write **"Make Some Stuff"** or the product name (e.g. **"Cairo Learn"**) in Space Grotesk 700 (section 4). There is no separate wordmark file.
- Header lockup (existing, as in the Playground): logo 36–40 px + product name in Space Grotesk 700, 18–20 px, white, on the Ink header band.

**The logo's drawing style is the brand's illustration style** (section 6.2).

---

## 3. Colour

### 3.1 Core palette (existing)

| Token | Hex | Name | Role |
|---|---|---|---|
| `--c-brand` | `#00A99D` | **Teal** | THE brand colour. Logo, highlights, icons, progress fills, focus rings, selected states, large illustrations. |
| `--c-brand-600` | `#008F85` | Teal 600 | Hover for teal surfaces |
| `--c-brand-700` | `#007A72` | Teal 700 | **Teal text and links on light backgrounds; primary button fill** |
| `--c-brand-800` | `#00665F` | Teal 800 **(new)** | Primary button hover/pressed; teal text on tinted teal backgrounds |
| `--c-brand-100` | `#D5F1EE` | Teal 100 | Selected/active backgrounds, focus-ring halo |
| `--c-brand-50` | `#EBF8F7` | Teal 50 | Hover backgrounds, soft panels, info boxes |
| `--c-ink` | `#08282B` | **Ink** | Headers, dark bands, dark mode base, strongest text on bright colours |
| `--c-ink-2` | `#0C3A3E` | Ink 2 | Dark cards, toasts and dialogs on dark |
| `--c-ink-3` | `#12504F` | Ink 3 | Icon colour on light UI, dark borders |
| `--c-accent` | `#FF6A3D` | **Coral** | The ONE main action/celebration accent. Use sparingly. |
| `--c-accent-600` | `#EA5528` | Coral 600 | Hover for coral surfaces |
| `--c-accent-700` | `#C8461C` | Coral 700 **(new)** | Coral button fill with white text (accessible) |
| `--c-accent-100` | `#FFE6DD` | Coral 100 | Soft coral background |

### 3.2 Neutrals (existing)

| Token | Hex | Role |
|---|---|---|
| `--c-bg` | `#F3F8F8` | **Mist**, the page background (a whisper of teal, never pure grey) |
| `--c-surface` | `#FFFFFF` | Cards, panels, inputs |
| `--c-border` | `#DAE6E5` | Default borders and dividers |
| `--c-border-strong` | `#C3D6D5` | Input borders, disabled icons |
| `--c-text` | `#10292B` | Body text (15:1 on white) |
| `--c-muted` | `#5A7274` | Secondary text, captions (5.1:1 on white) |

All neutrals are teal-tinted. MUST NOT use generic greys (#888, #ccc, Tailwind `gray-*`/`slate-*`).

### 3.3 Status colours (new, derived)

| State | Text / icon | Soft background | Pair contrast |
|---|---|---|---|
| Success | `#166534` | `#E7F6EC` | 6.4:1 |
| Warning | `#93370D` | `#FFF4E5` | 6.9:1 |
| Danger / error | `#B42318` | `#FDECEA` | 5.8:1 |
| Info | `#00665F` | `#EBF8F7` | 6.3:1 (info uses brand teal) |

Solid status fills (white text): success `#15803D` (5.0:1), danger `#D92D20` (4.8:1, existing), warning `#B54708` (5.4:1, existing).
Toast accent bars (existing, decorative only, never for text): success `#22C55E`, error `#EF4444`, info `#00A99D`.

### 3.4 Gamification colours (new, for the Learn Platform)

| Token | Hex | Use | Text on it |
|---|---|---|---|
| `--c-diamond` | `#4FE0D3` | Diamonds (the currency), gem icons | Ink `#08282B` (9.6:1) |
| `--c-diamond-deep` | `#00A99D` | Gem facets / gradient end | n/a |
| `--c-xp` | `#FFC24B` | Points, stars, "new" sparkles | Ink (9.7:1) |
| `--c-level` | `#6D4BC4` | Levels, level-up moments | White (6.1:1) |
| `--c-level-100` | `#EFEAFB` | Level chip background | `#5B3DB0` text (6.5:1) |
| `--c-streak` | `#FF6A3D` | Streaks / "on fire" (reuses Coral) | Ink (5.5:1) |
| `--c-locked` | `#C3D6D5` | Locked lessons, badges not earned yet | n/a (pair with a lock icon) |

Diamond gradient: `linear-gradient(135deg, #4FE0D3 0%, #00A99D 100%)`.
**Badges** (SHOULD): designed like the logo, a solid circle in a brand or gamification colour with a white line-art icon inside (rounded strokes). Locked badges = `--c-locked` circle + white lock icon, no colour.

### 3.5 Code & dark surfaces (existing)

Use for code snippets, console/output panels, and dark mode.

| Token | Hex | Use |
|---|---|---|
| `--code-bg` | `#0A2326` | Code block background |
| `--code-gutter` | `#08282B` | Line-number gutter |
| `--code-text` | `#DDEEEC` | Default code text |
| `--code-line-number` | `#5F8B8D` | Line numbers |
| `--code-active-line` | `#11393D` | Highlighted line |
| `--code-selection` | `#1D5C60` | Selection |
| `--code-cursor` | `#2DE3D3` | Cursor |
| `--code-keyword` | `#4FE0D3` | Keywords |
| `--code-string` | `#FFD479` | Strings |
| `--code-number` | `#FF9E7A` | Numbers, constants |
| `--code-function` | `#8EC5FF` | Function names |
| `--code-comment` | `#5E8B8E` | Comments |

### 3.6 Block category colours (existing, from the Playground)

When a lesson shows, names or draws a coding block, MUST use the same colour the Playground uses, so learners can match lesson ↔ editor.

| Built-in blocks | Hex | Cairo Robot blocks | Hex |
|---|---|---|---|
| Logic | `#5367D6` | Motors | `#00968B` |
| Loops | `#1E9E6A` | Servo | `#0B93AE` |
| Math | `#2B8FD9` | LEDs | `#E5672C` |
| Text | `#C4700F` | Sensors | `#3D7BE0` |
| Lists | `#B04FB0` | Time | `#7B5BD1` |
| Colour | `#E0573F` | Display | `#C94A87` |
| Variables | `#D6457E` | Serial Communication | `#5A6C7D` |
| Functions | `#8A55D4` | Buzzer | `#D99A06` |

Block chips: white text, 600–700 weight, rounded 10 px, like the editor. White on these colours is only 3.3–5.4:1, so: use them for short block names (never sentences), at 16 px bold or larger (19 px bold+ for full WCAG AA), and always with the block name written on the chip. These are category colours only. Don't use them as general UI colours.

### 3.7 How much of each colour (SHOULD)

- **~70%** Mist/white surfaces and text colours (calm, readable)
- **~20%** Teal family (interactive things, highlights, illustrations) + Ink (header/footer bands, code)
- **~10% or less** Coral and gamification colours. Coral appears **once per screen** at most, on the single most important action or celebration.

### 3.8 Contrast rules (MUST, WCAG 2.2 AA)

Measured ratios. Body text needs 4.5:1. Large text (≥24 px regular or ≥19 px bold) and icons need 3:1.

| Combination | Ratio | Allowed for |
|---|---|---|
| White on Teal `#00A99D` | 2.9:1 | ❌ **Never for text.** Icons ≥24 px only, or decoration. |
| White on Teal 600 `#008F85` | 4.0:1 | Large/bold text and icons only |
| **White on Teal 700 `#007A72`** | **5.2:1** | ✅ Any text. **Default primary button.** |
| Ink on Teal `#00A99D` | 5.3:1 | ✅ Any text (bright teal chips/banners) |
| White on Coral `#FF6A3D` | 2.9:1 | ❌ Never for text |
| **Ink on Coral `#FF6A3D`** | **5.5:1** | ✅ Bright coral badge/chip with dark text |
| **White on Coral 700 `#C8461C`** | **4.8:1** | ✅ Coral button |
| Teal 700 on white | 5.2:1 | ✅ Links and teal text |
| Muted on white | 5.1:1 | ✅ Secondary text (don't go lighter) |
| White / Teal-light `#9FE3DC` on Ink | 15.6 / 10.8:1 | ✅ |

> Note: the existing Playground uses white text on `#00A99D` and `#FF6A3D` for its Verify/Upload buttons. That was a deliberate exception for a dense toolbar. **New products MUST use the accessible pairs above.**

---

## 4. Typography

### 4.1 Font families

| Role | Latin (English) | Arabic | Token |
|---|---|---|---|
| UI & body | **Inter** (variable) | **IBM Plex Sans Arabic** (new) | `--font-ui` |
| Display / headings | **Space Grotesk** (variable, 500–700) | **IBM Plex Sans Arabic** 600–700 (new) | `--font-display` |
| Code, numbers in tables, technical labels | **JetBrains Mono** (variable) | (code stays English) | `--font-mono` |

All are free (SIL Open Font License). Next.js: load with `next/font/google` (`Inter`, `Space_Grotesk`, `JetBrains_Mono`, `IBM_Plex_Sans_Arabic`), subsets `latin` / `arabic`, `display: 'swap'`.

The fallback stacks (existing) are in section 12. In Arabic pages, put IBM Plex Sans Arabic **first** in the stack and keep Inter as fallback for Latin words inside Arabic text.

### 4.2 Type scale (Learn Platform, kid-sized)

Base is **16 px** (the Playground's dense editor uses 14 px; lesson content for 10–12-year-olds is larger).

| Style | Size / line height | Weight | Font | Use |
|---|---|---|---|---|
| Display | 40 / 48 (mobile 32 / 40) | 700 | Display | Hero titles, level-up screens |
| H1 | 32 / 40 (mobile 28 / 36) | 700 | Display | Page title |
| H2 | 24 / 32 | 700 | Display | Section titles, lesson step titles |
| H3 | 20 / 28 | 600 | Display | Card titles |
| Body L | 18 / 28 | 400–500 | UI | Lesson instructions (default for lesson text) |
| Body | 16 / 24 | 400–500 | UI | General UI text |
| Small | 14 / 20 | 500 | UI | Captions, meta, chips |
| Tiny | 12 / 16 | 600–700, +0.04em | UI | Labels, badges (never long sentences) |
| Code | 14–15 / 22 | 400–500 | Mono | Code snippets |

Arabic: use the **same sizes**, and line-height +10% (e.g. 18 / 31) because Arabic letterforms are taller. Never use letter-spacing on Arabic.

### 4.3 Type rules

- Headings: Space Grotesk 700, colour Ink `#08282B` (or white on dark), slight negative tracking (`-0.01em`) at ≥24 px.
- Body: Inter 400–500 in `--c-text`; secondary in `--c-muted`. Max line length ~70 characters (`max-width: 68ch`).
- Use **sentence case** for everything (titles, buttons, menus). No ALL CAPS sentences; only Tiny labels may be uppercase.
- Numbers in stats (diamonds, points, levels): Space Grotesk 700 with `font-variant-numeric: tabular-nums`.
- Turn on font smoothing: `-webkit-font-smoothing: antialiased`.

### 4.4 Right-to-left (MUST for the Learn Platform)

- Set `<html lang="ar" dir="rtl">` for Arabic and `lang="en" dir="ltr"` for English.
- Use logical properties only: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`, `border-start-start-radius`. In Tailwind use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`.
- Mirror direction icons (arrows, "next/back", progress direction) in RTL. Do NOT mirror: logos, play/pause, checkmarks, code, block screenshots, numbers.
- Code blocks and coding-block names stay **English and LTR** inside Arabic pages (`dir="ltr"` on the code element).

---

## 5. Shape, space, depth and motion

### 5.1 Radius (existing)

| Token | Value | Use |
|---|---|---|
| `--r-sm` | 8 px | Small buttons, inputs, icon buttons |
| `--r-md` | 12 px | Menus, dropdowns, small cards |
| `--r-lg` | 16 px | Cards, dialogs, toasts, panels |
| `--r-xl` | 24 px **(new)** | Hero cards, lesson cards, celebration modals |
| `--r-pill` | 999 px | Main action buttons, chips, badges, status pills |

Everything is rounded; there are no sharp corners in the brand.

### 5.2 Spacing

4 px base grid: **4, 8, 12, 16, 20, 24, 32, 40, 48, 64**. Card padding 20–24 px (mobile 16 px). Gap between cards 16–24 px. Page side gutter 16 px on phones, 24–32 px on tablets/desktops. Content max width ~1200 px; reading column ~720 px.

### 5.3 Elevation (existing; shadows are tinted with Ink, never pure black)

| Token | Value | Use |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(8,40,43,.08)` | Buttons, inputs, resting cards |
| `--shadow-md` | `0 8px 24px rgba(8,40,43,.12)` | Hovered cards, menus, popovers |
| `--shadow-lg` | `0 20px 50px rgba(8,40,43,.22)` | Dialogs, toasts, celebration modals |

Modal backdrop: `rgba(8,40,43,.28)` + `backdrop-filter: blur(2px)`.

### 5.4 Motion (existing)

- Fast and soft: hover/press **150 ms ease**, panels **200–250 ms ease**.
- Pop-in for menus, dialogs and cards (`cairo-pop`): from `opacity 0; translateY(-6px) scale(.98)` to rest, **160–180 ms ease-out**.
- Press feedback: `translateY(1px)`. Hover lift on cards: `translateY(-2px)` + `--shadow-md`.
- Fun moments (badge earned, level up, diamonds) MAY use a bigger bounce/confetti burst, max **~1.2 s**, once, never looping.
- MUST respect `prefers-reduced-motion: reduce` (turn transitions and animations off).

---

## 6. Patterns, illustration and icons

### 6.1 The Cairo star lattice (existing signature pattern)

A subtle tiled 8-point star (a square + a rotated square, like Cairo's geometric art). Used on dark Ink bands (headers, hero sections, footers), never behind body text on light backgrounds.

```css
--pattern-star: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'><g fill='none' stroke='%2300A99D' stroke-opacity='.16' stroke-width='1'><path d='M11 11H33V33H11Z'/><path d='M22 3L41 22L22 41L3 22Z'/></g></svg>");
```

**The signature header band (existing):**

```css
.brand-band {
  background:
    radial-gradient(520px 120px at 8% 0%, rgba(0,169,157,.28), transparent 70%), /* teal glow, top-start */
    var(--pattern-star),
    linear-gradient(120deg, var(--c-ink) 0%, var(--c-ink-2) 100%);
  background-size: auto, 44px 44px, auto;
  color: #fff;
}
```

In RTL, move the glow to the top-right (`at 92% 0%`).

### 6.2 Illustration style

- Match the logo: **white or Ink line art, rounded caps and joins, even stroke (~2–3 px at 64 px size)**, on a solid teal or soft teal circle/rounded square.
- Subjects: the robot, sensors, LEDs, wires, tools, kids building. Friendly faces with simple shapes.
- Flat colours from this palette only. No 3D renders, no heavy gradients (the diamond gradient is the one exception), no stock photos of adults in offices.
- Photos (real kids with the kit): bright, natural light, hands on the hardware; place them in `--r-lg`/`--r-xl` rounded frames.

### 6.3 Icons

- The Playground uses **Font Awesome 6 Free (solid)**. For the Learn Platform (React/Next.js), use **Lucide** (`lucide-react`) at stroke width 2, OR Font Awesome. Pick one per product and never mix two icon sets on one screen.
- Sizes: 16 px inline, 20 px in buttons, 24 px in navigation, 32–48 px in feature cards.
- Icon colour: `--c-ink-3` on light UI, `--c-brand-700` when active, white on dark.
- Icon-only buttons MUST have an `aria-label` and a tooltip.

---

## 7. Components (recipes)

Build these exactly; they make every Cairo product feel like one family.

### 7.1 Buttons

| Variant | Look | Use |
|---|---|---|
| **Primary** | bg Teal 700 `#007A72` → hover Teal 800 `#00665F`; white text; pill radius | Main action of a screen ("Start lesson", "Next step") |
| **Action / celebrate** | bg Coral 700 `#C8461C` → hover `#A63A16`; white text; pill | The ONE most important action, max one per screen ("Claim reward") |
| **Secondary** | white bg, 1 px `--c-border` border, Teal 700 text → hover bg Teal 50 | Second choice ("Back", "Skip") |
| **Ghost** | transparent, `--c-ink-3` text → hover bg Teal 50, text Teal 700 | Toolbars, icon buttons |
| **Danger** | bg `#D92D20`, white text | Destructive only ("Delete project") |
| **On dark** | bg white 10% → hover 20%; white text; or outline `rgba(255,255,255,.35)` | Buttons on Ink bands |

Sizes: **sm** 36 px tall / 14 px text, **md** 44 px / 16 px (default; kid-friendly touch target), **lg** 52 px / 18 px. Padding inline 16–24 px. Weight 600. Icon + text gap 8 px.
States: press `translateY(1px)`; focus ring (7.8); disabled = `--c-border-strong` text on transparent, `cursor: not-allowed`; loading = spinner replaces icon, keep width.

```css
.btn { display:inline-flex; align-items:center; justify-content:center; gap:8px;
  height:44px; padding:0 20px; border-radius:999px; border:1px solid transparent;
  font:600 16px/1 var(--font-ui); cursor:pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease, transform .1s ease, box-shadow .15s ease; }
.btn:active { transform: translateY(1px); }
.btn-primary { background:var(--c-brand-700); color:#fff; box-shadow:var(--shadow-sm); }
.btn-primary:hover { background:var(--c-brand-800); }
.btn-action { background:var(--c-accent-700); color:#fff; box-shadow:var(--shadow-sm); }
.btn-action:hover { background:#A63A16; }
.btn-secondary { background:var(--c-surface); color:var(--c-brand-700); border-color:var(--c-border); }
.btn-secondary:hover { background:var(--c-brand-50); }
```

### 7.2 Cards

White surface, 1 px `--c-border`, radius `--r-lg` (lesson/hero cards `--r-xl`), padding 20–24 px, `--shadow-sm`. Clickable cards: hover `translateY(-2px)` + `--shadow-md` + border Teal 100. A lesson card has: a top illustration area on Teal 50 (or the block-category colour of the lesson's topic), title (H3), one-line description (muted), and a footer row with duration, diamonds reward and progress.

### 7.3 Header / navigation

Ink brand band (6.1), 62–64 px tall: logo + product name at the start, navigation in the middle/end in white 88% (active = white with a 3 px teal underline or a white-10% pill), user stats (diamonds, level) as chips at the end. On phones: logo + menu button; stats stay visible.

### 7.4 Chips, badges and pills

- **Status pill:** height 24 px, radius pill, 12–13 px 700 text, soft background + matching text colour from 3.3.
- **Stat chip** (gamification): white bg (or white 10% on dark), icon in its colour (diamond `#4FE0D3`, XP `#FFC24B`, level `#6D4BC4`), number in Space Grotesk 700 tabular.
- **Beta label (existing):** on dark bg: text `#9FE3DC`, bg `rgba(159,227,220,.12)`, border `rgba(159,227,220,.35)`, 11 px 700, +0.04em, pill, 20 px tall. On light: Teal 700 text on Teal 50 with a Teal 100 border.

### 7.5 Dialogs and toasts (existing look)

- **Light dialog:** white card, radius `--r-lg`, `--shadow-lg`, max-width ~440 px, padding 24 px; a 40 px round icon tile (Teal 50 bg, Teal 700 icon) at the start; title Space Grotesk 700 20 px; body 15–16 px muted; actions at the end (primary last in LTR/first in reading order).
- **Dark toast** (feedback after an action): bg `--c-ink-2`, radius `--r-lg`, 4 px top accent bar in the status colour, white title (Space Grotesk), text white 80%, pill buttons. Backdrop `rgba(8,40,43,.5)` + blur 4 px when it blocks.
- **Corner notice** (non-blocking): small white card bottom-end, `--shadow-md`, auto-hides after ~4 s.

### 7.6 Forms

Inputs 44 px tall, radius `--r-sm`, 1 px `--c-border-strong` border, white bg, 16 px text (prevents iOS zoom). Hover: border Teal 600. Focus: border `--c-brand` + `box-shadow: 0 0 0 3px var(--c-brand-100)`. Error: border `#D92D20` + message below in `#B42318` with an icon. Labels above inputs, 14 px 600. Checkboxes/radios use `accent-color: var(--c-brand)`.

### 7.7 Progress

- **Bar:** track `--c-brand-50` (on dark: white 10%), fill `--c-brand` (bright teal is fine here: not text), height 8 px (lesson progress 10–12 px), radius pill, smooth width transition 250 ms. Show the percentage or "Step 3 of 7" as text next to it.
- **Steps:** circles 28–32 px; done = Teal fill + white check; current = white with 2 px Teal border + Teal number; upcoming = `--c-border` outline + muted number; locked = `--c-locked` + lock icon.

### 7.8 Focus (MUST)

Every interactive element has a visible keyboard focus ring: `outline: 2px solid var(--c-brand); outline-offset: 2px;` (on dark backgrounds: `outline: 2px solid #fff`). Never remove focus outlines without a replacement.

### 7.9 Code blocks

Background `--code-bg`, radius `--r-md`, padding 16 px, JetBrains Mono 14 px, colours from 3.5, always `dir="ltr"`. A "Copy" ghost button (on dark) at the top-end.

### 7.10 Empty, loading and error states

Always: an illustration or large icon (section 6), a one-line friendly title, one sentence of help, and one clear button. Loading: skeletons in `--c-brand-50` with a soft shimmer, or a teal spinner. Never a blank screen.

---

## 8. Voice and tone

**We sound like:** a kind, patient older sibling who builds robots, talking to a 10–12-year-old. Encouraging, clear, a little playful, never childish or sarcastic.

**Principles**
1. **Short and plain.** One idea per sentence. Common words. Explain any technical term the first time ("the port, the USB connection your robot uses").
2. **Talk to "you".** "Plug in your robot." Not "The user should connect the device."
3. **Tell people what to do next.** Every message ends with an action.
4. **Celebrate effort.** "You did it!" / "Great debugging!" Mistakes are normal: "Not quite. Let's check the wiring."
5. **Never blame.** Not "You entered an invalid value", but "That number is too big. Try something from 0 to 180."
6. **Calm, not shouty.** One exclamation mark at most, only for real wins. No ALL CAPS.

**Real examples from the product (existing):**
- "Start Cairo Code Agent. To upload programs to your robot or board, open the free Cairo Code Agent app on this computer and leave it running."
- "Upload Complete. Your program is running on the board."
- "Please open the playground on a computer. Phones and tablets can't do that."
- "Board selected: Cairo Robot Kit on COM3"
- Buttons: "Got it", "Verify", "Upload", "Open Offline Playground", "Send this link to my computer".

**Learn Platform examples (new):**
- Lesson start: "Let's make your robot say hello! You'll need your kit and a USB cable."
- Step done: "Step done! +10 💎"
- Badge: "New badge: First Light. You made an LED blink!"
- Stuck: "Stuck? That's part of building. Open the hint, or check the cable first."

**Words**
- Use: robot, kit, blocks, program, upload, sensor, LED, port, build, try, test, fix.
- Avoid: execute, deploy, invalid, fatal, abort, error code numbers on their own, jargon without explanation, "simply" / "just" / "easy" (it might not be easy for them).
- Product names are always written exactly: **Cairo Robot Kit**, **Cairo Coding Playground**, **Cairo Code Agent**, **Cairo Learn**, **Make Some Stuff**.

**Arabic:** Modern Standard Arabic that sounds warm and simple (friendly, not formal). Keep product names and coding block names in English. Use Western digits (0–9) for numbers and code-related values. Translate meaning, not word for word.

---

## 9. Accessibility and kid-friendliness (MUST)

- Text contrast 4.5:1 minimum (use section 3.8). Large text/icons 3:1.
- Touch targets **at least 44×44 px**, with 8 px between them.
- Never use colour alone: pair status colours with an icon and a word (✓ Done, 🔒 Locked).
- Readable sizes: lesson text 18 px; never below 12 px, and 12 px only for labels.
- Every image has `alt` text; decorative images use `alt=""`.
- Full keyboard use with visible focus (7.8); logical tab order in both LTR and RTL.
- Respect `prefers-reduced-motion`.
- No timers that rush learners, no flashing, no dark patterns, no ads, no chat with strangers.
- Use plain language for all errors; offer the next step.

---

## 10. Do and don't

**Do**
- ✅ Mist (#F3F8F8) page background, white cards, teal for interaction.
- ✅ Ink band with the star lattice for headers and hero sections.
- ✅ Pill-shaped main buttons, generous rounding everywhere.
- ✅ Space Grotesk for headings, Inter for text, JetBrains Mono for code, IBM Plex Sans Arabic for Arabic.
- ✅ One coral moment per screen.
- ✅ Line-art illustrations in the logo's style.
- ✅ Build RTL-ready from the first component.

**Don't**
- ❌ White text on bright Teal `#00A99D` or bright Coral `#FF6A3D`.
- ❌ Generic greys, pure black (#000) text or pure black shadows.
- ❌ New brand colours, neon gradients, rainbow UIs, glassmorphism everywhere.
- ❌ Sharp corners, thin hairline-only UIs, tiny 12 px body text.
- ❌ Mixing icon sets, emoji as the only icon for important actions.
- ❌ Changing, recolouring or redrawing the logo.
- ❌ Dark "hacker" theme as the default (dark is for headers, code and an optional dark mode).

---

## 11. Dark mode (optional, later)

If dark mode is added, override the same tokens under `:root[data-theme="dark"]`: bg `#08282B`, surface `#0C3A3E`, raised surface `#12504F`, border `rgba(255,255,255,.12)`, text `#E6F4F2`, muted `#9FBFBD`, links `#4FE0D3`, primary button bg `#00A99D` with **Ink text**. Keep coral and gamification colours the same.

---

## 12. Design tokens (copy these)

### 12.1 CSS variables

```css
:root {
  /* Brand */
  --c-brand: #00A99D;      --c-brand-600: #008F85;  --c-brand-700: #007A72;
  --c-brand-800: #00665F;  --c-brand-100: #D5F1EE;  --c-brand-50: #EBF8F7;
  --c-ink: #08282B;        --c-ink-2: #0C3A3E;      --c-ink-3: #12504F;
  --c-accent: #FF6A3D;     --c-accent-600: #EA5528; --c-accent-700: #C8461C;  --c-accent-100: #FFE6DD;

  /* Neutrals */
  --c-bg: #F3F8F8;  --c-surface: #FFFFFF;  --c-border: #DAE6E5;  --c-border-strong: #C3D6D5;
  --c-text: #10292B;  --c-muted: #5A7274;

  /* Status: text / soft background / solid */
  --c-success: #166534;  --c-success-bg: #E7F6EC;  --c-success-solid: #15803D;
  --c-warning: #93370D;  --c-warning-bg: #FFF4E5;  --c-warning-solid: #B54708;
  --c-danger:  #B42318;  --c-danger-bg:  #FDECEA;  --c-danger-solid:  #D92D20;
  --c-info:    #00665F;  --c-info-bg:    #EBF8F7;

  /* Gamification */
  --c-diamond: #4FE0D3;  --c-diamond-deep: #00A99D;
  --c-xp: #FFC24B;  --c-level: #6D4BC4;  --c-level-100: #EFEAFB;  --c-level-text: #5B3DB0;
  --c-streak: #FF6A3D;  --c-locked: #C3D6D5;
  --gradient-diamond: linear-gradient(135deg, #4FE0D3 0%, #00A99D 100%);

  /* Code */
  --code-bg: #0A2326;  --code-gutter: #08282B;  --code-text: #DDEEEC;  --code-line-number: #5F8B8D;
  --code-active-line: #11393D;  --code-selection: #1D5C60;  --code-cursor: #2DE3D3;
  --code-keyword: #4FE0D3;  --code-string: #FFD479;  --code-number: #FF9E7A;
  --code-function: #8EC5FF;  --code-comment: #5E8B8E;

  /* Shape, depth */
  --r-sm: 8px;  --r-md: 12px;  --r-lg: 16px;  --r-xl: 24px;  --r-pill: 999px;
  --shadow-sm: 0 1px 2px rgba(8,40,43,.08);
  --shadow-md: 0 8px 24px rgba(8,40,43,.12);
  --shadow-lg: 0 20px 50px rgba(8,40,43,.22);
  --backdrop: rgba(8,40,43,.28);

  /* Type */
  --font-ui: 'Inter Variable', 'Inter', 'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, system-ui, -apple-system, sans-serif;
  --font-display: 'Space Grotesk Variable', 'Space Grotesk', 'IBM Plex Sans Arabic', 'Inter', 'Segoe UI', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;

  /* Motion */
  --ease: ease;  --dur-fast: 150ms;  --dur-med: 220ms;

  /* Signature pattern */
  --pattern-star: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'><g fill='none' stroke='%2300A99D' stroke-opacity='.16' stroke-width='1'><path d='M11 11H33V33H11Z'/><path d='M22 3L41 22L22 41L3 22Z'/></g></svg>");
}

/* Arabic pages: Arabic font first */
:root:lang(ar) {
  --font-ui: 'IBM Plex Sans Arabic', 'Inter Variable', 'Inter', Tahoma, system-ui, sans-serif;
  --font-display: 'IBM Plex Sans Arabic', 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif;
}

html, body { background: var(--c-bg); color: var(--c-text); font-family: var(--font-ui); -webkit-font-smoothing: antialiased; }
::selection { background: var(--c-brand-100); color: var(--c-ink); }

@keyframes cairo-pop { from { opacity: 0; transform: translateY(-6px) scale(.98); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .001ms !important; transition-duration: .001ms !important; }
}
```

### 12.2 Tailwind CSS v4 (`app/globals.css`, Next.js)

```css
@import "tailwindcss";

@theme {
  --color-brand: #00A99D;  --color-brand-50: #EBF8F7;  --color-brand-100: #D5F1EE;
  --color-brand-600: #008F85;  --color-brand-700: #007A72;  --color-brand-800: #00665F;
  --color-ink: #08282B;  --color-ink-2: #0C3A3E;  --color-ink-3: #12504F;
  --color-coral: #FF6A3D;  --color-coral-100: #FFE6DD;  --color-coral-600: #EA5528;  --color-coral-700: #C8461C;
  --color-mist: #F3F8F8;  --color-surface: #FFFFFF;
  --color-line: #DAE6E5;  --color-line-strong: #C3D6D5;
  --color-text: #10292B;  --color-muted: #5A7274;
  --color-success: #166534;  --color-success-bg: #E7F6EC;  --color-success-solid: #15803D;
  --color-warning: #93370D;  --color-warning-bg: #FFF4E5;  --color-warning-solid: #B54708;
  --color-danger: #B42318;   --color-danger-bg: #FDECEA;   --color-danger-solid: #D92D20;
  --color-diamond: #4FE0D3;  --color-xp: #FFC24B;  --color-level: #6D4BC4;  --color-level-100: #EFEAFB;  --color-locked: #C3D6D5;

  --font-sans: var(--font-inter), var(--font-plex-arabic), "Segoe UI", system-ui, sans-serif;
  --font-display: var(--font-space-grotesk), var(--font-plex-arabic), var(--font-inter), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), ui-monospace, Menlo, Consolas, monospace;

  --radius-sm: 8px;  --radius-md: 12px;  --radius-lg: 16px;  --radius-xl: 24px;
  --shadow-sm: 0 1px 2px rgba(8,40,43,.08);
  --shadow-md: 0 8px 24px rgba(8,40,43,.12);
  --shadow-lg: 0 20px 50px rgba(8,40,43,.22);
}
```

(`--font-inter` etc. are the CSS variables created by `next/font/google` with the `variable` option.) When the page is Arabic, put `--font-plex-arabic` first via `html[lang="ar"] { --font-sans: …; }`.

Do NOT use Tailwind's default `gray`, `slate`, `teal`, `orange` scales. Use the names above (`bg-mist`, `text-muted`, `bg-brand-700`, `border-line`, `rounded-lg`, `shadow-md`, `font-display`).

### 12.3 JSON (for other tools)

See `tokens.json` in this kit (same values as 12.1).

---

## 13. Ten-line summary (paste into any prompt)

1. Brand: Make Some Stuff "Cairo", maker education for kids aged 10–12, Egypt. Friendly, hands-on, clear.
2. Colours: Teal #00A99D (brand), Ink #08282B (dark bands/headings), Coral #FF6A3D (one main accent), Mist #F3F8F8 (page bg), white cards, borders #DAE6E5, text #10292B, muted #5A7274.
3. Text on buttons: white on Teal 700 #007A72 (primary) or Coral 700 #C8461C (main action). Never white on #00A99D or #FF6A3D.
4. Fonts: Space Grotesk 700 headings, Inter body (16 px, lessons 18 px), JetBrains Mono code, IBM Plex Sans Arabic for Arabic.
5. Shape: rounded everywhere (8/12/16/24 px, pill buttons), soft Ink-tinted shadows, 4 px spacing grid.
6. Signature: Ink header band with a radial teal glow + a faint 8-point star lattice pattern.
7. Illustrations: white line art with rounded strokes on teal circles, like the logo (robot maker with goggles).
8. Gamification: diamonds #4FE0D3, points #FFC24B, levels #6D4BC4, locked #C3D6D5; badges are circles with white line icons.
9. Bilingual EN/AR: logical CSS properties, mirror arrows in RTL, code stays English LTR.
10. Voice: short, kind, "you", always say what to do next; celebrate effort; never blame. WCAG AA, 44 px touch targets, reduced-motion support.

---

## 14. Files in this kit

| File | What |
|---|---|
| `BRAND-KIT.md` | This guide (the source of truth for AI tools and people) |
| `tokens.css` | The CSS variables from 12.1, ready to import |
| `tokens.json` | The same tokens as JSON |
| `assets/mss-logo-badge.png` | Logo, 5000×5000, transparent |
| `assets/mss-logo-834.png` | Logo, 834×834 (from the Playground) |
| `assets/mss-logo-150.png` | Logo, 150×150 (small/favicon source) |
| `assets/star-pattern.svg` | The Cairo star lattice tile (44×44) |
| `assets/palette.svg` | Visual palette of the Playground (existing) |
| `preview.html` | Open in a browser to see the colours, type and components |
