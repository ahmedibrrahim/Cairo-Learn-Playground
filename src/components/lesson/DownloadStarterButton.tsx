"use client";

import { Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { InlineCode } from "@/components/ui/InlineCode";

type Props = {
  fileName: string;
  /** The text of the .cairo file (Blockly XML). */
  content: string;
};

// Downloads a starter program. The file's text is already in the page, so the
// browser creates the file itself: no extra request to the server.
export function DownloadStarterButton({ fileName, content }: Props) {
  const t = useTranslations("Step");

  function download() {
    const blob = new Blob([content], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  }

  // A calm light-teal info panel (brand kit section 3.3) with a white
  // secondary button, so it doesn't compete with "I did it!" and "Next".
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-brand-100 bg-brand-50 p-4">
      <button type="button" onClick={download} className={buttonClasses({ variant: "secondary" })}>
        <Download className="size-5" />
        {t("downloadProgram")}
      </button>
      <span className="text-sm text-muted">
        {t("downloadHelp")} <InlineCode>{fileName}</InlineCode>
      </span>
    </div>
  );
}
