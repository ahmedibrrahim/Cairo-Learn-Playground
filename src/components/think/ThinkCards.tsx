"use client";

import { ArrowLeft, ArrowRight, Check, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { NewBadges } from "@/components/rewards/NewBadges";
import { Chip } from "@/components/ui/Chip";
import { PhotoPicker } from "@/components/ui/PhotoPicker";
import { ScreenDots } from "@/components/ui/ScreenDots";
import { ShortTextField } from "@/components/ui/ShortTextField";
import { TapOption } from "@/components/ui/TapOption";
import type { Think, ThinkCard } from "@/lib/content/types";
import { useProjectProgress, type ThinkAnswer } from "@/lib/progress/localProgress";
import type { CategoryFacts, MissionFacts } from "@/lib/rewards/badges";
import { XP } from "@/lib/rewards/rules";
import { useNewBadges } from "@/lib/rewards/useNewBadges";
import { useHash } from "@/lib/useHash";
import { ThinkAnswers } from "./ThinkAnswers";

/** The parts of an answer that are tapped or typed (a photo is saved on its own). */
type TypedAnswer = Pick<ThinkAnswer, "choice" | "text">;

type Props = {
  projectId: string;
  think: Think;
  /** The mission intro, where "Let's build!" goes. */
  nextHref: string;
  /**
   * The mission's steps: to go back to the one the learner came from, and to
   * open the step where a card with "showIn" is answered (Invent).
   */
  steps: { id: string; href: string }[];
  /** What the badge rules need to know about missions and categories. */
  badgeMissions: MissionFacts[];
  badgeCategories: CategoryFacts[];
};

// The Think cards before a Design or Invent mission (docs/LEARNING-DESIGN.md
// section 5.3): one card per screen, then "My plan" with every answer.
// - Invent cards with "showIn" (Does it work? Does it help?) are answered
//   inside their step, once the robot exists, so they get no screen here.
//   "My plan" still lists them, with a link to that step.
// - A card is answered with a tap, one short line, a photo (if the card takes
//   one), or any of them together. No answer is wrong.
// - Every card can be skipped: skipping earns no XP but never blocks.
// - Answers are saved as the learner taps or types, so nothing is lost if
//   they leave halfway.
// - Answering every card earns the Deep Thinker badge, announced on "My plan".
// A learner who comes back later starts on "My plan" and can change any card.
// If they came from the "My plan" box on a step (the address then ends with
// "#step-3"), the last button goes straight back to that step. Going through
// the mission start instead could close the playground, and their blocks.
export function ThinkCards({ projectId, think, nextHref, steps, badgeMissions, badgeCategories }: Props) {
  const t = useTranslations("Think");
  const { progress, answerThink, setThinkPhoto } = useProjectProgress(projectId);
  const { newBadges, track } = useNewBadges({ missions: badgeMissions, categories: badgeCategories });
  // The cards answered on this page, one screen each. The plan comes after them.
  const cards = think.cards.filter((card) => !card.showIn);
  const answers = progress.think;
  const planScreen = cards.length;

  // The step the learner came from, or -1.
  const hash = useHash();
  const fromStep = steps.findIndex((step) => step.id === hash);

  // null until the learner moves (like the story): then a returning learner
  // starts on their plan, and a new one on the first card.
  const [chosenScreen, setChosenScreen] = useState<number | null>(null);
  const screen = chosenScreen ?? (Object.keys(answers).length > 0 ? planScreen : 0);
  // true when the learner opened one card from their plan to change it:
  // then the card has one button, which goes back to the plan.
  const [fromPlan, setFromPlan] = useState(false);

  // After moving to another screen, put the keyboard focus on the new card,
  // so screen readers read it and Tab starts from there.
  const cardRef = useRef<HTMLDivElement>(null);
  function goTo(next: number, openedFromPlan = false) {
    setChosenScreen(next);
    setFromPlan(openedFromPlan);
    requestAnimationFrame(() => cardRef.current?.focus());
  }

  // Typing on the first card must not jump to the plan, so the first change
  // also fixes which screen we are on.
  function save(card: ThinkCard, answer: TypedAnswer) {
    setChosenScreen(screen);
    track(() => answerThink(card.id, answer));
  }

  // Saving a photo takes a moment, and the learner may already be on another
  // card by then, so this never moves them back.
  function savePhotoAnswer(card: ThinkCard, hasPhoto: boolean) {
    setChosenScreen((current) => current ?? screen);
    track(() => setThinkPhoto(card.id, hasPhoto));
  }

  const card = cards[screen];
  const answered = card ? Boolean(answers[card.id]) : false;
  const isLast = screen === cards.length - 1;

  return (
    <>
      {card && (
        <div className="flex items-center justify-between gap-3">
          <ScreenDots total={cards.length} current={screen} />
          <p className="text-sm font-semibold text-muted">
            {t("cardOf", { number: screen + 1, total: cards.length })}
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
        {card ? (
          <CardScreen
            key={card.id}
            projectId={projectId}
            card={card}
            answer={answers[card.id]}
            onAnswer={(answer) => save(card, answer)}
            onPhoto={(hasPhoto) => savePhotoAnswer(card, hasPhoto)}
          />
        ) : (
          <PlanScreen
            projectId={projectId}
            think={think}
            answers={answers}
            newBadges={newBadges}
            steps={steps}
            onEdit={(cardId) => goTo(cards.findIndex((c) => c.id === cardId), true)}
          />
        )}
      </div>

      {/* A card opened from the plan goes straight back to it. */}
      {card && fromPlan && (
        <div className="mt-5 flex justify-end">
          <button type="button" onClick={() => goTo(planScreen)} className={buttonClasses()}>
            <Check className="size-5" />
            {t("backToPlan")}
          </button>
        </div>
      )}

      {card && !fromPlan && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {screen > 0 ? (
            <button type="button" onClick={() => goTo(screen - 1)} className={buttonClasses({ variant: "secondary" })}>
              <ArrowLeft className="size-5 rtl:-scale-x-100" />
              {t("back")}
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={() => goTo(screen + 1)}
            className={buttonClasses({ variant: answered ? "primary" : "ghost" })}
          >
            {!answered ? t("skip") : isLast ? t("seePlan") : t("next")}
            {answered && <ArrowRight className="size-5 rtl:-scale-x-100" />}
          </button>
        </div>
      )}

      {!card && (
        <div className="mt-5">
          {fromStep === -1 ? (
            <Link href={nextHref} className={buttonClasses({ size: "lg" })}>
              {t("letsBuild")}
              <ArrowRight className="size-5 rtl:-scale-x-100" />
            </Link>
          ) : (
            <Link href={steps[fromStep].href} className={buttonClasses({ size: "lg" })}>
              <ArrowLeft className="size-5 rtl:-scale-x-100" />
              {t("backToStep", { number: fromStep + 1 })}
            </Link>
          )}
        </div>
      )}
    </>
  );
}

// One Think card: tap choices (with a line for the learner's own words, if
// the card allows it), or one short line of text. Some cards also take a
// photo, such as a paper sketch.
function CardScreen({
  projectId,
  card,
  answer,
  onAnswer,
  onPhoto,
}: {
  projectId: string;
  card: ThinkCard;
  answer: ThinkAnswer | undefined;
  onAnswer: (answer: TypedAnswer) => void;
  onPhoto: (hasPhoto: boolean) => void;
}) {
  const t = useTranslations("Think");
  const tPhoto = useTranslations("Photo");
  const id = `think-${card.id}`;
  const { choice, text = "" } = answer ?? {};

  const textField = (
    <ShortTextField
      id={`${id}-text`}
      value={text}
      maxChars={card.maxChars}
      onChange={(value) => onAnswer({ choice, text: value })}
    />
  );

  return (
    <>
      {card.type === "text" ? (
        <>
          <h2 className="mb-5 text-2xl font-bold">
            <label htmlFor={`${id}-text`}>{card.prompt}</label>
          </h2>
          {textField}
        </>
      ) : (
        <>
          <h2 id={id} className="text-2xl font-bold">
            {card.prompt}
          </h2>
          <div role="group" aria-labelledby={id} className="mt-5 grid gap-3">
            {(card.options ?? []).map((option, index) => (
              // Tapping the chosen answer again clears it, for learners who
              // would rather write their own.
              <TapOption
                key={index}
                selected={choice === index}
                onSelect={() => onAnswer({ choice: choice === index ? undefined : index, text })}
              >
                {option}
              </TapOption>
            ))}
          </div>
          {card.allowText && (
            <div className="mt-5">
              <label htmlFor={`${id}-text`} className="mb-2 block font-semibold">
                {t("ownWords")}
              </label>
              {textField}
            </div>
          )}
        </>
      )}

      {card.allowPhoto && (
        <div className="mt-5">
          <PhotoPicker
            projectId={projectId}
            slot={`think-${card.id}`}
            alt={tPhoto("sketchAlt")}
            onChange={onPhoto}
          />
        </div>
      )}

      {/* aria-live: the XP is read out when it appears. */}
      <p aria-live="polite" className="mt-3 min-h-6">
        {answer && (
          <Chip tone="xp" icon={<Star />}>
            {t("xpEarned", { xp: XP.thinkCard })}
          </Chip>
        )}
      </p>
    </>
  );
}

// The last screen: the learner's whole plan, the XP it earned, and the badge
// for answering every card. If every card was skipped, a kind line instead
// (and no XP).
function PlanScreen({
  projectId,
  think,
  answers,
  newBadges,
  steps,
  onEdit,
}: {
  projectId: string;
  think: Think;
  answers: Record<string, ThinkAnswer>;
  /** Badges earned on this visit, by id. */
  newBadges: string[];
  steps: { id: string; href: string }[];
  onEdit: (cardId: string) => void;
}) {
  const t = useTranslations("Think");
  const answeredCount = think.cards.filter((card) => answers[card.id]).length;

  return (
    <>
      <h2 className="text-2xl font-bold">{answeredCount > 0 ? t("planTitle") : t("emptyTitle")}</h2>
      <p className="mt-2 text-lg text-muted">{answeredCount > 0 ? t("planText") : t("emptyText")}</p>
      {answeredCount > 0 && (
        <p className="mt-3">
          <Chip tone="xp" icon={<Star />}>
            {t("xpEarned", { xp: answeredCount * XP.thinkCard })}
          </Chip>
        </p>
      )}
      <NewBadges ids={newBadges} className="mt-5 motion-safe:animate-pop" />
      <div className="mt-4">
        <ThinkAnswers projectId={projectId} cards={think.cards} answers={answers} steps={steps} onEdit={onEdit} />
      </div>
    </>
  );
}
