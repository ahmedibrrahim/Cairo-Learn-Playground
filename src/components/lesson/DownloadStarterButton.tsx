"use client";

import { useTranslations } from "next-intl";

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

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-dashed border-brand/50 p-4">
      <button
        type="button"
        onClick={download}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-dark px-5 font-bold text-white hover:bg-brand-dark/90"
      >
        <span aria-hidden="true">⬇</span>
        {t("downloadProgram")}
      </button>
      <span className="text-sm text-neutral-700">
        {t("downloadHelp")} <code dir="ltr" className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.9em]">{fileName}</code>
      </span>
    </div>
  );
}
