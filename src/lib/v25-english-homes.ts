/**
 * Realism v25: home places (1-12) in the twelve-test cycle for the v25 English rows, the same device
 * as v22-english-homes.ts. A homed row is tried first at its home on hard Module 2, and only if it has
 * rested for the last eleven tests. Only reviewed advanced rows retain homes; standard rows remain
 * in the pool and are never forced ahead of an advanced item.
 */
export const V25_ENGLISH_HOMES: ReadonlyMap<string, number> = new Map([
  ["v25-long-inference-4", 3],
  ["v25-long-evidence-text-7", 10],
  ["v25-long-evidence-text-8", 5],
  ["v25-long-evidence-text-9", 11],
  ["v25-long-cross-text-10", 6],
  ["v25-long2-inference-0", 12],
  ["v25-long2-evidence-text-7", 5],
  ["v25-long2-cross-text-9", 2],
]);

/** Homed v25 rows that look for their home in Module 1 instead. */
export const V25_ENGLISH_FIRST_MODULE: ReadonlySet<string> = new Set([]);
