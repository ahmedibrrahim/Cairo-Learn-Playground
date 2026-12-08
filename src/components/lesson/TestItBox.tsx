import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";

// The step's check: what the learner should see when the step worked.
// A light teal box with a teal check icon (brand kit sections 3.3 and 6.3).
export function TestItBox({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section
      aria-label={label}
      className="mt-8 rounded-lg border border-brand-100 bg-brand-50 p-5 [&_p]:my-1"
    >
      {/* tracking-normal: no negative letter-spacing on headings under 24 px. */}
      <h2 className="flex items-center gap-2 text-lg font-semibold tracking-normal">
        <CircleCheck className="size-5 shrink-0 text-brand-700" />
        {label}
      </h2>
      <div className="mt-1 text-lg">{children}</div>
    </section>
  );
}
