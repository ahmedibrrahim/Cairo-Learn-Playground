import { notFound } from "next/navigation";
import { WorkspaceShell } from "@/components/lesson/WorkspaceShell";
import { getKit, getProject } from "@/lib/content/loadContent";

// Shared by the step pages and the Upgrade page. Because a layout stays on
// screen while you move between its pages, the playground iframe inside it
// is not reloaded when the learner goes from one step to the next.
export default async function WorkspaceLayout({
  children,
  params,
}: LayoutProps<"/[locale]/learn/[pathway]/[project]">) {
  const { pathway, project } = await params;
  const loaded = getProject(pathway, project);
  if (!loaded) notFound();

  const kit = getKit(loaded.ref.kitId);
  return <WorkspaceShell playgroundUrl={kit.playgroundUrl}>{children}</WorkspaceShell>;
}
