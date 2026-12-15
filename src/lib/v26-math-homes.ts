import { V25_MATH_HOMES } from "./v25-math-homes";

/**
 * Realism v26: each new Math family (v26-math.ts) joins hard Module 2 only at its home place (1-12) in
 * the twelve-test cycle, ranked right after the round-5 families. v26 reads every v25 and v22 home too.
 */
export const V26_MATH_HOMES: ReadonlyMap<string, { place: number; hard: boolean }> = new Map([
  ...V25_MATH_HOMES,
  ["v26-parabola-roots-point-vertex-height", { place: 1, hard: true }],
  ["v26-symmetric-system-sum", { place: 1, hard: true }],
  ["v26-exponential-two-readings-initial", { place: 2, hard: true }],
  ["v26-sector-area-from-arc-length", { place: 2, hard: true }],
  ["v26-histogram-estimated-mean", { place: 3, hard: true }],
  ["v26-box-plot-median-after-two-changes", { place: 4, hard: true }],
  ["v26-line-graph-greatest-rise-percent", { place: 5, hard: true }],
  ["v26-mean-after-removal-count", { place: 9, hard: true }],
]);
