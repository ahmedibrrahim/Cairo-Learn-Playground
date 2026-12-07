"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";

type Props = {
  playgroundUrl: string;
  /** The step (or Upgrade) content. */
  children: ReactNode;
};

// The lesson workspace: the step on one side, the Cairo Coding Playground on
// the other. On small screens they become two tabs.
//
// This component lives in a *layout*, so it stays on screen while the learner
// moves between steps. That keeps the playground (and the blocks in it)
// loaded instead of starting over on every step.
export function WorkspaceShell({ playgroundUrl, children }: Props) {
  const t = useTranslations("Workspace");
  const pathname = usePathname();
  const [tab, setTab] = useState<"step" | "playground">("step");
  const stepPanel = useRef<HTMLDivElement>(null);

  // When the learner goes to another step, show the step tab again.
  // (Adjusting state during render is React's recommended way to react to a
  // changed value without an extra effect.)
  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) {
    setShownPath(pathname);
    setTab("step");
  }

  // ...and scroll the step back to its top.
  useEffect(() => {
    stepPanel.current?.scrollTo({ top: 0 });
  }, [pathname]);

  const tabClass = (active: boolean) =>
    [
      "flex-1 min-h-12 border-b-4 font-bold",
      active ? "border-brand-dark text-brand-dark" : "border-transparent text-neutral-600",
    ].join(" ");

  return (
    <div className="flex h-[calc(100dvh-var(--header-height))] flex-col lg:flex-row">
      {/* Tabs: small screens only. */}
      <div role="tablist" aria-label={t("tabsLabel")} className="flex border-b border-neutral-200 bg-white lg:hidden">
        <button
          type="button"
          role="tab"
          id="tab-step"
          aria-selected={tab === "step"}
          aria-controls="panel-step"
          onClick={() => setTab("step")}
          className={tabClass(tab === "step")}
        >
          {t("stepTab")}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-playground"
          aria-selected={tab === "playground"}
          aria-controls="panel-playground"
          onClick={() => setTab("playground")}
          className={tabClass(tab === "playground")}
        >
          {t("playgroundTab")}
        </button>
      </div>

      {/* The step. On large screens it is the "start" column (left in English, right in Arabic). */}
      <div
        ref={stepPanel}
        id="panel-step"
        role="tabpanel"
        aria-labelledby="tab-step"
        className={`${tab === "step" ? "block" : "hidden"} min-h-0 flex-1 overflow-y-auto lg:block lg:max-w-xl lg:flex-none lg:basis-[42%] lg:border-e lg:border-neutral-200 xl:max-w-2xl`}
      >
        {children}
      </div>

      {/* The playground. Hidden with CSS (not removed) so it never reloads. */}
      <div
        id="panel-playground"
        role="tabpanel"
        aria-labelledby="tab-playground"
        className={`${tab === "playground" ? "flex" : "hidden"} min-h-0 flex-1 flex-col lg:flex`}
      >
        <iframe
          src={playgroundUrl}
          title={t("playgroundTitle")}
          // Lets the playground talk to the Cairo Code Agent on this computer.
          allow="local-network-access; local-network; loopback-network"
          className="min-h-0 w-full flex-1 border-0 bg-white"
        />
        <p className="border-t border-neutral-200 bg-neutral-50 px-4 py-2 text-sm text-neutral-700">
          {t("trouble")}{" "}
          <a href={playgroundUrl} target="_blank" rel="noreferrer" className="font-bold text-brand-dark underline">
            {t("openInNewTab")}
          </a>
        </p>
      </div>
    </div>
  );
}
