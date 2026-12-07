"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import type { QuizQuestion } from "@/lib/content/types";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  questions: QuizQuestion[];
  /** Correct answers needed to pass. */
  passMark: number;
  /** Where the "finish" button goes (the pathway page). */
  finishHref: string;
};

// The "Reflect" quiz: one question at a time. The learner picks an answer,
// presses Check, and always sees the explanation, right or wrong.
// For now answers are checked in the browser; when rewards become real this
// moves to the server so the answers can't be peeked at.
export function Quiz({ projectId, questions, passMark, finishHref }: Props) {
  const t = useTranslations("Quiz");
  const { recordQuiz } = useProjectProgress(projectId);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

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
      recordQuiz(score, score >= passMark);
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setSelected(null);
    setChecked(false);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const passed = score >= passMark;
    return (
      <div aria-live="polite" className="rounded-3xl bg-brand/10 p-8 text-center">
        <p aria-hidden="true" className="text-6xl motion-safe:animate-pop">
          {passed ? "🎉" : "💪"}
        </p>
        <h2 className="mt-4 text-3xl font-extrabold text-brand-dark">
          {passed ? t("passedTitle") : t("failedTitle")}
        </h2>
        <p className="mt-2 text-xl">{t("score", { score, total: questions.length })}</p>
        <p className="mt-2 text-neutral-700">
          {passed ? t("passedText") : t("failedText", { passMark })}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {!passed && (
            <button
              type="button"
              onClick={restart}
              className="min-h-12 rounded-full bg-brand-dark px-8 text-lg font-bold text-white hover:bg-brand-dark/90"
            >
              {t("tryAgain")}
            </button>
          )}
          <Link
            href={finishHref}
            className={
              passed
                ? "inline-flex min-h-12 items-center rounded-full bg-brand-dark px-8 text-lg font-bold text-white hover:bg-brand-dark/90"
                : "inline-flex min-h-12 items-center rounded-full border-2 border-brand-dark px-8 text-lg font-bold text-brand-dark hover:bg-white"
            }
          >
            {t("backToPathway")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (checked) next();
        else check();
      }}
    >
      <p className="font-bold text-neutral-600">
        {t("questionOf", { number: index + 1, total: questions.length })}
      </p>
      <fieldset className="mt-2" disabled={checked}>
        <legend className="text-2xl font-extrabold text-neutral-900">{question.prompt}</legend>
        <div className="mt-5 space-y-3">
          {question.options.map((option) => {
            const chosen = selected === option.id;
            const showRight = checked && option.id === question.answer;
            const showWrong = checked && chosen && !isCorrect;
            return (
              <label
                key={option.id}
                className={[
                  "flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 text-lg",
                  showRight
                    ? "border-green-700 bg-green-50"
                    : showWrong
                      ? "border-red-700 bg-red-50"
                      : chosen
                        ? "border-brand-dark bg-brand/10"
                        : "border-neutral-200 bg-white hover:border-brand",
                  checked ? "cursor-default" : "",
                ].join(" ")}
              >
                <input
                  type="radio"
                  name={question.id}
                  value={option.id}
                  checked={chosen}
                  onChange={() => setSelected(option.id)}
                  className="size-5 accent-brand-dark"
                />
                <span className="flex-1">{option.text}</span>
                {showRight && <span aria-hidden="true">✅</span>}
                {showWrong && <span aria-hidden="true">❌</span>}
              </label>
            );
          })}
        </div>
      </fieldset>

      {checked && (
        <div
          aria-live="polite"
          className={`mt-6 rounded-2xl p-5 ${isCorrect ? "bg-green-50 ring-1 ring-green-300" : "bg-amber-50 ring-1 ring-amber-300"}`}
        >
          <p className="text-lg font-extrabold">{isCorrect ? t("correct") : t("notQuite")}</p>
          <p className="mt-1">{question.explanation}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={!selected}
        className="mt-6 min-h-12 rounded-full bg-brand-dark px-8 text-lg font-bold text-white hover:bg-brand-dark/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {!checked ? t("check") : isLast ? t("seeResult") : t("nextQuestion")}
      </button>
    </form>
  );
}
