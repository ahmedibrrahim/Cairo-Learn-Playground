import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getFlow, getNeighbours, type FlowPage } from "@/lib/content/lessonFlow";
import {
  getLessonPage,
  getStarter,
  listImages,
  type ProjectRef,
} from "@/lib/content/loadContent";
import { splitStep } from "@/lib/content/splitStep";
import type { ProjectConfig } from "@/lib/content/types";
import { imageBaseUrl } from "@/lib/content/urls";
import { DownloadStarterButton } from "./DownloadStarterButton";
import { IDidItButton } from "./IDidItButton";
import { Markdown } from "./Markdown";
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
// progress, title, download button, text, Test it, "I did it!",
// "Not working?" and Back/Next.
export async function LessonStep({ projectRef, project, locale, pageId }: Props) {
  const t = await getTranslations("Step");
  const tLesson = await getTranslations("Lesson");

  const page = getLessonPage(projectRef, locale, pageId);
  const parts = splitStep(page.body);
  const flow = getFlow(projectRef.pathwayId, project);
  const { previous, next } = getNeighbours(flow, pageId);
  const steps = flow.filter((p) => p.kind === "step");
  const stepNumber = steps.findIndex((p) => p.id === pageId) + 1;
  const isUpgrade = pageId === "upgrade";

  const markdownProps = {
    imageBase: imageBaseUrl(projectRef),
    availableImages: listImages(projectRef),
    labels: { imagePlaceholder: tLesson("imagePlaceholder"), tip: tLesson("tip") },
  };

  const navLabel = (target: FlowPage | null, direction: "back" | "next") => {
    if (!target) return null;
    const label =
      target.kind === "intro"
        ? t("toIntro")
        : target.kind === "upgrade"
          ? t("toUpgrade")
          : target.kind === "quiz"
            ? isUpgrade ? t("skipToQuiz") : t("toQuiz")
            : direction === "back"
              ? t("back")
              : t("next");
    return { href: target.href, label };
  };

  return (
    <article className="px-6 py-6 text-lg text-neutral-900 lg:px-8">
      {isUpgrade ? (
        <p className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
          {t("optionalChallenge")}
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-bold text-neutral-600">
            {t("stepOf", { number: stepNumber, total: steps.length })}
          </p>
          <StepProgressDots projectId={project.id} steps={steps} currentId={pageId} />
        </div>
      )}

      <h1 className="mt-3 text-3xl font-extrabold text-neutral-900">{page.title}</h1>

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

      <IDidItButton projectId={project.id} pageId={pageId} />

      {parts.troubleshooting && (
        <TroubleshootingPanel label={tLesson("notWorking")}>
          <Markdown source={parts.troubleshooting} {...markdownProps} />
        </TroubleshootingPanel>
      )}

      <StepNav previous={navLabel(previous, "back")} next={navLabel(next, "next")} />
    </article>
  );
}
