import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { currentLocale } from "@/i18n/currentLocale";
import { LessonStep } from "@/components/lesson/LessonStep";
import { getLessonPage, getProject, listProjectParams } from "@/lib/content/loadContent";

// Build this page for every written project. (Projects without an Upgrade
// show "page not found".)
export function generateStaticParams() {
  return listProjectParams();
}


export async function generateMetadata({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/upgrade">): Promise<Metadata> {
  const { kit, pathway, project } = await params;
  const loaded = getProject(kit, pathway, project);
  if (!loaded?.project.hasUpgrade) return {};
  return { title: getLessonPage(loaded.ref, await currentLocale(), "upgrade").title };
}

// The optional extra challenge after the last step, with the playground.
export default async function UpgradePage({
  params,
}: PageProps<"/[locale]/learn/[kit]/[pathway]/[project]/upgrade">) {
  const { kit, pathway, project } = await params;
  const loaded = getProject(kit, pathway, project);
  if (!loaded?.project.hasUpgrade) notFound();

  return (
    <LessonStep
      projectRef={loaded.ref}
      project={loaded.project}
      locale={await currentLocale()}
      pageId="upgrade"
    />
  );
}
