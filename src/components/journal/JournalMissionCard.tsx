"use client";

import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  ClipboardCheck,
  FlaskConical,
  HeartHandshake,
  Lightbulb,
  ListChecks,
  MessageCircleHeart,
  Star,
  Trophy,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { ReflectionAnswers } from "@/components/reflect/ReflectionAnswers";
import { FriendAvatar } from "@/components/story/FriendAvatar";
import { ThinkAnswerText, ThinkAnswers } from "@/components/think/ThinkAnswers";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { SavedPhoto } from "@/components/ui/SavedPhoto";
import type { Rubric, ThinkCard } from "@/lib/content/types";
import { isProjectFinished, type ProjectProgress, type ThinkAnswer } from "@/lib/progress/localProgress";
import { usePhoto } from "@/lib/progress/photos";
import type { JournalMission } from "./journalTypes";

type Props = {
  mission: JournalMission;
  progress: ProjectProgress;
  /** true for the card that starts open (the latest mission). */
  defaultOpen: boolean;
};

// One mission in the Maker Journal: the friend the learner is helping (in
// Invent, the person they invent for), then everything they thought and did,
// in the order of the mission: their story answer, their plan, each guess
// (and whether it was right), the cards answered inside steps (Invent: "Does
// it work?" and "Does it help?", with what their person said), "I fixed it!"
// moments, the bonus challenge, the checklist, the self-review (Invent), the
// reflection and the quiz. Only what the learner has actually done is shown.
//
// Each card opens and closes (the latest mission starts open). <details>
// and <summary> are built into the browser: they work with a keyboard and
// screen readers without extra code, like the "Not working?" panel.
export function JournalMissionCard({ mission, progress, defaultOpen }: Props) {
  const t = useTranslations("Journal");
  const tThink = useTranslations("Think");
  const finished = isProjectFinished(progress, mission.stepIds);
  const stepsDone = mission.stepIds.filter((id) => progress.steps.includes(id)).length;
  const stepNumber = (stepId: string) => mission.stepIds.indexOf(stepId) + 1;

  // Guesses and fixes in step order, not in the order they were saved.
  const guessSteps = mission.stepIds.filter((id) => progress.guesses[id] && mission.guesses[id]);
  const fixedSteps = mission.stepIds.filter((id) => progress.fixed.includes(id));

  // The plan is the Think cards answered before building. Cards answered
  // inside a step ("showIn", Invent) get a line of their own, in step order.
  const planCards = mission.think?.filter((card) => !card.showIn) ?? [];
  const stepCards = (mission.think ?? [])
    .filter((card) => card.showIn && progress.think[card.id])
    .sort((a, b) => stepNumber(a.showIn ?? "") - stepNumber(b.showIn ?? ""));
  const hasPlan = planCards.some((card) => progress.think[card.id]);

  // In Invent, the learner helps their own person, not the story's friend.
  const isInvent = mission.category === "invent";
  const person = isInvent ? personName(mission.think, progress.think.who) : null;

  return (
    <details open={defaultOpen} className={cardClasses({ radius: "xl", className: "group" })}>
      {/* The row that opens and closes the card. A <summary> may only hold
          text and one heading, so the other parts are <span>s. */}
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-xl p-5 transition-colors hover:bg-brand-50 group-open:rounded-b-none sm:p-6 [&::-webkit-details-marker]:hidden">
        {mission.friend && <FriendAvatar name={mission.friend.name} imageUrl={mission.friend.avatarUrl} />}
        <span className="min-w-0 flex-1">
          <h3 className="text-xl font-bold">{t("missionTitle", { code: mission.code, title: mission.title })}</h3>
          {isInvent ? (
            person && (
              <span className="block text-muted">
                {finished ? t("inventedFor") : t("inventingFor")}{" "}
                {/* <bdi>: words typed in another language keep their own direction. */}
                <bdi className="font-semibold text-ink">{person}</bdi>
              </span>
            )
          ) : (
            mission.friend && (
              <span className="block text-muted">
                {finished ? t("helped", { name: mission.friend.name }) : t("helping", { name: mission.friend.name })}
              </span>
            )
          )}
          <span className="mt-2 block">
            {finished ? (
              <Chip tone="success" icon={<Check />}>
                {t("finished")}
              </Chip>
            ) : (
              <Chip>{t("stepsDone", { done: stepsDone, total: mission.stepIds.length })}</Chip>
            )}
          </span>
        </span>
        {/* The arrow turns upside down when the card is open. */}
        <ChevronDown aria-hidden="true" className="size-6 shrink-0 text-brand-700 transition-transform group-open:rotate-180" />
      </summary>

      <div className="border-t border-line px-5 pb-5 sm:px-6 sm:pb-6">
        <ul className="mt-5 space-y-3">
          {progress.story && mission.storyQuestion && mission.friend && (
            <Moment icon={BookOpen} label={t("storyAnswer", { name: mission.friend.name })}>
              <p className="text-base text-muted">{mission.storyQuestion.prompt}</p>
              <p className="text-lg font-semibold">{mission.storyQuestion.options[progress.story.answer]}</p>
            </Moment>
          )}

          {hasPlan && (
            <Moment icon={Brain} label={tThink("planTitle")}>
              <ThinkAnswers projectId={mission.projectId} cards={planCards} answers={progress.think} />
            </Moment>
          )}

          {guessSteps.map((stepId) => {
            const saved = progress.guesses[stepId];
            const guess = mission.guesses[stepId];
            return (
              <Moment key={stepId} icon={Lightbulb} label={t("guessLabel", { number: stepNumber(stepId) })}>
                <p className="text-base text-muted">{guess.prompt}</p>
                <p className="text-lg font-semibold">{guess.options[saved.guess]}</p>
                <p className="text-base text-ink-3">{t(`checks.${saved.check ?? "notChecked"}`)}</p>
              </Moment>
            );
          })}

          {stepCards.map((card) => (
            <Moment
              key={card.id}
              icon={card.type === "ask" ? HeartHandshake : FlaskConical}
              label={t("stepCardLabel", {
                number: stepNumber(card.showIn ?? ""),
                // A short label if there is one ("Does it work?"), else the card's question.
                label: tThink.has(`labels.${card.id}`) ? tThink(`labels.${card.id}`) : card.prompt,
              })}
            >
              <p className="text-lg font-semibold">
                <ThinkAnswerText projectId={mission.projectId} card={card} answer={progress.think[card.id]} />
              </p>
            </Moment>
          ))}

          {fixedSteps.map((stepId) => (
            <Moment key={stepId} icon={Wrench} label={t("fixedLabel")}>
              <p className="text-lg font-semibold">
                {t("fixedStep", { number: stepNumber(stepId), title: mission.stepTitles[stepId] ?? "" })}
              </p>
            </Moment>
          ))}

          {progress.upgradeDone && <Moment icon={Star} label={t("upgradeDone")} />}

          {mission.checklist && (
            <ChecklistMoment
              projectId={mission.projectId}
              items={mission.checklist}
              tickedIds={progress.checklist?.ticked ?? []}
            />
          )}

          {mission.rubric && <RubricMoment rubric={mission.rubric} chosen={progress.checklist?.rubric ?? {}} />}

          {progress.reflection && mission.reflection && (
            <Moment icon={MessageCircleHeart} label={t("reflection")}>
              <ReflectionAnswers questions={mission.reflection} answers={progress.reflection.answers} />
            </Moment>
          )}

          {progress.quizPassed && <Moment icon={Trophy} label={t("quizPassed")} />}
        </ul>

        <Link href={mission.href} className={buttonClasses({ variant: "secondary", className: "mt-5" })}>
          {t("openMission")}
          <ArrowRight className="size-5 rtl:-scale-x-100" />
        </Link>
      </div>
    </details>
  );
}

