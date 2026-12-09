// The shapes of data a theme's missions page (a server component) prepares
// from the content files and hands to the mission trail (which runs in the
// browser).

import type { Friend } from "@/lib/content/types";

/** One mission (project) on the trail. */
export type TrailMission = {
  projectId: string;
  /** Short code shown to learners, e.g. "E1". */
  code: string;
  /** false when the mission isn't written yet ("Coming soon"). */
  exists: boolean;
  /** From the mission's intro.md; null when it isn't written yet. */
  title: string | null;
  summary: string;
  minutes: number;
  /** The friend this mission helps; null when it has no story or isn't written yet. */
  friend: Friend | null;
  /** Web address of the cover picture, or null when there isn't one yet. */
  imageUrl: string | null;
  href: string;
  stepIds: string[];
};

/** One stretch of the trail: a category such as Explore, Design or Invent. */
export type TrailZone = {
  /** Unique key, e.g. "explore". */
  key: string;
  title: string;
  missions: TrailMission[];
};
