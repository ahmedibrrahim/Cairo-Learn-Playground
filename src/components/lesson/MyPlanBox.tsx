"use client";

import { ClipboardList, PencilLine } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ThinkAnswerText } from "@/components/think/ThinkAnswers";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { DisclosureCard } from "@/components/ui/DisclosureCard";
import type { ThinkCard } from "@/lib/content/types";
import { useProjectProgress } from "@/lib/progress/localProgress";
import { useIsClient } from "@/lib/useIsClient";

type Props = {
  projectId: string;
  cards: ThinkCard[];
  /** The Think cards page, with this step at the end, e.g. ".../think#step-3". */
  thinkHref: string;
};

// The Think cards that make up the plan, in order. Each has a short label in
// messages/*.json under "Think.labels".
const PLAN_CARDS = ["who", "need", "idea", "guess"] as const;

// "My plan" at the top of every Design step (docs/LEARNING-DESIGN.md section
// 5.7): the learner's own Think answers, so they keep designing for their
// person while they build. It starts open, and the learner can close it.
// With no answers yet, it invites them to make a plan. The step itself is
// never blocked.
//
// The link carries the step's name ("#step-3"), so the Think cards can bring
// the learner straight back here, to the blocks they were working on.
export function MyPlanBox({ projectId, cards, thinkHref }: Props) {
  const t = useTranslations("Think");
  const { progress } = useProjectProgress(projectId);
  const isClient = useIsClient();
  const answers = progress.think;
  const hasPlan = Object.keys(answers).length > 0;

  return (
    <DisclosureCard icon={ClipboardList} label={t("planTitle")} defaultOpen className="mt-4">
      {!isClient ? (
        // The answers are saved in the browser. Keep their place until it has
        // read them, so "Make my plan" doesn't flash by first.
        <div className="min-h-40" />
      ) : hasPlan ? (
        <>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-base">
            {PLAN_CARDS.map((id) => {
              const card = cards.find((c) => c.id === id);
              if (!card) return null;
              const answer = answers[id];
              return (
                // "contents": the label and the answer sit in the grid's two columns.
                <div key={id} className="contents">
                  <dt className="text-muted">{t(`labels.${id}`)}</dt>
                  <dd className={answer ? "min-w-0 font-semibold" : "text-ink-3"}>
                    {answer ? <ThinkAnswerText projectId={projectId} card={card} answer={answer} /> : t("notAnswered")}
                  </dd>
                </div>
              );
            })}
          </dl>
          <Link href={thinkHref} className={buttonClasses({ variant: "secondary", className: "mt-4" })}>
            <PencilLine className="size-5" />
            {t("changePlan")}
          </Link>
        </>
      ) : (
        <>
          <p className="mt-3 text-base">{t("noPlanYet")}</p>
          <Link href={thinkHref} className={buttonClasses({ variant: "secondary", className: "mt-3" })}>
            <PencilLine className="size-5" />
            {t("makePlan")}
          </Link>
        </>
      )}
    </DisclosureCard>
  );
}
