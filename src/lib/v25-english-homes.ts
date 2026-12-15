/**
 * Realism v25: home places (1-12) in the twelve-test cycle for the v25 English rows, the same device
 * as v22-english-homes.ts. A homed row is tried first at its home on hard Module 2, and only if it has
 * rested for the last eleven tests. Rows with no home are never forced ahead of an advanced item.
 */
export const V25_ENGLISH_HOMES: ReadonlyMap<string, number> = new Map([
  ["v25-long-structure-0", 1],
  ["v25-long-structure-1", 7],
  ["v25-long-central-2", 2],
  ["v25-long-central-3", 8],
  ["v25-long-inference-4", 3],
  ["v25-long-inference-5", 9],
  ["v25-long-inference-6", 4],
  ["v25-long-evidence-text-7", 10],
  ["v25-long-evidence-text-8", 5],
  ["v25-long-evidence-text-9", 11],
  ["v25-long-cross-text-10", 6],
  ["v25-long2-inference-0", 12],
  ["v25-long2-inference-1", 1],
  ["v25-long2-inference-2", 7],
  ["v25-long2-central-3", 3],
  ["v25-long2-central-4", 9],
  ["v25-long2-structure-5", 4],
  ["v25-long2-structure-6", 10],
  ["v25-long2-evidence-text-7", 5],
  ["v25-long2-evidence-text-8", 11],
  ["v25-long2-cross-text-9", 2],
  ["v25-long2-cross-text-10", 6],
]);

/** Homed v25 rows that look for their home in Module 1 instead. */
export const V25_ENGLISH_FIRST_MODULE: ReadonlySet<string> = new Set([]);
