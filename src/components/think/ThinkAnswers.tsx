"use client";

import { ArrowRight, PencilLine } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { SavedPhoto } from "@/components/ui/SavedPhoto";
import type { ThinkCard } from "@/lib/content/types";
import type { ThinkAnswer } from "@/lib/progress/localProgress";
import { stepCardAnchor } from "./StepThinkCard";

type Props = {
  projectId: string;
  cards: ThinkCard[];
  /** The learner's answers, by card id. */
  answers: Record<string, ThinkAnswer>;
  /**
   * Opens one card (by its id) to answer or change it. Without it, the list
   * is only for reading, and skipped cards are left out.
   */
  onEdit?: (cardId: string) => void;
  /** The mission's steps, for cards answered inside a step ("showIn", Invent). */
  steps?: { id: string; href: string }[];
};

// The learner's plan: every Think card with its answer, and a button to
// change it. A skipped card says "Not answered yet", so it is easy to come
// back to. A card answered inside a step (Invent) says which step instead,
// and its button opens that step. In My Invention Lab the same list is only
// for reading.
export function ThinkAnswers({ projectId, cards, answers, onEdit, steps = [] }: Props) {
  const t = useTranslations("Think");
  return (
    <ul className="divide-y divide-line">
      {cards.map((card) => {
        const answer = answers[card.id];
        if (!answer && !onEdit) return null;
        const stepIndex = card.showIn ? steps.findIndex((step) => step.id === card.showIn) : -1;
        // The link opens the step right at the card.
        const step =
          stepIndex === -1
            ? null
            : { number: stepIndex + 1, href: `${steps[stepIndex].href}#${stepCardAnchor(card.id)}` };
        const buttonText = answer ? t("change") : step ? t("goToStep", { number: step.number }) : t("answer");
        const buttonContent = (
          <>
            <PencilLine className="size-5" />
            {buttonText}
          </>
        );
        // The label says which card it is for, because every row has the
        // same short word on its button.
        const buttonProps = {
          "aria-label": `${buttonText}: ${card.prompt}`,
          className: buttonClasses({ variant: "ghost", className: "shrink-0" }),
        };
        return (
          <li key={card.id} className="flex items-start justify-between gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-base text-muted">{card.prompt}</p>
              <p className={["mt-1 text-lg", answer ? "font-semibold" : "text-ink-3"].join(" ")}>
                {answer ? (
                  <ThinkAnswerText projectId={projectId} card={card} answer={answer} />
                ) : step ? (
                  t("answerInStep", { number: step.number })
                ) : (
                  t("notAnswered")
                )}
              </p>
            </div>
            {onEdit &&
              (step ? (
                <Link href={step.href} {...buttonProps}>
                  {answer ? buttonContent : (
                    <>
                      {buttonText}
                      <ArrowRight className="size-5 rtl:-scale-x-100" />
                    </>
                  )}
                </Link>
              ) : (
                <button type="button" onClick={() => onEdit(card.id)} {...buttonProps}>
                  {buttonContent}
                </button>
              ))}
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
  const tThink = useTranslations("Think");
  const choice = answer.choice === undefined ? undefined : card.options?.[answer.choice];
  return (
    <>
      {choice && <span className="block">{choice}</span>}
      {/* dir="auto": a typed line follows the language it was typed in. */}
      {answer.text && (
        <span dir="auto" className="block wrap-break-word">
          {/* On an "ask" card these are the words of the learner's person. */}
          {card.type === "ask" ? tThink("quote", { text: answer.text }) : answer.text}
        </span>
      )}
      {answer.photo && (
        <SavedPhoto
          projectId={projectId}
          slot={`think-${card.id}`}
          // An "ask" card's photo shows the learner's person, not a sketch.
          alt={card.type === "ask" ? t("personAlt") : t("sketchAlt")}
          className="my-1 max-h-40"
        />
      )}
    </>
  );
}
