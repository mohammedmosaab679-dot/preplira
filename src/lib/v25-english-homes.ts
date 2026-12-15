/**
 * Realism v25: home places (1-12) in the twelve-test cycle for the v25 English rows, the same device
 * as v22-english-homes.ts. A homed row is tried first at its home on hard Module 2, and only if it has
 * rested for the last eleven tests. Rows with no home are never forced ahead of an advanced item.
 */
export const V25_ENGLISH_HOMES: ReadonlyMap<string, number> = new Map([]);

/** Homed v25 rows that look for their home in Module 1 instead. */
export const V25_ENGLISH_FIRST_MODULE: ReadonlySet<string> = new Set([]);
