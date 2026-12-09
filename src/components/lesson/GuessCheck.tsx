"use client";

import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { TapOption } from "@/components/ui/TapOption";
import type { Guess } from "@/lib/content/types";
import { useProjectProgress, type GuessCheck as Check } from "@/lib/progress/localProgress";
import { XP } from "@/lib/rewards/rules";

type Props = {
  projectId: string;
  stepId: string;
  guess: Guess;
};

// The three answers, in the order they are shown.
const CHECKS: Check[] = ["yes", "notQuite", "else"];

// "Was your guess right?" appears after "I did it!" on a step with a guess
// (docs/LEARNING-DESIGN.md section 5.3). Every answer is fine: each one gets
// a kind reply and the same XP, because noticing what really happened is the
// point, not being right. The learner can change their answer; the XP is
// only counted once.
// If the learner made no guess, or the step is not done yet, nothing shows.
export function GuessCheck({ projectId, stepId, guess }: Props) {
  const t = useTranslations("Guess");
  const { progress, checkGuess } = useProjectProgress(projectId);

  const saved = progress.guesses[stepId];
  const done = progress.steps.includes(stepId);
  if (!done || !saved) return null;

  const guessText = guess.options[saved.guess];

  return (
    <section aria-labelledby={`check-${stepId}`} className={cardClasses({ className: "mt-4 p-5" })}>
      <h2 id={`check-${stepId}`} className="text-xl font-bold">
        {t("checkTitle")}
      </h2>
      {guessText && <p className="mt-1 text-base text-muted">{t("youGuessed", { guess: guessText })}</p>}
      <div className="mt-4 grid gap-3">
        {CHECKS.map((check) => (
          <TapOption key={check} selected={saved.check === check} onSelect={() => checkGuess(stepId, check)}>
            {t(`checks.${check}`)}
          </TapOption>
        ))}
      </div>
      {/* aria-live: the reply is read out when it appears. */}
      <div aria-live="polite">
        {saved.check && (
          <div className="mt-4 flex flex-wrap items-center gap-3 motion-safe:animate-pop">
            <p className="font-semibold text-brand-700">{t(`replies.${saved.check}`)}</p>
            <Chip tone="xp" icon={<Star />}>
              {t("xpEarned", { xp: XP.guessChecked })}
            </Chip>
          </div>
        )}
      </div>
    </section>
  );
}
