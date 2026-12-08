import { ChevronDown, Wrench } from "lucide-react";
import type { ReactNode } from "react";

// "Not working?" help, closed until the learner opens it. <details> and
// <summary> are built into the browser: they work with a keyboard and
// screen readers without any JavaScript.
export function TroubleshootingPanel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group mt-8 rounded-2xl border-2 border-neutral-200 bg-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-3 text-lg font-bold text-neutral-800 hover:bg-neutral-50 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <Wrench className="size-5 shrink-0 text-ink-3" />
          {label}
        </span>
        {/* The arrow turns upside down when the panel is open. */}
        <ChevronDown className="size-5 shrink-0 text-brand-700 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-neutral-200 px-5 pb-4">{children}</div>
    </details>
  );
}
