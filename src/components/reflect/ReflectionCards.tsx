"use client";

import { ArrowLeft, ArrowRight, Check, PencilLine, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { ScreenDots } from "@/components/ui/ScreenDots";
import { TapOption } from "@/components/ui/TapOption";
import type { ReflectQuestion, Reflection } from "@/lib/content/types";
import { useProjectProgress } from "@/lib/progress/localProgress";
import { XP } from "@/lib/rewards/rules";

type Props = {
  projectId: string;
  reflection: Reflection;
  /** Where "Next: the quiz" goes. */
  quizHref: string;
};

/** Answers by question id: an option's position for taps, words for text. */
type Answers = Record<string, number | string>;

/** The longest text answer if reflect.json doesn't say (Explore and Design). */
const DEFAULT_MAX_CHARS = 80;

// The reflection after the last step, before the quiz
// (docs/LEARNING-DESIGN.md section 5.4). One question per screen, with a dots
// row. Nothing is marked right or wrong, and every question can be skipped.
// Answers are saved together when the learner reaches the end. Finishing
// with at least one answer earns XP once; skipping everything earns none,
// but the quiz is still open.
// A learner who comes back later starts on the last screen, with their
// answers and "Change my answers".
export function ReflectionCards({ projectId, reflection, quizHref }: Props) {
  const t = useTranslations("Reflect");
  const { progress, saveReflection } = useProjectProgress(projectId);
  const { questions } = reflection;
  const doneScreen = questions.length;

  // null until the learner moves (like the story): then a returning learner
  // starts on the last screen, and a new one on the first question.
  const [chosenScreen, setChosenScreen] = useState<number | null>(null);
  const screen = chosenScreen ?? (progress.reflection ? doneScreen : 0);

  // Answers being changed right now. Until the learner taps something, they
  // are the saved answers (or none).
  const [draft, setDraft] = useState<Answers | null>(null);
  const answers: Answers = draft ?? progress.reflection?.answers ?? {};

  // After moving to another screen, put the keyboard focus on the new card.
  const cardRef = useRef<HTMLDivElement>(null);
  function goTo(next: number) {
    setChosenScreen(next);
    requestAnimationFrame(() => cardRef.current?.focus());
  }

  function setAnswer(id: string, value: number | string) {
    setDraft({ ...answers, [id]: value });
  }

  // Save what was answered (empty text lines don't count), then show the end.
  function finish() {
    const kept = Object.fromEntries(
      Object.entries(answers)
        .map(([id, value]) => [id, typeof value === "string" ? value.trim() : value] as const)
        .filter(([, value]) => value !== ""),
    );
    if (Object.keys(kept).length > 0) saveReflection(kept);
    setDraft(null);
    goTo(doneScreen);
  }

  const question = questions[screen];
  const answered = question ? hasAnswer(answers[question.id]) : false;
  const isLast = screen === questions.length - 1;

  return (
    <>
      {screen < doneScreen && (
        <div className="flex items-center justify-between gap-3">
          <ScreenDots total={questions.length} current={screen} />
          <p className="text-sm font-semibold text-muted">
            {t("questionOf", { number: screen + 1, total: questions.length })}
          </p>
        </div>
      )}

      {/* tabIndex -1: code can move the focus here (see goTo), but the Tab
          key doesn't stop on it. */}
      <div
        ref={cardRef}
        tabIndex={-1}
        className={cardClasses({ radius: "xl", className: "mt-3 p-5 focus-visible:outline-offset-4 sm:p-8" })}
      >
        {question && (
          <QuestionScreen
            question={question}
            value={answers[question.id]}
            onAnswer={(value) => setAnswer(question.id, value)}
          />
        )}

        {screen === doneScreen && (
          <DoneScreen questions={questions} answers={progress.reflection?.answers ?? null} />
        )}
      </div>

      {/* Back / Next for the questions. */}
      {question && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {screen > 0 ? (
            <button type="button" onClick={() => goTo(screen - 1)} className={buttonClasses({ variant: "secondary" })}>
              <ArrowLeft className="size-5 rtl:-scale-x-100" />
              {t("back")}
            </button>
          ) : (
            <span />
          )}
          {/* Every question can be skipped: never blocked. */}
          <button
            type="button"
            onClick={() => (isLast ? finish() : goTo(screen + 1))}
            className={buttonClasses({ variant: answered ? "primary" : "ghost" })}
          >
            {!answered ? t("skip") : isLast ? t("finish") : t("next")}
            {answered && !isLast && <ArrowRight className="size-5 rtl:-scale-x-100" />}
            {answered && isLast && <Check className="size-5" />}
          </button>
        </div>
      )}

      {/* The end: on to the quiz, or change the answers. */}
      {screen === doneScreen && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href={quizHref} className={buttonClasses({ size: "lg" })}>
            {t("toQuiz")}
            <ArrowRight className="size-5 rtl:-scale-x-100" />
          </Link>
          <button type="button" onClick={() => goTo(0)} className={buttonClasses({ variant: "ghost" })}>
            <PencilLine className="size-5" />
            {progress.reflection ? t("change") : t("startAgain")}
          </button>
        </div>
      )}
    </>
  );
}

