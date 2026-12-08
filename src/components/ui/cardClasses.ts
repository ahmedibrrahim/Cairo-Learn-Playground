// The look of a card (brand kit section 7.2): a white surface, a thin border,
// rounded corners and a soft shadow.
//
// Like buttonClasses, this returns class names instead of being a component,
// so the same look works on a <div>, an <li> or a <Link>. Layout classes
// (flex, padding...) are added by each card through `className`.

type Options = {
  /** true when the whole card is a link: it lifts a little on hover. */
  clickable?: boolean;
  /** "lg" (16 px corners) for most cards, "xl" (24 px) for lesson and hero cards. */
  radius?: "lg" | "xl";
  className?: string;
};

export function cardClasses({ clickable = false, radius = "lg", className = "" }: Options = {}): string {
  return [
    "border border-line bg-surface shadow-sm",
    radius === "xl" ? "rounded-xl" : "rounded-lg",
    // Hover: lift by 2 px, a bigger shadow and a light teal border.
    clickable ? "transition hover:-translate-y-0.5 hover:border-brand-100 hover:shadow-md" : "",
    className,
  ]
    .filter(Boolean) // drop the empty parts
    .join(" ");
}
