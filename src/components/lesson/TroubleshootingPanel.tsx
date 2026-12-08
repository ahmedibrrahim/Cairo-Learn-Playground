import { ChevronDown, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { cardClasses } from "@/components/ui/cardClasses";

// "Not working?" help, closed until the learner opens it. <details> and
// <summary> are built into the browser: they work with a keyboard and
// screen readers without any JavaScript.
// It looks like a card (brand kit section 7.2); the clickable row turns
// light teal on hover.
export function TroubleshootingPanel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className={cardClasses({ className: "group mt-8" })}>
      {/* group-open:rounded-b-none: when open, the row's hover colour has
          square bottom corners, so it meets the line below it neatly. */}
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-5 py-3 text-lg font-semibold text-ink transition-colors hover:bg-brand-50 group-open:rounded-b-none [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <Wrench className="size-5 shrink-0 text-ink-3" />
          {label}
        </span>
        {/* The arrow turns upside down when the panel is open. */}
        <ChevronDown className="size-5 shrink-0 text-brand-700 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-line px-5 pb-4">{children}</div>
    </details>
  );
}
