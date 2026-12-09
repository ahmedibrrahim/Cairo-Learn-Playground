"use client";

import { ChevronDown, Wrench } from "lucide-react";
import type { ReactNode, SyntheticEvent } from "react";
import { cardClasses } from "@/components/ui/cardClasses";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  label: string;
  children: ReactNode;
  /** The mission. Leave out on "Before you start", which isn't a mission. */
  projectId?: string;
  /** The step to remember the help for. Leave out on the Upgrade page. */
  stepId?: string;
};

// "Not working?" help, closed until the learner opens it. <details> and
// <summary> are built into the browser: they work with a keyboard and
// screen readers without any JavaScript.
// It looks like a card (brand kit section 7.2); the clickable row turns
// light teal on hover.
//
// It runs in the browser ("use client") for one reason: opening it is
// remembered for the step. If the learner then presses "I did it!", they
// get "I fixed it!" and extra XP (docs/LEARNING-DESIGN.md section 6),
// because getting unstuck is a real engineering skill.
export function TroubleshootingPanel({ label, children, projectId = "", stepId }: Props) {
  const { markHelpOpened } = useProjectProgress(projectId);

  function onToggle(event: SyntheticEvent<HTMLDetailsElement>) {
    if (event.currentTarget.open && stepId) markHelpOpened(stepId);
  }

  return (
    <details onToggle={onToggle} className={cardClasses({ className: "group mt-8" })}>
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
