"use client";

import { useTranslations } from "next-intl";
import { cardClasses } from "@/components/ui/cardClasses";
import type { AllProgress } from "@/lib/progress/localProgress";
import { XP_SOURCES, totalXpBySource } from "@/lib/rewards/xp";

// Two small pictures of the learner's OWN progress (never compared with
// anyone else): where their XP came from, and how their guesses went.
// They are drawn with plain HTML boxes, no chart library.
//
// Colours (checked with a colour-blindness checker): bright Teal and Level
// purple are easy to tell apart for everyone. Teal is a little light on
// white, so every value is also written as text next to or inside its
// bar. Guesses use no red or green, because a guess is never wrong.

export function JournalCharts({ allProgress }: { allProgress: AllProgress }) {
  const t = useTranslations("Journal");

  return (
    <section aria-labelledby="charts-title" className="mt-10">
      <h2 id="charts-title" className="text-2xl font-bold">
        {t("chartsTitle")}
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <XpSourcesChart allProgress={allProgress} />
        <GuessesChart allProgress={allProgress} />
      </div>
    </section>
  );
}

// "Where your XP came from": one bar per kind of action, biggest first.
// Kinds with no XP yet stay in the list without a bar, so the learner also
// sees what else earns XP.
function XpSourcesChart({ allProgress }: { allProgress: AllProgress }) {
  const t = useTranslations("Journal");
  const bySource = totalXpBySource(allProgress);
  const largest = Math.max(...Object.values(bySource), 1);
  // Biggest first; kinds at zero keep their usual order at the end.
  const rows = [...XP_SOURCES].sort((a, b) => bySource[b] - bySource[a]);

  return (
    <div className={cardClasses({ className: "p-5" })}>
      <h3 className="text-lg font-bold">{t("xpChartTitle")}</h3>
      <ul className="mt-4 space-y-3">
        {rows.map((source) => {
          const xp = bySource[source];
          // The longest bar fills 60% of the row, leaving room for its
          // number at the tip (in either language).
          const width = (xp / largest) * 60;
          return (
            <li
              key={source}
              className="grid gap-1"
              title={`${t(`xpSources.${source}`)}: ${t("xpValue", { xp })}`}
            >
              <span className="text-base text-ink">{t(`xpSources.${source}`)}</span>
              <span className="flex items-center gap-2">
                {xp > 0 && (
                  // The bar grows from the start side (it mirrors in Arabic),
                  // with a rounded end at the tip.
                  <span
                    aria-hidden="true"
                    className="h-4 shrink-0 rounded-e-sm bg-brand transition-[width] duration-250"
                    style={{ width: `${width}%` }}
                  />
                )}
                <span
                  className={["text-sm font-semibold whitespace-nowrap", xp > 0 ? "text-ink" : "text-muted"].join(" ")}
                >
                  {t("xpValue", { xp })}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// "How your guesses went": one bar split into parts: guesses that were
// right, guesses where the robot surprised the learner ("not quite" and
// "something else happened" together), and guesses not checked yet.
function GuessesChart({ allProgress }: { allProgress: AllProgress }) {
  const t = useTranslations("Journal");

  const counts = { right: 0, surprised: 0, notChecked: 0 };
  for (const progress of Object.values(allProgress)) {
    for (const guess of Object.values(progress.guesses)) {
      if (guess.check === "yes") counts.right += 1;
      else if (guess.check) counts.surprised += 1;
      else counts.notChecked += 1;
    }
  }
  const total = counts.right + counts.surprised + counts.notChecked;

  // Each part: its colour, and a text colour that is easy to read on it.
  const parts = [
    { id: "right", count: counts.right, fill: "bg-brand", text: "text-ink" },
    { id: "surprised", count: counts.surprised, fill: "bg-level", text: "text-white" },
    { id: "notChecked", count: counts.notChecked, fill: "bg-locked", text: "text-ink" },
  ] as const;
  // A part's number is printed inside it only when the part is wide enough.
  const fitsInside = (count: number) => count / total >= 0.12;
  const summary = parts.map((part) => `${t(`guessParts.${part.id}`)}: ${part.count}`).join(". ");

  return (
    <div className={cardClasses({ className: "p-5" })}>
      <h3 className="text-lg font-bold">{t("guessChartTitle")}</h3>

      {total === 0 ? (
        <p className="mt-4 text-base text-muted">{t("guessChartEmpty")}</p>
      ) : (
        <>
          <p className="mt-1 text-base text-muted">{t("guessTotal", { count: total })}</p>
          {/* role="img" + aria-label: screen readers hear every part's number. */}
          <div role="img" aria-label={summary} className="mt-4 flex h-7 gap-0.5">
            {parts
              .filter((part) => part.count > 0)
              .map((part) => (
                <span
                  key={part.id}
                  title={`${t(`guessParts.${part.id}`)}: ${part.count}`}
                  className={`flex items-center rounded-sm px-2 text-sm font-bold ${part.fill} ${part.text}`}
                  style={{ flexGrow: part.count, flexBasis: 0 }}
                >
                  {fitsInside(part.count) && part.count}
                </span>
              ))}
          </div>
          {/* The legend names the parts in bar order. A number too big for
              its part is shown here instead. */}
          <ul className="mt-3 space-y-1.5">
            {parts
              .filter((part) => part.count > 0)
              .map((part) => (
                <li key={part.id} className="flex items-center gap-2 text-base">
                  <span aria-hidden="true" className={`size-3.5 shrink-0 rounded-full ${part.fill}`} />
                  {t(`guessParts.${part.id}`)}
                  {!fitsInside(part.count) && <span className="font-semibold">({part.count})</span>}
                </li>
              ))}
          </ul>
          {counts.surprised > 0 && (
            <p className="mt-3 text-base font-semibold text-brand-700">{t("guessChartNote")}</p>
          )}
        </>
      )}
    </div>
  );
}
