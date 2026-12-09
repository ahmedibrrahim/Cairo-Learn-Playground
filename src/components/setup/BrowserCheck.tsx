"use client";

import { CircleCheck, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useComputer } from "@/lib/useComputer";

// Says if the browser the learner is using right now can send programs to
// the robot, and what to do if it can't. Green with a check, or orange with
// a warning sign: the icon and the words say it too, never colour alone.
export function BrowserCheck() {
  const t = useTranslations("Setup.browser");
  const computer = useComputer();
  if (!computer) return null; // not known yet (on the server)

  const works = computer.browser === "works";
  const Icon = works ? CircleCheck : TriangleAlert;
  return (
    <p
      className={`my-4 flex items-start gap-3 rounded-md border p-4 font-medium ${
        works ? "border-success/25 bg-success-bg text-success" : "border-warning/25 bg-warning-bg text-warning"
      }`}
    >
      <Icon aria-hidden="true" className="mt-1 size-5 shrink-0" />
      {t(computer.browser)}
    </p>
  );
}
