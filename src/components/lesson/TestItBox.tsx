import type { ReactNode } from "react";

// The step's check: what the learner should see when the step worked.
export function TestItBox({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section
      aria-label={label}
      className="mt-8 rounded-2xl border-s-8 border-brand bg-brand/10 p-5 [&_p]:my-1"
    >
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-brand-dark">
        <span aria-hidden="true">✅</span>
        {label}
      </h2>
      <div className="mt-1 text-lg">{children}</div>
    </section>
  );
}
