import { V27_ENGLISH } from "./v27-english";

/**
 * Realism v27: cycle places (1-12) for the v27 English rows, the same device as v26-english-homes.ts. A
 * homed row is tried first at its home on hard Module 2, and only if it has rested for the last eleven
 * tests. Every row proposed as advanced starts with a home; Codex's review removes the homes of rows it
 * rates standard.
 */
export const V27_ENGLISH_HOMES: ReadonlyMap<string, number> = new Map(
  V27_ENGLISH.map((q, i) => [q.id, (i % 12) + 1] as [string, number]).filter(
    ([id]) => V27_ENGLISH.some((q) => q.id === id && q.difficulty === "advanced"),
  ),
);

/** Homed v27 rows that look for their home in Module 1 instead. */
export const V27_ENGLISH_FIRST_MODULE: ReadonlySet<string> = new Set([]);

/** Second place for each homed v27 row: six tests after the first, as in v26. */
export const V27_ENGLISH_HOMES_SECOND: ReadonlyMap<string, number> = new Map(
  [...V27_ENGLISH_HOMES].map(([id, place]) => [id, ((place - 1 + 6) % 12) + 1] as [string, number]),
);
