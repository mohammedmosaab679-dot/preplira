import { V26_MATH_HOMES } from "./v26-math-homes";

/**
 * Realism v27: each new Math family (v27-math.ts) joins hard Module 2 only at its home place (1-12) in
 * the twelve-test cycle, at a place where its domain has no other new family. v27 reads every v26, v25
 * and v22 home too.
 */
export const V27_MATH_HOMES: ReadonlyMap<string, { place: number; hard: boolean }> = new Map([
  ...V26_MATH_HOMES,
  ["v27-parabola-line-two-points-greatest-constant", { place: 3, hard: true }],
  ["v27-conditional-from-group-percents", { place: 3, hard: true }],
  ["v27-box-mix-fewest-large", { place: 4, hard: true }],
  ["v27-intercept-gap-leading-coefficient", { place: 4, hard: true }],
  ["v27-two-readings-daily-factor", { place: 10, hard: true }],
  ["v27-circle-inscribed-hexagon-area", { place: 6, hard: true }],
  ["v27-shared-root-greatest-constant", { place: 7, hard: true }],
  ["v27-circle-line-sum-of-y", { place: 9, hard: true }],
  ["v27-percentage-points-count-change", { place: 10, hard: true }],
  ["v27-terminal-point-sine-minus-cosine", { place: 10, hard: true }],
]);
