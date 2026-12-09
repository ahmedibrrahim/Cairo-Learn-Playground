"use client";

import { BookOpen, Check, Lightbulb, MessageCircleHeart, Star, Trophy, Wrench, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { ReflectionAnswers } from "@/components/reflect/ReflectionAnswers";
import { FriendAvatar } from "@/components/story/FriendAvatar";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { isProjectFinished, type ProjectProgress } from "@/lib/progress/localProgress";
import type { JournalMission } from "./journalTypes";

type Props = {
  mission: JournalMission;
  progress: ProjectProgress;
};

// One mission in the Maker Journal: the friend the learner is helping, then
// everything they thought and did, in the order of the mission: their story
// answer, each guess (and whether it was right), "I fixed it!" moments, the
// reflection, the bonus challenge and the quiz. Only what the learner has
// actually done is shown.
export function JournalMissionCard({ mission, progress }: Props) {
  const t = useTranslations("Journal");
  const finished = isProjectFinished(progress, mission.stepIds);
  const stepsDone = mission.stepIds.filter((id) => progress.steps.includes(id)).length;
  const stepNumber = (stepId: string) => mission.stepIds.indexOf(stepId) + 1;

  // Guesses and fixes in step order, not in the order they were saved.
  const guessSteps = mission.stepIds.filter((id) => progress.guesses[id] && mission.guesses[id]);
  const fixedSteps = mission.stepIds.filter((id) => progress.fixed.includes(id));

  return (
    <article className={cardClasses({ radius: "xl", className: "p-5 sm:p-6" })}>
      <header className="flex items-center gap-4">
        {mission.friend && <FriendAvatar name={mission.friend.name} imageUrl={mission.friend.avatarUrl} />}
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold">
            <Link href={mission.href} className="rounded-sm hover:text-brand-700 hover:underline">
              {t("missionTitle", { code: mission.code, title: mission.title })}
            </Link>
          </h3>
          {mission.friend && (
            <p className="text-muted">
              {finished ? t("helped", { name: mission.friend.name }) : t("helping", { name: mission.friend.name })}
            </p>
          )}
        </div>
        {finished ? (
          <Chip tone="success" icon={<Check />}>
            {t("finished")}
          </Chip>
        ) : (
          <Chip>{t("stepsDone", { done: stepsDone, total: mission.stepIds.length })}</Chip>
        )}
      </header>

      <ul className="mt-5 space-y-3">
        {progress.story && mission.storyQuestion && mission.friend && (
          <Moment icon={BookOpen} label={t("storyAnswer", { name: mission.friend.name })}>
            <p className="text-base text-muted">{mission.storyQuestion.prompt}</p>
            <p className="text-lg font-semibold">{mission.storyQuestion.options[progress.story.answer]}</p>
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

        {fixedSteps.map((stepId) => (
          <Moment key={stepId} icon={Wrench} label={t("fixedLabel")}>
            <p className="text-lg font-semibold">
              {t("fixedStep", { number: stepNumber(stepId), title: mission.stepTitles[stepId] ?? "" })}
            </p>
          </Moment>
        ))}

        {progress.reflection && mission.reflection && (
          <Moment icon={MessageCircleHeart} label={t("reflection")}>
            <ReflectionAnswers questions={mission.reflection} answers={progress.reflection.answers} />
          </Moment>
        )}

        {progress.upgradeDone && (
          <Moment icon={Star} label={t("upgradeDone")} />
        )}

        {progress.quizPassed && (
          <Moment icon={Trophy} label={t("quizPassed")} />
        )}
      </ul>
    </article>
  );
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
