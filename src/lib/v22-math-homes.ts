import { V22_MATH_HARD_R5 } from "./v22-math-hard-r5";

/**
 * Realism v22 round 6: home places (1–12) in the twelve-test Math cycle. A family with a home is
 * chosen only at its home, so it returns once per cycle and never inside the twelve-test repeat
 * window. Hard Module 2 also ranks the round-5 families first at their homes: the advanced
 * geometry and data pools are crowded, and two of them were otherwise almost never chosen.
 * Labels, slot difficulties and domain counts are untouched; only the order of fresh families moves.
 */
export const V22_MATH_HOMES: ReadonlyMap<string, number> = new Map([
  // Round 5 hard families (hard Module 2): no two of one domain share a place.
  ["v22-system-infinite-parameters", 2],
  ["v22-box-plots-iqr-difference", 4],
  ["v22-circle-tangent-axis-constant", 7],
  ["v22-line-graph-peak-drop-percent", 7],
  ["v22-cosine-complement-perimeter", 9],
  ["v22-histogram-conditional-percent", 10],
  ["v22-sine-cosine-complement-angle", 10],
  // v22-circle-general-form-area has no home: delivery labels it standard on Module 2 (Codex,
  // round 5), so ranking it first on an advanced slot would lower hard Module 2's advanced share.
  // The structures that repeated most across hard-route sittings (two places each per cycle):
  // each keeps the place it was chosen at most often.
  ["v11-grouped-mean-shift", 1],
  ["v11-fahrenheit-change", 2],
  ["v11-lines-and-axis-triangle", 3],
  ["v11-library-checkouts-change", 10],
  ["multi-decay-threshold", 10],
  ["v18-ramp-table-angle", 11],
  // Homing the next three (missing-day, launch-height, formula-width) only moved the repeats to
  // other families (24 of 1,320 either way), so they are left out.
]);

/** Round-5 families ranked first at their home on hard Module 2. */
export const V22_MATH_FEATURED: ReadonlySet<string> = new Set(
  V22_MATH_HARD_R5.map((f) => f.id).filter((id) => V22_MATH_HOMES.has(id)),
);
