"use client";

import { ChevronDown, type LucideIcon } from "lucide-react";
import type { ReactNode, SyntheticEvent } from "react";
import { cardClasses } from "./cardClasses";

type Props = {
  icon: LucideIcon;
  /** The words on the row that opens and closes the card. */
  label: ReactNode;
  children: ReactNode;
  /** Runs every time the learner opens the card. */
  onOpen?: () => void;
  /** true for a card that starts open. */
  defaultOpen?: boolean;
  /** Spacing only, e.g. "mt-8". */
  className?: string;
};

// A card that opens and closes when its top row is clicked. Used for "Not
// working?" and hints (closed at first) and "My plan" (open at first).
// <details> and <summary> are built into the browser: they work with a
// keyboard and screen readers without extra code.
// It looks like a card (brand kit section 7.2); the row is 48 px tall and
// turns light teal on hover.
export function DisclosureCard({ icon: Icon, label, children, onOpen, defaultOpen = false, className = "" }: Props) {
  function onToggle(event: SyntheticEvent<HTMLDetailsElement>) {
    if (event.currentTarget.open) onOpen?.();
  }

  return (
    <details open={defaultOpen} onToggle={onToggle} className={cardClasses({ className: `group ${className}` })}>
      {/* group-open:rounded-b-none: when open, the row's hover colour has
          square bottom corners, so it meets the line below it neatly. */}
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-5 py-3 text-lg font-semibold text-ink transition-colors hover:bg-brand-50 group-open:rounded-b-none [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <Icon className="size-5 shrink-0 text-ink-3" />
          {label}
        </span>
        {/* The arrow turns upside down when the card is open. */}
        <ChevronDown className="size-5 shrink-0 text-brand-700 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-line px-5 pb-4">{children}</div>
    </details>
  );
}
