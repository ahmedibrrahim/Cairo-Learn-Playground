"use client";

import { PartyPopper, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { Chip } from "@/components/ui/Chip";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { CategoryId, Checklist } from "@/lib/content/types";
import { useProjectProgress } from "@/lib/progress/localProgress";
import { XP } from "@/lib/rewards/rules";

type Props = {
  projectId: string;
  items: Checklist["items"];
  /** "design" or "invent": the words of the title and of the "all ready" line. */
  category: CategoryId;
};

// What a Design or Invent mission asks for (docs/LEARNING-DESIGN.md section
// 5.5): one tick box per item, ticked by the learner, because there is no
// automatic check yet. Ticks are saved straight away. Ticking every item earns
// XP, and un-ticking one takes it back, like un-marking a step. Nothing here
// blocks the next page.
export function MissionChecklist({ projectId, items, category }: Props) {
  const t = useTranslations("Checklist");
  const { progress, setChecklistItem } = useProjectProgress(projectId);
  const itemIds = items.map((item) => item.id);
  const ticked = itemIds.filter((id) => progress.checklist?.ticked.includes(id));

  return (
    <>
      <ProgressBar
        value={ticked.length}
        max={items.length}
        label={t("progress", { done: ticked.length, total: items.length })}
      />

      {/* A fieldset groups the tick boxes, and its legend gives the group a
          name for screen readers. The page title already shows it. */}
      <fieldset className="mt-5 space-y-3">
        <legend className="sr-only">{category === "invent" ? t("titleInvent") : t("title")}</legend>
        {items.map((item) => {
          const isTicked = ticked.includes(item.id);
          return (
            // The whole row is the label, so tapping anywhere on it ticks the box.
            <label
              key={item.id}
              className={[
                "flex min-h-14 cursor-pointer items-start gap-3 rounded-lg border-2 px-4 py-3 text-lg transition-colors",
                isTicked
                  ? "border-brand-700 bg-brand-50"
                  : "border-line bg-surface hover:border-brand-600 hover:bg-brand-50",
              ].join(" ")}
            >
              <input
                type="checkbox"
                checked={isTicked}
                onChange={(event) => setChecklistItem(item.id, event.target.checked, itemIds)}
                className="mt-1 size-5 shrink-0 accent-brand"
              />
              <span className="min-w-0 flex-1">{item.text}</span>
            </label>
          );
        })}
      </fieldset>

      {/* aria-live: screen readers announce the message when it appears.
          min-h-8 keeps its place, so the buttons below don't jump. */}
      <p aria-live="polite" className="mt-5 min-h-8 text-lg font-bold text-brand-700">
        {ticked.length === items.length && (
          <span className="inline-flex flex-wrap items-center gap-2 motion-safe:animate-pop">
            <PartyPopper className="size-5" />
            {category === "invent" ? t("allReadyInvent") : t("allReady")}
            <Chip tone="xp" icon={<Star />}>
              {t("xpEarned", { xp: XP.checklistComplete })}
            </Chip>
          </span>
        )}
      </p>
    </>
  );
}
