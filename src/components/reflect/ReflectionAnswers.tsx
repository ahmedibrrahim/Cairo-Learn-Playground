import type { ReflectQuestion } from "@/lib/content/types";

/** Answers by question id: an option's position for taps, words for text. */
export type ReflectionAnswerMap = Record<string, number | string>;

/** true when a question has a real answer (a tap, or some words). */
export function hasAnswer(value: number | string | undefined) {
  if (value === undefined) return false;
  return typeof value === "string" ? value.trim() !== "" : true;
}

// A learner's reflection answers as a list: each question in muted text,
// then the answer. Taps are saved as the option's position, so the answer
// shows in the page's language. Skipped questions are left out.
// Used at the end of the reflection and in the Maker Journal.
export function ReflectionAnswers({
  questions,
  answers,
}: {
  questions: ReflectQuestion[];
  answers: ReflectionAnswerMap;
}) {
  return (
    <dl className="divide-y divide-line">
      {questions
        .filter((question) => hasAnswer(answers[question.id]))
        .map((question) => {
          const value = answers[question.id];
          const text = typeof value === "number" ? question.options?.[value] : value;
          return (
            <div key={question.id} className="py-3">
              <dt className="text-base text-muted">{question.prompt}</dt>
              {/* dir="auto": a typed line follows the language it was typed in. */}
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
  );
}
