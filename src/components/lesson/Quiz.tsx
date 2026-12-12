"use client";

import { BicepsFlexed, CircleCheck, CircleX, Flag, Lightbulb, PartyPopper } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import type { QuizQuestion } from "@/lib/content/types";
import { NewBadges } from "@/components/rewards/NewBadges";
import { useAllProgress, useProjectProgress, type AllProgress } from "@/lib/progress/localProgress";
import { isThemeDone, type MissionInfo } from "@/lib/progress/trailStatus";
import { earnedBadgeIds, type CategoryFacts, type MissionFacts } from "@/lib/rewards/badges";

type Props = {
  projectId: string;
  questions: QuizQuestion[];
  /** Correct answers needed to pass. */
  passMark: number;
  /** Where the "finish" button goes (the theme's missions page). */
  finishHref: string;
  /** What the badge rules need to know about missions and categories. */
  badgeMissions: MissionFacts[];
  badgeCategories: CategoryFacts[];
  /** The mission's theme: its name, and all its missions, to know when passing finishes the theme. */
  theme: { title: string; missions: MissionInfo[] };
};

// The "Reflect" quiz: one question at a time. The learner picks an answer,
// presses Check, and always sees the explanation, right or wrong.
// For now answers are checked in the browser; when rewards become real this
// moves to the server so the answers can't be peeked at.
export function Quiz({
  projectId,
  questions,
  passMark,
  finishHref,
  badgeMissions,
  badgeCategories,
  theme,
}: Props) {
  const t = useTranslations("Quiz");
  const { progress, recordQuiz } = useProjectProgress(projectId);
  const allProgress = useAllProgress();

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  // Badges this quiz has just earned, shown on the result card.
  const [newBadges, setNewBadges] = useState<string[]>([]);
  // true when passing this quiz finished the last mission of the theme.
  const [themeComplete, setThemeComplete] = useState(false);

  const question = questions[index];
  const isLast = index === questions.length - 1;
  const isCorrect = selected === question.answer;

  function check() {
    if (!selected) return;
    setChecked(true);
    if (isCorrect) setScore((s) => s + 1);
  }

  function next() {
    if (isLast) {
      // `score` already includes this question (it was added in check()).
      const passed = score >= passMark;
      const afterPassing = { ...allProgress, [projectId]: { ...progress, quizPassed: true } };
      setNewBadges(passed ? badgesFromPassing(afterPassing) : []);
      // Only when this pass is the one that finishes the theme: lesson pages
      // are never locked, so a learner may pass the last mission's quiz
      // before finishing the others.
      setThemeComplete(
        passed && !isThemeDone(theme.missions, allProgress) && isThemeDone(theme.missions, afterPassing),
      );
      recordQuiz(score, passed);
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setSelected(null);
    setChecked(false);
  }

  // Passing the quiz usually finishes the mission, which can earn a badge:
  // "First Light" after E1, or "Explorer" after the last Explore mission.
  // Badges are worked out from progress, so we compare the list before and
  // after passing. Passing again later adds nothing, so a badge is only
  // announced once.
  function badgesFromPassing(afterPassing: AllProgress): string[] {
    const badgesWith = (all: AllProgress) =>
      earnedBadgeIds({ allProgress: all, missions: badgeMissions, categories: badgeCategories });
    const before = badgesWith(allProgress);
    return badgesWith(afterPassing).filter((id) => !before.includes(id));
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
    setThemeComplete(false);
  }

  if (finished) {
    const passed = score >= passMark;
    return (
      <div aria-live="polite" className={cardClasses({ radius: "xl", className: "p-8 text-center" })}>
        {/* Passing earns a badge-style circle: solid teal with a white icon
            (brand kit section 3.4). Not passing yet gets a softer circle. */}
        <div className="flex justify-center motion-safe:animate-pop">
          {passed ? (
            <span className="grid size-18 place-items-center rounded-full bg-brand-700 text-white">
              <PartyPopper className="size-9" />
            </span>
          ) : (
            <span className="grid size-18 place-items-center rounded-full bg-brand-50 text-brand-700">
              <BicepsFlexed className="size-9" />
            </span>
          )}
        </div>
        <h2 className="mt-4 text-h1-mobile font-bold sm:text-h1">
          {passed ? t("passedTitle") : t("failedTitle")}
        </h2>
        <p className="mt-2 text-xl">{t("score", { score, total: questions.length })}</p>
        <p className="mt-2 text-lg text-muted">
          {passed ? t("passedText") : t("failedText", { passMark })}
        </p>
        {/* The whole theme is finished: a calm, warm message, no ranking.
            The pop only plays for learners who allow motion. */}
        {passed && themeComplete && (
          <div className="mx-auto mt-6 max-w-md rounded-lg bg-brand-50 px-5 py-4 motion-safe:animate-pop">
            <p className="flex items-center justify-center gap-2 text-xl font-bold text-brand-700">
              <Flag aria-hidden="true" className="size-6 shrink-0" />
              {t("themeCompleteTitle")}
            </p>
            <p className="mt-2 text-lg">{t("themeCompleteText", { theme: theme.title })}</p>
          </div>
        )}
        <NewBadges ids={newBadges} className="mx-auto mt-6" />
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {!passed && (
            <button type="button" onClick={restart} className={buttonClasses({ size: "lg" })}>
              {t("tryAgain")}
            </button>
          )}
          {/* After passing, finishing is the screen's one Coral (celebrating) action. */}
          <Link
            href={finishHref}
            className={buttonClasses({ variant: passed ? "action" : "secondary", size: "lg" })}
          >
            {t("backToMissions")}
          </Link>
        </div>
      </div>
    );
  }

  // How each answer card looks (brand kit sections 3.3 and 7.6). Colour is
  // never the only sign: right and wrong answers also get an icon.
  const answerClass = (chosen: boolean, showRight: boolean, showWrong: boolean) =>
    [
      "flex min-h-14 items-center gap-3 rounded-lg border-2 px-4 py-3 text-lg transition-colors",
      showRight
        ? "border-success bg-success-bg" // the right answer, after Check
        : showWrong
          ? "border-danger bg-danger-bg" // the learner's wrong pick, after Check
          : chosen
            ? "border-brand-700 bg-brand-100" // picked, not checked yet
            : "border-line-strong bg-surface",
      // Only clickable (with a teal hover) until the answer is checked.
      checked ? "cursor-default" : "cursor-pointer hover:border-brand-600",
    ].join(" ");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (checked) next();
        else check();
      }}
    >
      <p className="text-base font-semibold text-muted">
        {t("questionOf", { number: index + 1, total: questions.length })}
      </p>
      <fieldset className="mt-2" disabled={checked}>
        {/* The question is a heading inside the legend, so screen readers can
            jump to it. It gets the heading look from globals.css (Ink, Space
            Grotesk) at the H2 size, 24 px. */}
        <legend>
          <h2 className="text-2xl font-bold">{question.prompt}</h2>
        </legend>
        <div className="mt-5 space-y-3">
          {question.options.map((option) => {
            const chosen = selected === option.id;
            const showRight = checked && option.id === question.answer;
            const showWrong = checked && chosen && !isCorrect;
            return (
              <label key={option.id} className={answerClass(chosen, showRight, showWrong)}>
                <input
                  type="radio"
                  name={question.id}
                  value={option.id}
                  checked={chosen}
                  onChange={() => setSelected(option.id)}
                  className="size-5 accent-brand"
                />
                <span className="flex-1">{option.text}</span>
                {showRight && <CircleCheck className="size-6 shrink-0 text-success" />}
                {showWrong && <CircleX className="size-6 shrink-0 text-danger" />}
              </label>
            );
          })}
        </div>
      </fieldset>

      {checked && (
        // Feedback: soft green when right, soft orange ("not quite") when
        // wrong, never red, because mistakes are part of learning (section 8).
        <div
          aria-live="polite"
          className={[
            "mt-6 rounded-lg border p-5",
            isCorrect ? "border-success/25 bg-success-bg" : "border-warning/25 bg-warning-bg",
          ].join(" ")}
        >
          <p
            className={[
              "flex items-center gap-2 text-lg font-bold",
              isCorrect ? "text-success" : "text-warning",
            ].join(" ")}
          >
            {isCorrect ? (
              <CircleCheck className="size-5 shrink-0" />
            ) : (
              <Lightbulb className="size-5 shrink-0" />
            )}
            {isCorrect ? t("correct") : t("notQuite")}
          </p>
          <p className="mt-1 text-lg">{question.explanation}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={!selected}
        className={buttonClasses({ size: "lg", className: "mt-6" })}
      >
        {!checked ? t("check") : isLast ? t("seeResult") : t("nextQuestion")}
      </button>
    </form>
  );
}
