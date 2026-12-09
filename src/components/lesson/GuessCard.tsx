"use client";

import { Lightbulb } from "lucide-react";
import { useTranslations } from "next-intl";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { TapOption } from "@/components/ui/TapOption";
import type { Guess } from "@/lib/content/types";
import { useProjectProgress } from "@/lib/progress/localProgress";

type Props = {
  projectId: string;
  stepId: string;
  guess: Guess;
};

// "My guess" (docs/LEARNING-DESIGN.md section 5.3): before building, the
// learner taps what they think the robot will do. There is no wrong guess,
// and the card never hides the instructions below it.
// The guess can change until the learner checks it after "I did it!"; then
// it is locked, so the check always matches the guess it was about.
// The position of the option is saved (not its text), so the Maker Journal
// can show it in either language.
export function GuessCard({ projectId, stepId, guess }: Props) {
  const t = useTranslations("Guess");
  const { progress, setGuess } = useProjectProgress(projectId);

  const saved = progress.guesses[stepId];
  const locked = saved?.check !== undefined;

  return (
    <section aria-labelledby={`guess-${stepId}`} className={cardClasses({ className: "mt-4 p-5" })}>
      <Chip icon={<Lightbulb />}>{t("title")}</Chip>
      <h2 id={`guess-${stepId}`} className="mt-3 text-xl font-bold">
        {guess.prompt}
      </h2>
      <div className="mt-4 grid gap-3">
        {guess.options.map((option, index) => (
          <TapOption
            key={option}
            selected={saved?.guess === index}
            onSelect={() => setGuess(stepId, index)}
            disabled={locked}
          >
            {option}
          </TapOption>
        ))}
      </div>
      <p className="mt-3 text-base text-muted">{locked ? t("lockedHint") : t("hint")}</p>
    </section>
  );
}
