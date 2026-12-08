import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { currentLocale } from "@/i18n/currentLocale";
import { ComingSoonKitCard } from "@/components/kits/ComingSoonKitCard";
import { KitCard } from "@/components/kits/KitCard";
import { kitHref } from "@/lib/content/lessonFlow";
import { getKit, listKits, listPathwayProjectSteps } from "@/lib/content/loadContent";

/** How many grey "New robot · Coming soon" cards to show after the real kits. */
const COMING_SOON_CARDS = 2;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("KitSelect");
  return { title: t("title") };
}

// "Choose your robot": the first step of learning. Each kit is shown as a
// robot to pick, like choosing a character in a game. Picking one opens
// that kit's themes.
export default async function ChooseRobotPage() {
  const locale = await currentLocale();
  const t = await getTranslations("KitSelect");

  const kits = listKits().flatMap((kitId) => {
    const kit = getKit(kitId);
    if (!kit) return [];
    const projects = kit.pathways.flatMap((pathwayId) => listPathwayProjectSteps(kitId, pathwayId));
    return [
      {
        kitId,
        kit,
        themeCount: kit.pathways.length,
        missionCount: projects.length,
        // Only written missions can be finished, so only they count as done.
        missions: projects
          .filter((p) => p.exists)
          .map(({ projectId, stepIds }) => ({ projectId, stepIds })),
      },
    ];
  });

  return (
    <main className="flex flex-1 flex-col">
      {/* The title sits on the Ink brand band and carries on the header's
          band (brand kit section 6.1), like the home page. */}
      <section className="brand-band brand-band-under-header">
        <div className="mx-auto max-w-page px-4 py-10 sm:px-6 sm:py-14">
          <h1 className="text-h1-mobile font-bold text-white sm:text-h1">{t("title")}</h1>
          <p className="mt-3 max-w-[60ch] text-lg text-white/80">{t("subtitle")}</p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-page px-4 py-10 sm:px-6">
        {/* A list, so screen readers say how many robots there are. */}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kits.map(({ kitId, kit, themeCount, missionCount, missions }) => (
            <li key={kitId}>
              <KitCard
                href={kitHref(kitId)}
                name={kit.name[locale]}
                tagline={kit.tagline[locale]}
                themeCount={themeCount}
                missionCount={missionCount}
                missions={missions}
              />
            </li>
          ))}
          {Array.from({ length: COMING_SOON_CARDS }, (_, index) => (
            <li key={`coming-soon-${index}`}>
              <ComingSoonKitCard />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
