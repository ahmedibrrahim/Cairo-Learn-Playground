import { isProjectFinished, type ProjectProgress } from "./localProgress";

// Works out where a learner is on the two trails:
// - the theme trail (a kit's themes, which learners finish one by one),
// - the mission trail (one theme's missions).
//
// The rules:
// - Themes unlock in order. The first theme is always open. Each next theme
//   opens when every mission of the theme before it is finished.
// - Inside an open theme, missions unlock in order. The first mission is
//   open, and each next one opens when the one before it is finished
//   (every step done and the quiz passed, see isProjectFinished).
//
// Locks are shown on the trails only. Progress is saved in this browser for
// now, so lesson pages are never blocked: a learner who moves to another
// computer can still open any lesson. Real locks will be checked on the
// server once accounts exist.

export type TrailStatus =
  /** Finished: for a mission, every step done and the quiz passed; for a theme, every mission finished. */
  | "done"
  /** Started, but not finished yet. */
  | "inProgress"
  /** Open, not started yet. */
  | "ready"
  /** The mission (or theme) before it isn't finished yet. */
  | "locked"
  /** Not written yet. Shown as "Coming soon". */
  | "comingSoon";

/** What the rules need to know about each mission. */
export type MissionInfo = {
  projectId: string;
  /** false when the mission isn't written yet ("Coming soon"). */
  exists: boolean;
  stepIds: string[];
};

function isFinished({ projectId, stepIds }: MissionInfo, all: Record<string, ProjectProgress>) {
  const progress = all[projectId];
  return progress ? isProjectFinished(progress, stepIds) : false;
}

function isStarted({ projectId }: MissionInfo, all: Record<string, ProjectProgress>) {
  const progress = all[projectId];
  return progress ? progress.steps.length > 0 || progress.upgradeDone || progress.quizBest > 0 : false;
}

/**
 * One status per mission, in the same order as `missions` (pass them in
 * mission order). `firstOpen` is false when the theme itself is still
 * locked: then its missions show as locked too, except ones already done.
 */
export function getMissionStatuses(
  missions: MissionInfo[],
  allProgress: Record<string, ProjectProgress>,
  firstOpen = true,
): TrailStatus[] {
  // The first mission is open when the theme is, as if a mission "before" it was finished.
  let previousFinished = firstOpen;

  return missions.map((mission) => {
    let status: TrailStatus;
    if (!mission.exists) {
      status = "comingSoon";
    } else if (isFinished(mission, allProgress)) {
      // Checked before "locked": a mission the learner really finished
      // always shows as done.
      status = "done";
    } else if (!previousFinished) {
      status = "locked";
    } else if (isStarted(mission, allProgress)) {
      status = "inProgress";
    } else {
      status = "ready";
    }
    previousFinished = status === "done";
    return status;
  });
}

/**
 * True when every mission of a theme is finished. A theme with missions that
 * aren't written yet can't be finished.
 */
export function isThemeDone(missions: MissionInfo[], allProgress: Record<string, ProjectProgress>) {
  return missions.length > 0 && missions.every((m) => m.exists && isFinished(m, allProgress));
}

/** One status per theme, in the same order as `themes` (pass them in theme order). */
export function getThemeStatuses(
  themes: { missions: MissionInfo[] }[],
  allProgress: Record<string, ProjectProgress>,
): TrailStatus[] {
  // The first theme is always open.
  let previousDone = true;

  return themes.map(({ missions }) => {
    let status: TrailStatus;
    if (!missions.some((m) => m.exists)) {
      status = "comingSoon"; // none of its missions is written yet
    } else if (isThemeDone(missions, allProgress)) {
      status = "done";
    } else if (!previousDone) {
      status = "locked";
    } else if (missions.some((m) => isStarted(m, allProgress) || isFinished(m, allProgress))) {
      status = "inProgress";
    } else {
      status = "ready";
    }
    previousDone = status === "done";
    return status;
  });
}
