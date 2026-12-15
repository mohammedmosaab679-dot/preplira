/**
 * Realism v26: cycle places (1-12) for the v26 English rows, the same device as v25-english-homes.ts. A
 * homed row is tried first at its home on hard Module 2, and only if it has rested for the last eleven
 * tests. Only rows Codex keeps as advanced retain a home.
 */
export const V26_ENGLISH_HOMES: ReadonlyMap<string, number> = new Map([
  ["v26-a-evidence-text-0", 1],
  ["v26-a-evidence-text-3", 8],
  ["v26-a-inference-9", 2],
  ["v26-b-evidence-text-1", 11],
  ["v26-b-inference-9", 3],
  ["v26-c-evidence-text-1", 11],
  ["v26-c-evidence-text-3", 2],
  ["v26-c-inference-9", 1],
]);

/** Homed v26 rows that look for their home in Module 1 instead. */
export const V26_ENGLISH_FIRST_MODULE: ReadonlySet<string> = new Set([]);

/**
 * Second place for each v26 row: six tests after the first, so every homed long row returns twice per
 * twelve-test cycle (never closer than six tests). English repeat limits have ample room (the lock
 * measures 0 repeats at two, four, six and twelve tests), and this doubles how often the long passages
 * reach hard Module 2.
 */
export const V26_ENGLISH_HOMES_SECOND: ReadonlyMap<string, number> = new Map(
  [...V26_ENGLISH_HOMES].map(([id, place]) => [id, ((place - 1 + 6) % 12) + 1] as [string, number]),
);
