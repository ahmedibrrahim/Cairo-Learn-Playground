import { useSyncExternalStore } from "react";

// What the learner's computer and browser look like, so "Before you start"
// can show the right download and say if the browser works. It is a best
// guess from what the browser tells every website. Nothing is saved or sent.

export type Computer = {
  system: "windows" | "mac" | "other";
  /**
   * - "works": Chrome or Edge on a computer.
   * - "switch": another browser (Safari can't reach the Cairo Code Agent).
   * - "mobile": a phone or tablet, which can't send programs to the robot.
   */
  browser: "works" | "switch" | "mobile";
};

function detect(): Computer {
  const ua = navigator.userAgent;
  // An iPad says it is a Mac, but a Mac has no touch screen.
  const mobile = /Android|iPhone|iPad|Mobile/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const chromeOrEdge = /Chrome\//.test(ua) && !/OPR\/|Chromebook|CrOS/.test(ua);
  return {
    system: /Windows/.test(ua) ? "windows" : /Macintosh/.test(ua) ? "mac" : "other",
    browser: mobile ? "mobile" : chromeOrEdge ? "works" : "switch",
  };
}

// The answer never changes while the page is open, so it is worked out once.
let computer: Computer | null = null;
const noSubscribe = () => () => {};

/** null on the server and for the first moment in the browser. */
export function useComputer(): Computer | null {
  return useSyncExternalStore(noSubscribe, () => (computer ??= detect()), () => null);
}
