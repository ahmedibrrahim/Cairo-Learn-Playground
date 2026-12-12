import { Star } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { StepThinkCard } from "@/components/think/StepThinkCard";
import { Chip } from "@/components/ui/Chip";
import type { Locale } from "@/i18n/routing";
import { getBadgeFacts } from "@/lib/content/badgeFacts";
import { getFlow, getNeighbours, linkLabel, type FlowPage } from "@/lib/content/lessonFlow";
import {
  getLessonPage,
  getStarter,
  getThink,
  listImages,
  type ProjectRef,
} from "@/lib/content/loadContent";
import { splitStep } from "@/lib/content/splitStep";
import type { ProjectConfig } from "@/lib/content/types";
import { imageBaseUrl } from "@/lib/content/urls";
import { XP } from "@/lib/rewards/rules";
import { DownloadStarterButton } from "./DownloadStarterButton";
import { GuessCard } from "./GuessCard";
import { GuessCheck } from "./GuessCheck";
import { HintCards } from "./HintCards";
import { IDidItButton } from "./IDidItButton";
import { Markdown } from "./Markdown";
import { MyPlanBox } from "./MyPlanBox";
import { StepNav } from "./StepNav";
import { StepProgressDots } from "./StepProgressDots";
import { TestItBox } from "./TestItBox";
import { TroubleshootingPanel } from "./TroubleshootingPanel";

type Props = {
  projectRef: ProjectRef;
  project: ProjectConfig;
  locale: Locale;
  /** "step-1" ... or "upgrade" */
  pageId: string;
};

// The content of a step (or the Upgrade page), shown beside the playground:
// progress, title, "My plan" (Design and Invent steps), "My guess" (if the
// step has one), download button, text, Test it, a Think card (Invent steps
// whose id a card's "showIn" names), "I did it!", "Was your guess right?",
// hints (Design and Invent steps), "Not working?" and Back/Next.
export async function LessonStep({ projectRef, project, locale, pageId }: Props) {
  const t = await getTranslations("Step");
  const tLesson = await getTranslations("Lesson");

  const page = getLessonPage(projectRef, locale, pageId);
  const parts = splitStep(page.body);
  const flow = getFlow(projectRef.kitId, projectRef.pathwayId, project);
  const { previous, next } = getNeighbours(flow, pageId);
  const steps = flow.filter((p) => p.kind === "step");
  const stepNumber = steps.findIndex((p) => p.id === pageId) + 1;
  const isUpgrade = pageId === "upgrade";
  // Guesses belong to steps; the Upgrade page never asks for one.
  const guess = isUpgrade ? undefined : page.guess;
  // The learner's plan, on the steps of missions with Think cards.
  const think = project.hasThink && !isUpgrade ? getThink(projectRef, locale) : null;
  const thinkPage = flow.find((p) => p.kind === "think");
  // The Think card answered in this step, if any (Invent: "Does it work?" in step 3).
  const stepCard = think?.cards.find((card) => card.showIn === pageId);
  const badgeFacts = stepCard ? getBadgeFacts() : null;

  const markdownProps = {
    imageBase: imageBaseUrl(projectRef),
    availableImages: listImages(projectRef),
    labels: { imagePlaceholder: tLesson("imagePlaceholder"), tip: tLesson("tip") },
  };

  // The words on the Back/Next buttons say where they lead. From the
  // Upgrade (a bonus), Next says "skip to ..." because the learner may not
  // have done it.
  const buttonText = (target: FlowPage, direction: "back" | "next") => {
    if (isUpgrade && target.kind === "checklist") return t("skipToChecklist");
    if (isUpgrade && target.kind === "reflect") return t("skipToReflect");
    if (isUpgrade && target.kind === "quiz") return t("skipToQuiz");
    return t(linkLabel(target, direction, project.category));
  };
  const navLabel = (target: FlowPage | null, direction: "back" | "next") =>
    target ? { href: target.href, label: buttonText(target, direction) } : null;

  return (
    // Lesson text is 18 px (brand kit section 4.2). max-w-[68ch] keeps lines
    // short enough to read comfortably (about 70 letters) when the step fills
    // a wide screen, e.g. on a tablet.
    <article className="mx-auto max-w-[68ch] px-4 py-6 text-lg sm:px-6 lg:px-8">
      {isUpgrade ? (
        // The Upgrade is a bonus: it earns XP, so its chip uses the XP colour
        // with a star (brand kit section 3.4).
        <p>
          <Chip tone="xp" icon={<Star />}>
            {t("bonusChallenge", { xp: XP.upgradeDone })}
          </Chip>
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-base font-semibold text-muted">
            {t("stepOf", { number: stepNumber, total: steps.length })}
          </p>
          <StepProgressDots projectId={project.id} steps={steps} currentId={pageId} />
        </div>
      )}

      {/* Lesson step titles use the H2 size, 24 px (section 4.2). */}
      <h1 className="mt-3 text-2xl font-bold">{page.title}</h1>

      {think && thinkPage && (
        <MyPlanBox projectId={project.id} cards={think.cards} thinkHref={`${thinkPage.href}#${pageId}`} />
      )}

      {guess && <GuessCard projectId={project.id} stepId={pageId} guess={guess} />}

      {page.starter && (
        <DownloadStarterButton fileName={page.starter} content={getStarter(projectRef, page.starter)} />
      )}

      <div className="mt-2">
        <Markdown source={parts.main} {...markdownProps} />
      </div>

      {parts.testIt && (
        <TestItBox label={tLesson("testIt")}>
          <Markdown source={parts.testIt} {...markdownProps} />
        </TestItBox>
      )}

      {stepCard && badgeFacts && (
        <StepThinkCard
          projectId={project.id}
          card={stepCard}
          badgeMissions={badgeFacts.missions}
          badgeCategories={badgeFacts.categories}
        />
      )}

      <IDidItButton projectId={project.id} pageId={pageId} />

      {guess && <GuessCheck projectId={project.id} stepId={pageId} guess={guess} />}

      {/* key: a new step always starts with its hints closed. */}
      {parts.hints.length > 0 && (
        <HintCards
          key={pageId}
          hints={parts.hints.map((hint, index) => (
            <Markdown key={index} source={hint} {...markdownProps} />
          ))}
        />
      )}

      {parts.troubleshooting && (
        <TroubleshootingPanel
          label={tLesson("notWorking")}
          projectId={project.id}
          stepId={isUpgrade ? undefined : pageId}
        >
          <Markdown source={parts.troubleshooting} {...markdownProps} />
        </TroubleshootingPanel>
      )}

      <StepNav previous={navLabel(previous, "back")} next={navLabel(next, "next")} />
    </article>
  );
}
