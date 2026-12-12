"use client";

import { Check } from "lucide-react";
import { cardClasses } from "@/components/ui/cardClasses";
import type { Rubric } from "@/lib/content/types";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  rubric: Rubric;
};

// The self-review under an Invent checklist (docs/LEARNING-DESIGN.md section
// 5.5): one row per criterion, with a tap button for each level ("Getting
// there", "Done", "Above and beyond"). The chosen level's description shows
// under its row, so the learner sees what it means.
//
// It is for the learner's own eyes: never marked, never required, and it
// earns no XP. One tap per criterion; tapping another level changes it, and
// tapping the chosen one again takes it away. It is saved straight away and
// goes to My Invention Lab.
export function SelfReviewRubric({ projectId, rubric }: Props) {
  const { progress, setRubricLevel } = useProjectProgress(projectId);
  const chosen = progress.checklist?.rubric ?? {};

  return (
    <section aria-labelledby="rubric-prompt" className={cardClasses({ className: "mt-6 p-5" })}>
      <h2 id="rubric-prompt" className="text-xl font-semibold tracking-normal">
        {rubric.prompt}
      </h2>
      <ul className="mt-4 space-y-5">
        {rubric.criteria.map((criterion) => {
          const level = chosen[criterion.id];
          const nameId = `rubric-${criterion.id}`;
          return (
            <li key={criterion.id}>
              <p id={nameId} className="text-lg font-semibold">
                {criterion.name}
              </p>
              {/* One column per level. A group with the criterion's name, so
                  screen readers say which row a button belongs to. */}
              <div
                role="group"
                aria-labelledby={nameId}
                className="mt-2 grid gap-2"
                style={{ gridTemplateColumns: `repeat(${rubric.levels.length}, minmax(0, 1fr))` }}
              >
                {rubric.levels.map((name, index) => {
                  const selected = level === index;
                  return (
                    <button
                      key={index}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setRubricLevel(criterion.id, selected ? undefined : index)}
                      className={[
                        "flex min-h-12 items-center justify-center gap-1.5 rounded-lg border-2 px-2 py-2 text-center text-base font-semibold transition-colors",
                        selected
                          ? "border-brand-700 bg-brand-50 text-ink"
                          : "border-line bg-surface text-ink hover:border-brand-600 hover:bg-brand-50",
                      ].join(" ")}
                    >
                      {/* A check as well as the colour, so colour is never the only sign. */}
                      {selected && <Check aria-hidden="true" className="size-4 shrink-0 text-brand-700" />}
                      {name}
                    </button>
                  );
                })}
              </div>
              {/* aria-live: the description is read out when a level is chosen. */}
              <p aria-live="polite" className="mt-2 text-base text-ink-3">
                {level !== undefined && criterion.levels[level]}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