/** true when a question has a real answer (a tap, or some words). */
function hasAnswer(value: number | string | undefined) {
  if (value === undefined) return false;
  return typeof value === "string" ? value.trim() !== "" : true;
}

// One question: big emoji buttons, tap choices, or one short line of text.
function QuestionScreen({
  question,
  value,
  onAnswer,
}: {
  question: ReflectQuestion;
  value: number | string | undefined;
  onAnswer: (value: number | string) => void;
}) {
  const t = useTranslations("Reflect");
  const headingId = `reflect-${question.id}`;

  if (question.type === "text") {
    const maxChars = question.maxChars ?? DEFAULT_MAX_CHARS;
    const text = typeof value === "string" ? value : "";
    return (
      <>
        <label htmlFor={headingId} className="block text-2xl font-bold">
          {question.prompt}
        </label>
        {/* maxLength stops typing at the limit, so there is never an error.
            dir="auto" lets the line follow the language the learner types in. */}
        <input
          id={headingId}
          type="text"
          dir="auto"
          value={text}
          maxLength={maxChars}
          onChange={(event) => onAnswer(event.target.value.slice(0, maxChars))}
          placeholder={t("typeHere")}
          aria-describedby={`${headingId}-count`}
          className="mt-5 min-h-14 w-full rounded-lg border-2 border-line bg-surface px-4 text-lg text-ink placeholder:text-muted focus:border-brand-700"
        />
        {/* A friendly counter in muted text, never red. */}
        <p id={`${headingId}-count`} className="mt-2 text-end text-sm text-muted">
          {t("charCount", { count: text.length, max: maxChars })}
        </p>
      </>
    );
  }

  return (
    <>
      <h2 id={headingId} className="text-2xl font-bold">
        {question.prompt}
      </h2>
      <div
        role="group"
        aria-labelledby={headingId}
        className={["mt-5 grid gap-3", question.type === "emoji" ? "grid-cols-3" : ""].join(" ")}
      >
        {(question.options ?? []).map((option, index) => (
          <TapOption
            key={index}
            size={question.type === "emoji" ? "large" : "normal"}
            selected={value === index}
            onSelect={() => onAnswer(index)}
          >
            {option}
          </TapOption>
        ))}
      </div>
    </>
  );
}

// The last screen: thanks, the XP and the saved answers. If everything was
// skipped, a kind line instead (and no XP).
function DoneScreen({ questions, answers }: { questions: ReflectQuestion[]; answers: Answers | null }) {
  const t = useTranslations("Reflect");

  if (!answers) {
    return (
      <>
        <h2 className="text-2xl font-bold">{t("skippedTitle")}</h2>
        <p className="mt-2 text-lg text-muted">{t("skippedText")}</p>
      </>
    );
  }

  return (
    <div className="motion-safe:animate-pop">
      <h2 className="text-2xl font-bold">{t("thanksTitle")}</h2>
      <p className="mt-2 text-lg text-muted">{t("thanksText")}</p>
      <p className="mt-3">
        <Chip tone="xp" icon={<Star />}>
          {t("xpEarned", { xp: XP.reflection })}
        </Chip>
      </p>

      <h3 className="mt-6 font-bold">{t("yourAnswers")}</h3>
      <dl className="mt-2 divide-y divide-line">
        {questions
          .filter((question) => hasAnswer(answers[question.id]))
          .map((question) => {
            const value = answers[question.id];
            const text = typeof value === "number" ? question.options?.[value] : value;
            return (
              <div key={question.id} className="py-3">
                <dt className="text-base text-muted">{question.prompt}</dt>
                <dd
                  dir={question.type === "text" ? "auto" : undefined}
                  className={question.type === "emoji" ? "mt-1 text-3xl" : "mt-1 text-lg font-semibold"}
                >
                  {text}
                </dd>
              </div>
            );
          })}
      </dl>
    </div>
  );
}
