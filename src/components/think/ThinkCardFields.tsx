"use client";

import { HeartHandshake, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { Chip } from "@/components/ui/Chip";
import { PhotoPicker } from "@/components/ui/PhotoPicker";
import { ShortTextField } from "@/components/ui/ShortTextField";
import { TapOption } from "@/components/ui/TapOption";
import type { ThinkCard } from "@/lib/content/types";
import type { ThinkAnswer } from "@/lib/progress/localProgress";
import { XP } from "@/lib/rewards/rules";

/** The parts of an answer that are tapped or typed (a photo is saved on its own). */
export type TypedAnswer = Pick<ThinkAnswer, "choice" | "text">;

type Props = {
  projectId: string;
  card: ThinkCard;
  answer: ThinkAnswer | undefined;
  onAnswer: (answer: TypedAnswer) => void;
  onPhoto: (hasPhoto: boolean) => void;
  /** "page": one card per screen on the Think cards page; "step": inside a step, a little smaller. */
  size?: "page" | "step";
};

// One Think card, ready to answer: tap choices (with a line for the learner's
// own words, if the card allows it), or one short line of text. Some cards
// also take a photo, such as a paper sketch. Used on the Think cards page and
// inside a step (Invent cards with "showIn").
//
// An "ask" card (Invent "Does it help?") records what a real person said: a
// tap rating, their words, and maybe a photo of them with the robot, which
// the learner only takes if the person says yes. The rating earns extra XP
// (and the Helper badge), because asking a real person takes courage.
export function ThinkCardFields({ projectId, card, answer, onAnswer, onPhoto, size = "page" }: Props) {
  const t = useTranslations("Think");
  const tPhoto = useTranslations("Photo");
  const id = `think-${card.id}`;
  const { choice, text = "" } = answer ?? {};
  const headingClass = size === "page" ? "text-2xl font-bold" : "text-xl font-bold tracking-normal";
  const isAsk = card.type === "ask";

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
          <h2 className={`mb-5 ${headingClass}`}>
            <label htmlFor={`${id}-text`}>{card.prompt}</label>
          </h2>
          {textField}
        </>
      ) : (
        <>
          <h2 id={id} className={headingClass}>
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
                {card.textPrompt ?? t("ownWords")}
              </label>
              {textField}
            </div>
          )}
        </>
      )}

      {card.allowPhoto && (
        <div className="mt-5">
          {/* A photo of someone else needs their yes first. */}
          {isAsk && <p className="mb-3 text-base">{t("photoIfYes")}</p>}
          <PhotoPicker
            projectId={projectId}
            slot={`think-${card.id}`}
            alt={isAsk ? tPhoto("personAlt") : tPhoto("sketchAlt")}
            onChange={onPhoto}
          />
        </div>
      )}

      {/* aria-live: the XP is read out when it appears. */}
      <p aria-live="polite" className="mt-3 flex min-h-6 flex-wrap gap-2">
        {answer && (
          <Chip tone="xp" icon={<Star />}>
            {t("xpEarned", { xp: XP.thinkCard })}
          </Chip>
        )}
        {isAsk && choice !== undefined && (
          <Chip tone="xp" icon={<HeartHandshake />}>
            {t("feedbackXp", { xp: XP.inventFeedback })}
          </Chip>
        )}
      </p>
    </>
  );
}
