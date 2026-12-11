"use client";

import { ArrowLeft, ArrowRight, Flag, ImageIcon, RotateCcw, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { cardClasses } from "@/components/ui/cardClasses";
import { Chip } from "@/components/ui/Chip";
import { ScreenDots } from "@/components/ui/ScreenDots";
import { TapOption } from "@/components/ui/TapOption";
import type { Story } from "@/lib/content/types";
import { useProjectProgress } from "@/lib/progress/localProgress";
import { XP } from "@/lib/rewards/rules";
import { FriendAvatar } from "./FriendAvatar";

type Props = {
  projectId: string;
  story: Story;
  /** Where the mission's pictures are served from. */
  imageBase: string;
  /** Picture files that exist (others show a placeholder). */
  availableImages: string[];
  /** The page after the story: the Think cards (Design) or the mission intro. */
  nextHref: string;
  /** true if the Think cards come next: then the button says "Let's plan!". */
  planNext: boolean;
  /** The theme's missions trail, for the back button. */
  missionsHref: string;
};

// The story before a mission (docs/LEARNING-DESIGN.md section 5.1), one
// screen at a time:
//   story card 1 ... story card N -> the tap question -> the mission line
// with Back/Next buttons and a dots row. The tap question has no wrong
// answer: after a tap the friend replies and the learner earns XP (once).
// Nothing here blocks the mission: "Skip for now" moves on without XP.
//
// It runs in the browser ("use client") because it saves the answer in this
// browser. A learner who comes back later starts on the last screen, with
// their answer, and can see the story again.
export function StoryCards({ projectId, story, imageBase, availableImages, nextHref, planNext, missionsHref }: Props) {
  const t = useTranslations("Story");
  const tProject = useTranslations("Project");
  const { progress, answerStory } = useProjectProgress(projectId);

  const questionScreen = story.cards.length;
  const missionScreen = story.cards.length + 1;
  const total = story.cards.length + 2;

  // null until the learner moves: then a returning learner (who already
  // answered) starts on the mission screen, and a new one on the first card.
  const [chosenScreen, setChosenScreen] = useState<number | null>(null);
  const screen = chosenScreen ?? (progress.story ? missionScreen : 0);
  const answer = progress.story?.answer ?? null;

  // After moving to another screen, put the keyboard focus on the new card,
  // so screen readers read it and Tab starts from there.
  const cardRef = useRef<HTMLDivElement>(null);
  function goTo(next: number) {
    setChosenScreen(next);
    requestAnimationFrame(() => cardRef.current?.focus());
  }

  const imageUrl = (file?: string) =>
    file && availableImages.includes(file) ? `${imageBase}/${file}` : null;
  const name = story.character.name;

  return (
    <>
      <Link href={missionsHref} className={buttonClasses({ variant: "secondary" })}>
        <ArrowLeft className="size-5 rtl:-scale-x-100" />
        {tProject("backToMissions")}
      </Link>

      {/* The friend: their picture and "Laila's story". */}
      <div className="mt-8 flex items-center gap-3">
        <FriendAvatar name={name} imageUrl={imageUrl(story.character.avatar)} />
        <h1 className="text-h1-mobile font-bold sm:text-h1">{t("storyOf", { name })}</h1>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <ScreenDots total={total} current={screen} />
        <p className="text-sm font-semibold text-muted">
          {t("screenOf", { number: screen + 1, total })}
        </p>
      </div>

      {/* tabIndex -1: the card can receive focus from code (see goTo), but
          the Tab key doesn't stop on it. */}
      <div
        ref={cardRef}
        tabIndex={-1}
        className={cardClasses({ radius: "xl", className: "mt-3 overflow-hidden focus-visible:outline-offset-4" })}
      >
        {screen < questionScreen && (
          <StoryCardScreen
            text={story.cards[screen].text}
            imageUrl={imageUrl(story.cards[screen].image)}
            placeholderLabel={t("pictureSoon")}
          />
        )}

        {screen === questionScreen && (
          <div className="p-5 sm:p-8">
            <p className="text-sm font-semibold text-muted">{t("whatDoYouThink")}</p>
            <h2 className="mt-1 text-2xl font-bold">{story.question.prompt}</h2>
            <div className="mt-5 grid gap-3">
              {story.question.options.map((option, index) => (
                <TapOption key={index} selected={answer === index} onSelect={() => answerStory(index)}>
                  {option}
                </TapOption>
              ))}
            </div>
            {/* The friend's reply appears after any answer: there is no
                wrong answer here. aria-live reads it out when it appears. */}
            <div aria-live="polite">
              {answer !== null && (
                <div className="mt-5 flex items-start gap-3 motion-safe:animate-cairo-pop">
                  <FriendAvatar name={name} imageUrl={imageUrl(story.character.avatar)} />
                  <div className="flex-1 rounded-lg bg-brand-50 px-4 py-3">
                    <p className="text-sm font-semibold text-brand-800">{name}</p>
                    <p className="text-lg">{story.question.response}</p>
                  </div>
                </div>
              )}
              {answer !== null && (
                <p className="mt-3">
                  <Chip tone="xp" icon={<Star />}>
                    {t("xpEarned", { xp: XP.storyAnswer })}
                  </Chip>
                </p>
              )}
            </div>
          </div>
        )}

        {screen === missionScreen && (
          <div className="p-5 sm:p-8">
            <Chip icon={<Flag />}>{t("yourMission")}</Chip>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{story.mission}</h2>
            {answer !== null && (
              <p className="mt-4 text-muted">
                {t("yourAnswer", { answer: story.question.options[answer] })}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={nextHref} className={buttonClasses({ size: "lg" })}>
                {planNext ? t("letsPlan") : t("letsBuild")}
                <ArrowRight className="size-5 rtl:-scale-x-100" />
              </Link>
              <button type="button" onClick={() => goTo(0)} className={buttonClasses({ variant: "ghost" })}>
                <RotateCcw className="size-5" />
                {t("seeAgain")}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Back / Next (not on the mission screen, which has its own buttons). */}
      {screen < missionScreen && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {screen > 0 ? (
            <button type="button" onClick={() => goTo(screen - 1)} className={buttonClasses({ variant: "secondary" })}>
              <ArrowLeft className="size-5 rtl:-scale-x-100" />
              {t("back")}
            </button>
          ) : (
            <span />
          )}
          <div className="flex flex-wrap items-center gap-3">
            {/* The question can be skipped: no XP, but never blocked. */}
            {screen === questionScreen && answer === null && (
              <button type="button" onClick={() => goTo(missionScreen)} className={buttonClasses({ variant: "ghost" })}>
                {t("skip")}
              </button>
            )}
            {!(screen === questionScreen && answer === null) && (
              <button type="button" onClick={() => goTo(screen + 1)} className={buttonClasses()}>
                {t("next")}
                <ArrowRight className="size-5 rtl:-scale-x-100" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// One story card: a picture on top and one or two short sentences.
function StoryCardScreen({
  text,
  imageUrl,
  placeholderLabel,
}: {
  text: string;
  imageUrl: string | null;
  placeholderLabel: string;
}) {
  return (
    <>
      {imageUrl ? (
        // alt="": the text below tells the same story. Story pictures are
        // never mirrored on Arabic pages.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt="" className="aspect-video w-full bg-brand-50 object-cover" />
      ) : (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-brand-50 text-muted">
          <ImageIcon aria-hidden="true" className="size-10" />
          <span className="text-sm font-semibold">{placeholderLabel}</span>
        </div>
      )}
      <p className="p-5 text-xl leading-relaxed sm:p-8">{text}</p>
    </>
  );
}
