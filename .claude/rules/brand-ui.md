---
paths:
  - "src/**/*.{ts,tsx,css}"
  - "messages/*.json"
  - "content/**/*.{md,json}"
  - "public/**/*"
---

# Brand and UI rules (Make Some Stuff · Cairo)

These rules apply whenever you create or change pages, components, styles, interface
text or lesson content.

## Source of truth
- `branding/BRAND-KIT.md` is the source of truth for every visual and wording decision.
  Read it in full before your first UI or content change in a session, and follow it.
  Rules marked MUST in it are hard rules.
- Supporting files: `branding/tokens.css`, `branding/tokens.json`, `branding/assets/`,
  and `branding/preview.html` (open it to see the intended look).
- If the brand kit conflicts with older code, framework defaults, or other guidance,
  **the brand kit wins**. Point out the conflict when you find one.
- Never edit files in `branding/` without asking Ahmed first.

## Project decisions (exceptions Ahmed chose, 2026-12-08)
These override the brand kit for this project. Don't "fix" them back.
- **Site name:** "Cairo Learn Playground" in English and "منصة كايرو للتعلم" in Arabic
  (the kit says "Cairo Learn").
- **Arabic product names:** Arabic pages use one Arabic name per product, the same
  everywhere (the kit says keep product names in English). Confirm any new product
  name with Ahmed before using it. Confirmed:
  - "Cairo Robot" and "Cairo Robot Kit" are both **روبوت كايرو**, never
    "روبوت القاهرة" and without "عُدّة" (e.g. "مقدمة إلى روبوت كايرو").
  - "Cairo Coding Playground" is **منصة كايرو للبرمجة**, with no English name in
    brackets. The short form **منصة البرمجة** is fine for tabs and for later
    mentions on the same page.
- **Arabic "your robot":** write **الروبوت الخاص بك**, never "روبوتك"
  (e.g. "وصّل الروبوت الخاص بك بمنصة البرمجة"). Also listed in
  `content/CONTENT_FORMAT.md` for lesson writers.
- **Coral:** the one Coral action per screen is "I did it!" on step pages and the
  finish button after passing a quiz. Start and Next buttons stay Teal 700.

## Hard rules (summary of the kit)
- **Tokens only:** use the Tailwind theme names from BRAND-KIT section 12.2
  (`bg-mist`, `bg-surface`, `bg-brand-700`, `text-ink`, `text-muted`, `border-line`,
  `rounded-xl`, `shadow-md`, `font-display` ...). No raw hex values in components,
  no new colours, and never Tailwind's default `gray`, `slate`, `teal` or `orange` scales.
- **Contrast:** never white text on bright Teal `#00A99D` or bright Coral `#FF6A3D`.
  Primary buttons use Teal 700 with white text; the single main action per screen
  uses Coral 700. Coral appears at most once per screen.
- **Fonts:** Space Grotesk (headings), Inter (body; lesson text 18 px),
  JetBrains Mono (code), IBM Plex Sans Arabic (first on Arabic pages), loaded with
  `next/font/google`. These replace any earlier font.
- **Shape and motion:** rounded everywhere (8/12/16/24 px, pill buttons), Ink-tinted
  shadows, 4 px spacing grid, short soft motion, and full support for
  `prefers-reduced-motion`.
- **Signature header:** the Ink brand band with the radial teal glow and the Cairo
  star lattice (section 6.1); the glow moves to the top-right in Arabic.
- **Logo:** use the files in `branding/assets/` unchanged (copy them into
  `public/brand/`). Never redraw, recolour, crop or add effects.
- **Icons:** `lucide-react` only, stroke width 2. Icon-only buttons need an
  `aria-label` and a tooltip.
- **Coding blocks:** when a lesson names or shows a block, use the Playground's
  category colour from section 3.6 (for example LEDs `#E5672C`, Time `#7B5BD1`),
  as a chip with the block name, always `dir="ltr"`.
- **Gamification:** XP, levels, streaks and locked items use the colours in
  section 3.4. Badges are solid circles with a white line icon. There are no diamonds:
  `docs/LEARNING-DESIGN.md` wins over the brand kit on rewards.
- **Components:** build the section 7 recipes once as shared components in
  `src/components/ui/` (Button, Card, Chip, StatChip, ProgressBar, Steps, Dialog,
  Toast) and reuse them. Don't restyle one-off copies.
- **Voice:** all interface text and lesson copy follow section 8: short, kind, talk to
  "you", always say what to do next, never blame. Avoid "simply", "just", "easy".
  Arabic: warm Modern Standard Arabic, Western digits (0–9), block names in English,
  product names as in "Project decisions" above.
- **Accessibility:** section 9: 4.5:1 text contrast, 44 px touch targets, visible
  focus rings, never colour alone, alt text on every image.

## Before you say a UI change is done
1. Check it against the relevant BRAND-KIT section and `branding/preview.html`.
2. Check it in both `/en` and `/ar`, on a phone-sized and a laptop-sized window.
3. Tell Ahmed which brand rules the change applies, and anything you weren't sure about.
