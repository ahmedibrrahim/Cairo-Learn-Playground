import { Check } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
  /** "large" for emoji answers: bigger text, centred. */
  size?: "normal" | "large";
  /** Locks the answer, e.g. a guess after it has been checked. */
  disabled?: boolean;
};

// One big tappable answer, used for the story question, guess cards and the
// reflection (docs/LEARNING-DESIGN.md section 3: tap first, large buttons).
// It is a real <button> with aria-pressed, so keyboards and screen readers
// know which answer is chosen. The chosen answer gets a Teal 700 border, a
// light teal background and a check, so colour is never the only clue.
// These answers are never marked right or wrong.
export function TapOption({ selected, onSelect, children, size = "normal", disabled = false }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      disabled={disabled}
      className={[
        "flex min-h-14 w-full items-center gap-3 rounded-lg border-2 px-4 py-3 font-semibold transition-colors",
        size === "large" ? "justify-center text-4xl" : "text-start text-lg",
        selected
          ? "border-brand-700 bg-brand-50 text-ink"
          : disabled
            ? "border-line bg-surface text-muted"
            : "border-line bg-surface text-ink hover:border-brand-600 hover:bg-brand-50",
        disabled && "cursor-default",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {size === "normal" && (
        // A round mark at the start: empty, or a teal check when chosen.
        <span
          aria-hidden="true"
          className={[
            "grid size-6 shrink-0 place-items-center rounded-full border-2",
            selected ? "border-brand-700 bg-brand-700 text-white" : "border-line-strong",
          ].join(" ")}
        >
          {selected && <Check className="size-4" />}
        </span>
      )}
      <span className={size === "normal" ? "flex-1" : undefined}>{children}</span>
      {size === "large" && selected && <Check aria-hidden="true" className="size-5 text-brand-700" />}
    </button>
  );
}
