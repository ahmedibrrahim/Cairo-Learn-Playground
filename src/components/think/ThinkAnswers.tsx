"use client";

import { PencilLine } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { SavedPhoto } from "@/components/ui/SavedPhoto";
import type { ThinkCard } from "@/lib/content/types";
import type { ThinkAnswer } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  cards: ThinkCard[];
  /** The learner's answers, by card id. */
  answers: Record<string, ThinkAnswer>;
  /**
   * Opens one card (by its position) to answer or change it. Without it, the
   * list is only for reading, and skipped cards are left out.
   */
  onEdit?: (index: number) => void;
};

// The learner's plan: every Think card with its answer, and a button to
// change it. A skipped card says "Not answered yet", so it is easy to come
// back to. In My Invention Lab the same list is only for reading.
export function ThinkAnswers({ projectId, cards, answers, onEdit }: Props) {
  const t = useTranslations("Think");
  return (
    <ul className="divide-y divide-line">
      {cards.map((card, index) => {
        const answer = answers[card.id];
        if (!answer && !onEdit) return null;
        const buttonText = answer ? t("change") : t("answer");
        return (
          <li key={card.id} className="flex items-start justify-between gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-base text-muted">{card.prompt}</p>
              <p className={["mt-1 text-lg", answer ? "font-semibold" : "text-ink-3"].join(" ")}>
                {answer ? <ThinkAnswerText projectId={projectId} card={card} answer={answer} /> : t("notAnswered")}
              </p>
            </div>
            {/* The label says which card it is for, because every row has
                the same short word on its button. */}
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(index)}
                aria-label={`${buttonText}: ${card.prompt}`}
                className={buttonClasses({ variant: "ghost", className: "shrink-0" })}
              >
                <PencilLine className="size-5" />
                {buttonText}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// One answer: the tapped choice, the learner's own words and their photo. Taps
// are saved as the option's position, so they show in the page's language.
// The text size comes from the element around it: large on "My plan", smaller
// in the box on each step.
export function ThinkAnswerText({
  projectId,
  card,
  answer,
}: {
  projectId: string;
  card: ThinkCard;
  answer: ThinkAnswer;
}) {
  const t = useTranslations("Photo");
  const choice = answer.choice === undefined ? undefined : card.options?.[answer.choice];
  return (
    <>
      {choice && <span className="block">{choice}</span>}
      {/* dir="auto": a typed line follows the language it was typed in. */}
      {answer.text && (
        <span dir="auto" className="block wrap-break-word">
          {answer.text}
        </span>
      )}
      {answer.photo && (
        <SavedPhoto projectId={projectId} slot={`think-${card.id}`} alt={t("sketchAlt")} className="my-1 max-h-40" />
      )}
    </>
  );
}
