"use client";

import { Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { DisclosureCard } from "@/components/ui/DisclosureCard";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  label: string;
  children: ReactNode;
  /** The mission. Leave out on "Before you start", which isn't a mission. */
  projectId?: string;
  /** The step to remember the help for. Leave out on the Upgrade page. */
  stepId?: string;
};

// "Not working?" help, closed until the learner opens it.
//
// It runs in the browser ("use client") for one reason: opening it is
// remembered for the step. If the learner then presses "I did it!", they
// get "I fixed it!" and extra XP (docs/LEARNING-DESIGN.md section 6),
// because getting unstuck is a real engineering skill.
export function TroubleshootingPanel({ label, children, projectId = "", stepId }: Props) {
  const { markHelpOpened } = useProjectProgress(projectId);

  return (
    <DisclosureCard
      icon={Wrench}
      label={label}
      onOpen={() => {
        if (stepId) markHelpOpened(stepId);
      }}
      className="mt-8"
    >
      {children}
    </DisclosureCard>
  );
}
