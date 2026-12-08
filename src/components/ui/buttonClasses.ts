// The brand's button styles (branding/BRAND-KIT.md, section 7.1), in one place.
//
// buttonClasses() returns Tailwind class names rather than a component, so the
// same look works on a <button>, a <Link> or a plain <a>:
//
//   <button className={buttonClasses()}>Check</button>
//   <Link href="/learn" className={buttonClasses({ variant: "secondary", size: "lg" })}>
//     Back
//   </Link>
//
// To put an icon in a button, place a lucide icon before or after the text
// with className="size-5" (20 px, the brand's size for icons in buttons).

export type ButtonVariant = "primary" | "action" | "secondary" | "ghost" | "onDark";
export type ButtonSize = "sm" | "md" | "lg";

type Options = {
  /** How the button looks. Default: "primary". */
  variant?: ButtonVariant;
  /** How big it is. Default: "md" (44 px tall, an easy target for children). */
  size?: ButtonSize;
  /** Extra classes for this one button. Use it for spacing only, e.g. "mt-6". */
  className?: string;
};

// Shared by every button: pill shape, a centred label with room for an icon,
// semibold text, soft colour changes, a 1 px "press" when clicked, and the
// brand's disabled look (pale text, no fill). The keyboard focus ring comes
// from globals.css, so it is the same on every page.
const BASE = [
  "inline-flex items-center justify-center gap-2 rounded-full border",
  "text-center font-semibold leading-tight transition",
  "active:translate-y-px",
  "disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent",
  "disabled:text-line-strong disabled:shadow-none disabled:active:translate-y-0",
].join(" ");

// Each variant sets its own border colour, so they never fight over it.
const VARIANTS: Record<ButtonVariant, string> = {
  // The main action of a screen, e.g. "Next" or "Start". White on Teal 700.
  primary: "border-transparent bg-brand-700 text-white shadow-sm hover:bg-brand-800",
  // The ONE most important or celebrating action on a screen, e.g. "I did it!".
  // White on Coral 700. Use it at most once per screen.
  action: "border-transparent bg-coral-700 text-white shadow-sm hover:bg-coral-800",
  // A second choice, e.g. "Back".
  secondary: "border-line bg-surface text-brand-700 hover:bg-brand-50",
  // Quiet buttons, e.g. in toolbars.
  ghost: "border-transparent bg-transparent text-ink-3 hover:bg-brand-50 hover:text-brand-700",
  // Buttons on the dark Ink band (header, hero): a thin white outline.
  onDark: "border-white/35 bg-transparent text-white hover:bg-white/10",
};

// Heights are minimums, so a long label can wrap onto two lines instead of
// being cut off on a narrow phone.
const SIZES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-4 py-1.5 text-sm", // 36 px tall, 14 px text
  md: "min-h-11 px-5 py-2 text-base", // 44 px tall, 16 px text
  lg: "min-h-13 px-6 py-2 text-lg", // 52 px tall, 18 px text
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: Options = {}): string {
  return [BASE, VARIANTS[variant], SIZES[size], className].join(" ").trim();
}
