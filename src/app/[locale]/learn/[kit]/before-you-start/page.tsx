import { ArrowLeft, ExternalLink, Users } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { currentLocale } from "@/i18n/currentLocale";
import { Link } from "@/i18n/navigation";
import { Markdown } from "@/components/lesson/Markdown";
import { TestItBox } from "@/components/lesson/TestItBox";
import { TroubleshootingPanel } from "@/components/lesson/TroubleshootingPanel";
import { AgentDownload } from "@/components/setup/AgentDownload";
import { BrowserCheck } from "@/components/setup/BrowserCheck";
import { PortMap } from "@/components/setup/PortMap";
import { SetupChecklist } from "@/components/setup/SetupChecklist";
import { buttonClasses } from "@/components/ui/buttonClasses";
import { pathwayHref } from "@/lib/content/lessonFlow";
import { getKit, getSetup, getSetupPart, listKits, listSetupImages } from "@/lib/content/loadContent";
import { splitStep } from "@/lib/content/splitStep";
import type { AgentDownload as DownloadId, SetupConfig } from "@/lib/content/types";
import { setupImageBaseUrl } from "@/lib/content/urls";

// Build this page for every kit that has a setup/ folder, e.g.
// /en/learn/cairo-robot-v1/before-you-start.
export function generateStaticParams() {
  return listKits()
    .filter((kit) => getSetup(kit))
    .map((kit) => ({ kit }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Setup");
  return { title: t("title") };
}

/** The download address of one file, e.g. .../download/v1.0.1/Cairo-Code-Agent-1.0.1-win-x64.exe */
function downloadUrl({ version, releasesUrl, files }: SetupConfig["agent"], id: DownloadId): string {
  return `${releasesUrl}/download/v${version}/${files[id].replace("{version}", version)}`;
}

// "Before you start": everything to do once, before the first mission. The
// words come from content/kits/<kit>/setup/. This part runs on the server
// and draws each part's content; SetupChecklist runs in the browser to open
// and close the parts and remember the ticks.
export default async function BeforeYouStartPage({
  params,
}: PageProps<"/[locale]/learn/[kit]/before-you-start">) {
  const { kit: kitId } = await params;
  const kit = getKit(kitId);
  const setup = getSetup(kitId);
  if (!kit || !setup) notFound();

  const locale = await currentLocale();
  const t = await getTranslations("Setup");
  const tLesson = await getTranslations("Lesson");
  const missionsHref = pathwayHref(kitId, kit.pathways[0]);

  const markdown = (source: string) => (
    <Markdown
      source={source}
      imageBase={setupImageBaseUrl(kitId)}
      availableImages={listSetupImages(kitId)}
      labels={{ imagePlaceholder: tLesson("imagePlaceholder"), tip: tLesson("tip") }}
    />
  );

  // Some parts have something special after their text.
  const extras: Record<string, ReactNode> = {
    gather: <BrowserCheck />,
    install: (
      <AgentDownload
        links={{
          windows: downloadUrl(setup.agent, "windows"),
          macApple: downloadUrl(setup.agent, "macApple"),
          macIntel: downloadUrl(setup.agent, "macIntel"),
        }}
        releasesUrl={setup.agent.releasesUrl}
        steps={{
          windows: markdown(getSetupPart(kitId, locale, "install-windows").body),
          mac: markdown(getSetupPart(kitId, locale, "install-mac").body),
        }}
      />
    ),
    connect: (
      <a href={kit.playgroundUrl} target="_blank" rel="noreferrer" className={buttonClasses({ className: "mt-2" })}>
        {t("openPlayground")}
        <ExternalLink className="size-5" />
      </a>
    ),
    ports: <PortMap kit={kit} locale={locale} />,
  };

  const parts = setup.parts.map((id) => {
    const page = getSetupPart(kitId, locale, id);
    const { main, testIt, troubleshooting } = splitStep(page.body);
    return {
      id,
      title: page.title,
      content: (
        <>
          {markdown(main)}
          {extras[id]}
          {testIt && <TestItBox label={tLesson("testIt")}>{markdown(testIt)}</TestItBox>}
          {troubleshooting && (
            <TroubleshootingPanel label={tLesson("notWorking")}>{markdown(troubleshooting)}</TroubleshootingPanel>
          )}
        </>
      ),
    };
  });

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-reading px-4 py-10 sm:px-6">
        <Link href={missionsHref} className={buttonClasses({ variant: "secondary" })}>
          <ArrowLeft className="size-5 rtl:-scale-x-100" />
          {t("backToMissions")}
        </Link>

        <p className="mt-8 font-semibold text-brand-700">{kit.name[locale]}</p>
        <h1 className="mt-1 text-h1-mobile font-bold sm:text-h1">{t("title")}</h1>
        <p className="mt-2 text-lg text-muted">{t("intro")}</p>
        <p className="mt-4 mb-8 flex items-start gap-3 rounded-md border border-brand-100 bg-brand-50 p-4 text-lg">
          <Users aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-700" />
          {t("grownUp")}
        </p>

        <SetupChecklist kitId={kitId} parts={parts} missionsHref={missionsHref} />
      </div>
    </main>
  );
}
