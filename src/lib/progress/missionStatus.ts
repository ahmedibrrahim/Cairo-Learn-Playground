import { isProjectFinished, type ProjectProgress } from "./localProgress";

// Works out where a learner is on a kit's mission trail: which missions are
// done, which one is next, and which are still locked.
//
// The rule: missions unlock in order. The first mission is always open, and
// each next one opens when the one before it is finished (every step done
// and the quiz passed, see isProjectFinished).
//
// Locks are shown on the missions page only. Progress is saved in this
// browser for now, so lesson pages are never blocked: a learner who moves to
// another computer can still open any lesson. Real locks will be checked on
// the server once accounts exist.

export type MissionStatus =
  /** Every step done and the quiz passed. */
  | "done"
  /** Started (a step, the upgrade or the quiz), but not finished yet. */
  | "inProgress"
  /** Open, not started yet. */
  | "ready"
  /** The mission before it isn't finished yet. */
  | "locked"
  /** Not written yet. Shown as "Coming soon". */
  | "comingSoon";

/** What getMissionStatuses needs to know about each mission. */
export type MissionInfo = {
  projectId: string;
  /** false when the mission isn't written yet ("Coming soon"). */
  exists: boolean;
  stepIds: string[];
};

/**
 * One status per mission, in the same order as `missions`. Pass the kit's
 * missions in mission order (see listKitProjects in loadContent.ts).
 */
export function getMissionStatuses(
  missions: MissionInfo[],
  allProgress: Record<string, ProjectProgress>,
): MissionStatus[] {
  // The first mission is always open, as if a mission "before" it was finished.
  let previousFinished = true;

  return missions.map(({ projectId, exists, stepIds }) => {
    const progress = allProgress[projectId];
    let status: MissionStatus;

    if (!exists) {
      status = "comingSoon";
    } else if (progress && isProjectFinished(progress, stepIds)) {
      // Checked before "locked": a mission the learner really finished
      // always shows as done.
      status = "done";
    } else if (!previousFinished) {
      status = "locked";
    } else if (progress && (progress.steps.length > 0 || progress.upgradeDone || progress.quizBest > 0)) {
      status = "inProgress";
    } else {
      status = "ready";
    }

    previousFinished = status === "done";
    return status;
  });
}
