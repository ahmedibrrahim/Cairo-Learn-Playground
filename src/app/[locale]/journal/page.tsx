import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { currentLocale } from "@/i18n/currentLocale";
import { JournalLevel } from "@/components/journal/JournalLevel";
import { MakerJournal } from "@/components/journal/MakerJournal";
import type { JournalMission } from "@/components/journal/journalTypes";
import type { Locale } from "@/i18n/routing";
import { getBadgeFacts } from "@/lib/content/badgeFacts";
import { getFriend } from "@/lib/content/friend";
import { missionStartHref, projectCode, projectHref } from "@/lib/content/lessonFlow";
import {
  getChecklist,
  getLessonPage,
  getProject,
  getReflection,
  getStory,
  getThink,
  listAllProjectRefs,
  type ProjectRef,
} from "@/lib/content/loadContent";
import type { ProjectConfig } from "@/lib/content/types";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Journal");
  return { title: t("title") };
}

// The Maker Journal (docs/LEARNING-DESIGN.md section 7): the learner's
// level, badges, and everything they thought and made in each mission.
// This server part reads the mission texts (story question, Think cards,
// guesses, checklist, reflection questions) in the page's language. MakerJournal runs in the
// browser and matches them to the answers saved there.
export default async function JournalPage() {
  const locale = await currentLocale();
  const t = await getTranslations("Journal");

  const refs = listAllProjectRefs();
  const loaded = refs.flatMap((ref) => {
    const found = getProject(ref.kitId, ref.pathwayId, ref.projectId);
    return found ? [found] : [];
  });

  const missions = loaded.map(({ ref, project }) => journalMission(ref, project, locale));

  // What the badge rules need to know about missions and categories.
  const badgeFacts = getBadgeFacts();

  // "Start your first mission" opens the first written mission.
  const first = loaded[0];
  const startHref = first ? missionStartHref(first.ref.kitId, first.ref.pathwayId, first.project) : "/learn";

  return (
    <main className="flex flex-1 flex-col">
      {/* The title on the Ink brand band, carrying on the header's band. */}
      <section className="brand-band brand-band-under-header">
        <div className="mx-auto max-w-reading px-4 py-10 sm:px-6 sm:py-12">
          <h1 className="text-h1-mobile font-bold text-white sm:text-h1">{t("title")}</h1>
          <p className="mt-2 text-lg text-white/80">{t("privacy")}</p>
          <JournalLevel />
        </div>
      </section>

      <div className="mx-auto w-full max-w-reading px-4 pb-12 sm:px-6">
        <MakerJournal
          missions={missions}
          badgeMissions={badgeFacts.missions}
          badgeCategories={badgeFacts.categories}
          startHref={startHref}
        />
      </div>
    </main>
  );
}

/** One mission's texts for the journal, in the page's language. */
function journalMission(
  ref: ProjectRef,
  project: ProjectConfig,
  locale: Locale,
): JournalMission {
  const story = project.hasStory ? getStory(ref, locale) : null;
  const think = project.hasThink ? getThink(ref, locale) : null;
  const checklist = project.hasChecklist ? getChecklist(ref, locale) : null;
  const reflection = project.hasReflect ? getReflection(ref, locale) : null;

  const stepTitles: JournalMission["stepTitles"] = {};
  const guesses: JournalMission["guesses"] = {};
  for (const stepId of project.steps) {
    const page = getLessonPage(ref, locale, stepId);
    stepTitles[stepId] = page.title;
    if (page.guess) guesses[stepId] = page.guess;
  }

  return {
    projectId: project.id,
    code: projectCode(project.id),
    title: getLessonPage(ref, locale, "intro").title,
    href: projectHref(ref.kitId, ref.pathwayId, project.id),
    category: project.category,
    stepIds: project.steps,
    stepTitles,
    friend: getFriend(ref, project, locale),
    storyQuestion: story ? { prompt: story.question.prompt, options: story.question.options } : null,
    think: think?.cards ?? null,
    guesses,
    checklist: checklist?.items ?? null,
    rubric: checklist?.rubric ?? null,
    reflection: reflection?.questions ?? null,
  };
}
