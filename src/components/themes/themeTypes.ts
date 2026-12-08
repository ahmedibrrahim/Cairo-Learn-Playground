import type { MissionInfo } from "@/lib/progress/trailStatus";

// The shape of data the themes page (a server component) prepares from the
// content files and hands to the theme trail (which runs in the browser).
// In the content files a theme is a "pathway".

/** One theme on the theme trail. */
export type TrailTheme = {
  pathwayId: string;
  /** Its place in the kit: 1, 2, 3 ... shown as "Theme 1". */
  number: number;
  title: string;
  summary: string;
  href: string;
  /** The theme's missions in order, for progress and unlocking. */
  missions: MissionInfo[];
};
