import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { LessonStep } from "@/components/lesson/LessonStep";
import {
  getLessonPage,
  getProject,
  listProjectParams,
} from "@/lib/content/loadContent";

// Build one page per step, e.g. /en/learn/cairo-robot-v1/e1-hello-robot/step-1.
export function generateStaticParams() {
  return listProjectParams().flatMap((params) =>
    (getProject(params.kit, params.project)?.project.steps ?? []).map((step) => ({
      ...params,
      step,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[kit]/[project]/[step]">): Promise<Metadata> {
  const { kit, project, step } = await params;
  const loaded = getProject(kit, project);
  if (!loaded || !loaded.project.steps.includes(step)) return {};
  return { title: getLessonPage(loaded.ref, await currentLocale(), step).title };
}

export default async function StepPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[project]/[step]">) {
  const { kit, project, step } = await params;
  const loaded = getProject(kit, project);
  if (!loaded || !loaded.project.steps.includes(step)) notFound();

  return (
    <LessonStep
      projectRef={loaded.ref}
      project={loaded.project}
      locale={await currentLocale()}
      pageId={step}
    />
  );
}
