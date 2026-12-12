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

  // ...and scroll the step back to its top. A link can also point at a part
  // of the step, like ".../step-3#think-card-fit" from "My plan" (Invent):
  // then show that part instead.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const target = hash ? document.getElementById(hash) : null;
    if (target && stepPanel.current?.contains(target)) target.scrollIntoView({ block: "start" });
    else stepPanel.current?.scrollTo({ top: 0 });
  }, [pathname]);

  // The active tab is Teal 700 with a 3 px teal line under it (brand kit
  // section 7.3); the other tab is muted and turns teal on hover.
  const tabClass = (active: boolean) =>
    [
      "min-h-12 flex-1 border-b-3 font-semibold transition-colors",
      active ? "border-brand-700 text-brand-700" : "border-transparent text-muted hover:text-brand-700",
    ].join(" ");

  return (
    <div className="flex h-[calc(100dvh-var(--header-height))] flex-col lg:flex-row">
      {/* Tabs: small screens only. */}
      <div role="tablist" aria-label={t("tabsLabel")} className="flex border-b border-line bg-surface lg:hidden">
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

      {/* The step. On large screens it is the "start" column (left in English, right in Arabic).
          It is a white panel (bg-surface), so the light teal boxes in the
          lesson stand out clearly. */}
      <div
        ref={stepPanel}
        id="panel-step"
        role="tabpanel"
        aria-labelledby="tab-step"
        className={`${tab === "step" ? "block" : "hidden"} min-h-0 flex-1 overflow-y-auto bg-surface lg:block lg:max-w-xl lg:flex-none lg:basis-[42%] lg:border-e lg:border-line xl:max-w-2xl`}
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
          className="min-h-0 w-full flex-1 border-0 bg-surface"
        />
        <p className="border-t border-line bg-mist px-4 py-2 text-sm text-muted">
          {t("trouble")}{" "}
          <a
            href={playgroundUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
          >
            {t("openInNewTab")}
          </a>
        </p>
      </div>
    </div>
  );
}
