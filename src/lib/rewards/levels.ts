// The learner's level, worked out from their total XP
// (docs/LEARNING-DESIGN.md section 6). Level names are in messages/*.json
// under "Rewards.levels", by id.

export type Level = {
  /** 1 to 7, shown as "Lv 2". */
  number: number;
  /** The name's key in messages/*.json, e.g. "tinkerer". */
  id: string;
  /** The XP needed to reach this level. */
  minXp: number;
};

export const LEVELS: Level[] = [
  { number: 1, id: "spark", minXp: 0 },
  { number: 2, id: "tinkerer", minXp: 100 },
  { number: 3, id: "builder", minXp: 250 },
  { number: 4, id: "fixer", minXp: 450 },
  { number: 5, id: "engineer", minXp: 700 },
  { number: 6, id: "innovator", minXp: 1000 },
  { number: 7, id: "masterMaker", minXp: 1400 },
];

/**
 * Where a learner with `xp` points stands: their level, the next level
 * (null at the top), and how far along they are towards it.
 */
export function levelFor(xp: number) {
  const index = LEVELS.findLastIndex((level) => xp >= level.minXp);
  const level = LEVELS[Math.max(index, 0)];
  const next = LEVELS[index + 1] ?? null;
  return {
    level,
    next,
    /** XP earned since reaching this level. */
    xpIntoLevel: xp - level.minXp,
    /** XP between this level and the next (0 at the top level). */
    xpForNext: next ? next.minXp - level.minXp : 0,
  };
}
