"use client";

import { Brain } from "lucide-react";
import { useTranslations } from "next-intl";
import { NewBadges } from "@/components/rewards/NewBadges";
import { cardClasses } from "@/components/ui/cardClasses";
import type { ThinkCard } from "@/lib/content/types";
import { useProjectProgress } from "@/lib/progress/localProgress";
import type { CategoryFacts, MissionFacts } from "@/lib/rewards/badges";
import { useNewBadges } from "@/lib/rewards/useNewBadges";
import { ThinkCardFields } from "./ThinkCardFields";

type Props = {
  projectId: string;
  card: ThinkCard;
  /** What the badge rules need to know about missions and categories. */
  badgeMissions: MissionFacts[];
  badgeCategories: CategoryFacts[];
};

/** The address of a card inside its step, e.g. "#think-card-fit", so links can open the step right at the card. */
export const stepCardAnchor = (cardId: string) => `think-card-${cardId}`;

// A Think card answered inside a step (Invent cards with "showIn",
// docs/LEARNING-DESIGN.md section 5.3): "Does it work?" in step 3, after
// the learner's own test, and "Does it help? Ask them!" in step 4, after the
// test with their real person. It sits under the "Test it" box.
//
// It is the same card as on the Think cards page: the answer is saved in the
// same place, so it also shows in "My plan", and it earns its XP once. It
// never blocks "I did it!". Answering it can earn a badge (Deep Thinker when
// it is the last card answered), announced here.
export function StepThinkCard({ projectId, card, badgeMissions, badgeCategories }: Props) {
  const t = useTranslations("Think");
  const { progress, answerThink, setThinkPhoto } = useProjectProgress(projectId);
  const { newBadges, track } = useNewBadges({ missions: badgeMissions, categories: badgeCategories });

  return (
    <section
      id={stepCardAnchor(card.id)}
      aria-label={t("cardLabel")}
      className={cardClasses({ className: "mt-6 scroll-mt-4 p-5" })}
    >
      <p className="mb-2 flex items-center gap-2 text-sm font-bold text-ink-3">
        <Brain aria-hidden="true" className="size-4" />
        {t("cardLabel")}
      </p>
      <ThinkCardFields
        projectId={projectId}
        card={card}
        answer={progress.think[card.id]}
        onAnswer={(answer) => track(() => answerThink(card.id, answer))}
        onPhoto={(hasPhoto) => track(() => setThinkPhoto(card.id, hasPhoto))}
        size="step"
      />
      <NewBadges ids={newBadges} className="mt-3 motion-safe:animate-pop" />
    </section>
  );
}
