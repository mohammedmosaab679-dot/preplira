/**
 * Realism v22 round 7: home places (1-12) in a twelve-test cycle for the long2 English rows, the
 * English analogue of v22-math-homes.ts. On hard Module 2, a row is tried first at its home when a
 * slot of its type and difficulty opens, and only if it has rested for the last eleven tests, so it
 * returns about once per cycle and never inside the twelve-test repeat window. The large shared
 * pools otherwise reached barely half of these rows in 60 sittings. The 13 long2 rows judged standard in round 7b have no
 * home, so they never displace an advanced item. No label, slot difficulty or
 * type count changes; only the order in which fresh rows are tried moves.
 */
export const V22_ENGLISH_HOMES: ReadonlyMap<string, number> = new Map([
  ["v22-long2-structure-11", 1],
  ["v22-long2-central-14", 2],
  ["v22-long2-synthesis-7", 2],
  ["v22-long2-inference-17", 3],
  ["v22-long2-cross-text-20", 4],
  ["v22-long2-structure-12", 6],
  ["v22-long2-central-15", 7],
  ["v22-long2-inference-18", 8],
  ["v22-long2-evidence-text-23", 8],
  ["v22-long2-structure-13", 9],
  ["v22-long2-inference-19", 11],
  ["v22-long2-evidence-text-24", 11],
  ["v22-long2-evidence-text-25", 12],
  ["v22-long-structure-9", 6],
  ["v22-long-cross-text-6", 9],
  ["v22-long-evidence-text-8", 12],
]);

/**
 * Homed rows that look for their home in Module 1 instead. The round-5 row below is relabeled standard
 * on hard Module 2, and the round-7 rows pushed it out of the first 60 sittings of each route.
 */
export const V22_ENGLISH_FIRST_MODULE: ReadonlySet<string> = new Set([
  "v22-long-structure-9",
  "v22-long-cross-text-6",
  "v22-long-evidence-text-8",
]);

/** Where a test stands in the twelve-test English cycle (1-12). */
export const englishPlaceV22 = (form: number) => ((((form - 1) % 12) + 12) % 12) + 1;
