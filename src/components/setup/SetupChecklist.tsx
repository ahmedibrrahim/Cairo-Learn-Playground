"use client";

import { ArrowRight, Check, ChevronDown, PartyPopper } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useSetupProgress } from "@/lib/progress/setupProgress";

type Props = {
  kitId: string;
  /** The parts in order, with their content already drawn by the server. */
  parts: { id: string; title: string; content: ReactNode }[];
  /** Where "Go to my missions" goes. */
  missionsHref: string;
};

// The part named at the end of the address, e.g. "#safety" -> "safety".
function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}
const readHash = () => window.location.hash.slice(1);

// The "Before you start" checklist: one card per part that opens and closes.
// "It's ready!" ticks a part, closes it and opens the next one. Ticks are
// saved in this browser. Nothing here blocks the missions.
//
// Until the learner opens or closes something, one part is open: the one in
// the address (a lesson can link straight to "#safety"), or else the first
// part that isn't ready.
export function SetupChecklist({ kitId, parts, missionsHref }: Props) {
  const t = useTranslations("Setup");
  const { ready, setPartReady } = useSetupProgress(kitId);
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => "");
  const [openParts, setOpenParts] = useState<string[] | null>(null);
  const summaries = useRef(new Map<string, HTMLElement>());

  const isReady = (id: string) => ready.includes(id);
  const readyCount = parts.filter((part) => isReady(part.id)).length;
  const allReady = readyCount === parts.length;

  const startPart = parts.find((part) => part.id === hash) ?? parts.find((part) => !isReady(part.id));
  const startOpen = startPart ? [startPart.id] : [];
  const open = openParts ?? startOpen;

  function toggleOpen(id: string) {
    setOpenParts((current) => {
      const now = current ?? startOpen;
      return now.includes(id) ? now.filter((other) => other !== id) : [...now, id];
    });
  }

  function markReady(id: string) {
    setPartReady(id, true);
    // Open the next part that isn't ready, and move the keyboard there.
    const next = parts.find((part) => part.id !== id && !isReady(part.id));
    setOpenParts(next ? [next.id] : []);
    const focusOn = summaries.current.get(next?.id ?? id);
    requestAnimationFrame(() => focusOn?.focus());
  }

  return (
    <>
      <ProgressBar value={readyCount} max={parts.length} label={t("progress", { done: readyCount, total: parts.length })} />

      <ol className="mt-6 space-y-4">
        {parts.map((part, index) => {
          const done = isReady(part.id);
          return (
            // The id lets a link jump to this part, e.g. "...#safety".
            <li key={part.id} id={part.id} className="scroll-mt-4">
              <details open={open.includes(part.id)} className={cardClasses({ radius: "xl", className: "group/part" })}>
                <summary
                  ref={(element) => {
                    if (element) summaries.current.set(part.id, element);
                  }}
                  // We open and close it ourselves, so React always knows
                  // which parts are open.
                  onClick={(event) => {
                    event.preventDefault();
                    toggleOpen(part.id);
                  }}
                  className="flex cursor-pointer list-none items-center gap-4 rounded-xl p-5 transition-colors hover:bg-brand-50 group-open/part:rounded-b-none [&::-webkit-details-marker]:hidden"
                >
                  {/* The part's number, or a check when it is ready (brand
                      kit section 7.7). The words "Ready" say it as well. */}
                  <span
                    aria-hidden="true"
                    className={`grid size-10 shrink-0 place-items-center rounded-full border-2 border-brand-700 font-display font-bold ${
                      done ? "bg-brand-700 text-white" : "bg-surface text-brand-700"
                    }`}
                  >
                    {done ? <Check className="size-5" /> : index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <h2 className="text-xl font-bold">{part.title}</h2>
                    {done && <span className="block text-base font-semibold text-success">{t("ready")}</span>}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-6 shrink-0 text-brand-700 transition-transform group-open/part:rotate-180"
                  />
                </summary>

                <div className="border-t border-line px-5 pb-6 pt-3 text-lg">
                  {part.content}
                  {done ? (
                    <button
                      type="button"
                      onClick={() => setPartReady(part.id, false)}
                      className={buttonClasses({ variant: "secondary", className: "mt-6" })}
                    >
                      {t("notReadyYet")}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => markReady(part.id)}
                      className={buttonClasses({ variant: "secondary", className: "mt-6" })}
                    >
                      <Check className="size-5" />
                      {t("markReady")}
                    </button>
                  )}
                </div>
              </details>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex flex-col items-start gap-4">
        {/* aria-live: screen readers announce it when the last part is ready. */}
        <p aria-live="polite" className="text-xl font-bold text-brand-700">
          {allReady && (
            <span className="inline-flex items-center gap-2 motion-safe:animate-pop">
              <PartyPopper aria-hidden="true" className="size-6" />
              {t("allReady")}
            </span>
          )}
        </p>
        <Link href={missionsHref} className={buttonClasses({ size: "lg" })}>
          {t("toMissions")}
          <ArrowRight className="size-5 rtl:-scale-x-100" />
        </Link>
      </div>
    </>
  );
}
