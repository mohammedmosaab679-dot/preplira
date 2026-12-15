import { V22_R7_HOMES } from "./v22-math-homes";
/**
 * Realism v25: each new Math family (v25-math.ts) joins hard Module 2 only at its home place (1–12) in
 * the twelve-test cycle, ranked right after the round-5 families, exactly as the round-7 families do.
 * v25 reads the round-7 homes too, so everything v22 placed stays where it was.
 */
export const V25_MATH_HOMES: ReadonlyMap<string, { place: number; hard: boolean }> = new Map([
  ...V22_R7_HOMES,
  ["v25-similar-solids-volume-scale", { place: 1, hard: true }],
  ["v25-best-fit-residual-percent", { place: 2, hard: true }],
  ["v25-box-plots-quarter-counts", { place: 3, hard: true }],
  ["v25-sale-system-count", { place: 4, hard: true }],
  ["v25-line-graph-same-percent-next", { place: 5, hard: true }],
  ["v25-launch-height-from-equal-heights", { place: 6, hard: true }],
  ["v25-histogram-median-after-removal", { place: 7, hard: true }],
  ["v25-decay-halfway-reading", { place: 8, hard: true }],
]);