// What the learner ticked on the checklist, and the photo of their finished
// robot. It appears once there is a tick or a photo.
function ChecklistMoment({
  projectId,
  items,
  tickedIds,
}: {
  projectId: string;
  items: { id: string; text: string }[];
  tickedIds: string[];
}) {
  const t = useTranslations("Checklist");
  const tPhoto = useTranslations("Photo");
  const hasPhoto = usePhoto(projectId, "checklist").status === "ready";
  const ticked = items.filter((item) => tickedIds.includes(item.id));
  if (ticked.length === 0 && !hasPhoto) return null;

  return (
    <Moment icon={ListChecks} label={t("title")}>
      {/* With only a photo there is no count: "0 of 6 ready" isn't kind. */}
      {ticked.length > 0 && (
        <>
          <p className="text-base text-muted">{t("progress", { done: ticked.length, total: items.length })}</p>
          <ul className="mt-2 space-y-2">
            {ticked.map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-base">
                <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-700" />
                {item.text}
              </li>
            ))}
          </ul>
        </>
      )}
      {hasPhoto && (
        <SavedPhoto projectId={projectId} slot="checklist" alt={tPhoto("robotAlt")} className="mt-3 max-h-72" />
      )}
    </Moment>
  );
}

// The learner's self-review (Invent): each criterion they rated, with the
// level they chose and what it means. It appears once one is rated.
function RubricMoment({ rubric, chosen }: { rubric: Rubric; chosen: Record<string, number> }) {
  const t = useTranslations("Journal");
  const rated = rubric.criteria.filter((criterion) => chosen[criterion.id] !== undefined);
  if (rated.length === 0) return null;

  return (
    <Moment icon={ClipboardCheck} label={t("selfReview")}>
      <ul className="mt-1 space-y-2">
        {rated.map((criterion) => {
          const level = chosen[criterion.id];
          return (
            <li key={criterion.id}>
              <p className="text-base">
                {criterion.name}: <span className="font-semibold">{rubric.levels[level]}</span>
              </p>
              <p className="text-base text-ink-3">{criterion.levels[level]}</p>
            </li>
          );
        })}
      </ul>
    </Moment>
  );
}

/**
 * Who an Invent mission is for: the learner's own words on the "who" card
 * (e.g. "Teta Samira"), or else the option they tapped. null if not answered.
 */
function personName(cards: ThinkCard[] | null, answer: ThinkAnswer | undefined): string | null {
  if (!answer) return null;
  if (answer.text?.trim()) return answer.text.trim();
  const card = cards?.find((c) => c.id === "who");
  return answer.choice === undefined ? null : (card?.options?.[answer.choice] ?? null);
}

// One line of the journal: a small icon, a label, and the details under it.
function Moment({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children?: ReactNode }) {
  return (
    <li className="flex gap-3 rounded-lg bg-mist p-3">
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1 self-center">
        <p className="text-sm font-bold text-ink-3">{label}</p>
        {children}
      </div>
    </li>
  );
}
