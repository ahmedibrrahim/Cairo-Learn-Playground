"use client";

import { Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { buttonClasses } from "@/components/ui/buttonClasses";
import type { AgentDownload as DownloadId } from "@/lib/content/types";
import { useComputer } from "@/lib/useComputer";

type System = "windows" | "mac";

type Props = {
  /** The download address for each kind of computer. */
  links: Record<DownloadId, string>;
  /** The page with every version, for Linux and older versions. */
  releasesUrl: string;
  /** The install steps for each system, already drawn by the server. */
  steps: Record<System, ReactNode>;
};

// Installing the Cairo Code Agent: choose Windows or Mac, download the right
// file, then follow that system's steps. The learner's own system is chosen
// for them, and they can switch, e.g. to install it on another computer.
// A Mac doesn't say which chip it has, so Mac shows two buttons with help.
export function AgentDownload({ links, releasesUrl, steps }: Props) {
  const t = useTranslations("Setup.download");
  const computer = useComputer();
  const [chosen, setChosen] = useState<System | null>(null);
  const system: System = chosen ?? (computer?.system === "mac" ? "mac" : "windows");

  const button = (id: DownloadId) => (
    <a href={links[id]} className={buttonClasses()}>
      <Download className="size-5" />
      {t(id)}
    </a>
  );

  return (
    <div className="mt-5">
      <p id="system-label" className="font-semibold">
        {t("whichComputer")}
      </p>
      <div role="group" aria-labelledby="system-label" className="mt-2 flex flex-wrap gap-2">
        {(["windows", "mac"] as const).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={system === id}
            onClick={() => setChosen(id)}
            className={`min-h-11 rounded-full border-2 px-5 font-semibold transition-colors ${
              system === id
                ? "border-brand-700 bg-brand-100 text-brand-800"
                : "border-line bg-surface text-ink-3 hover:border-brand-600"
            }`}
          >
            {t(`systems.${id}`)}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-brand-100 bg-brand-50 p-4">
        {system === "windows" ? (
          button("windows")
        ) : (
          <>
            <div className="flex flex-wrap gap-3">
              {button("macApple")}
              {button("macIntel")}
            </div>
            <p className="mt-3 text-base text-ink-3">{t("macHelp")}</p>
          </>
        )}
        <p className="mt-3 text-base text-ink-3">
          {t("linux")}{" "}
          <a
            href={releasesUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
          >
            {t("allVersions")}
          </a>
        </p>
      </div>

      {steps[system]}
    </div>
  );
}
