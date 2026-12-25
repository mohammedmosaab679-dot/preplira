import type { TrackPassage, TrackQuestion } from "./track-questions";

/**
 * Demanding ACT questions for the question bank and ACT Practice only; Codex set their levels. The timed tests never read them,
 * so adding to these files does not change any test.
 */
export type HardRow = {
  skill: string;
  prompt?: string;
  /** The right choice first, except that "NO CHANGE" is always listed first (see `key`). */
  choices: [string, string, string, string];
  /** Place of the right choice as written here. */
  key?: number;
  why: string;
  ref?: number;
};
export type HardSet = { id: string; passage?: Omit<TrackPassage, "id">; rows: HardRow[] };

const hash = (text: string) =>
  [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

/** The choices in a fixed mixed order; "NO CHANGE" stays first. */
function mix(id: string, row: HardRow) {
  const right = row.choices[row.key ?? 0]!;
  const fixed = row.choices.filter((c) => c === "NO CHANGE");
  const rest = row.choices
    .filter((c) => c !== "NO CHANGE")
    .sort((a, b) => hash(id + a) - hash(id + b));
  const choices = [...fixed, ...rest];
  return { choices, answer: choices.indexOf(right) };
}

export function hardQuestions(
  sets: readonly HardSet[],
  idOf: (set: HardSet, index: number) => string,
  passageId: (set: HardSet) => string,
): TrackQuestion[] {
  return sets.flatMap((set) => {
    const passage = set.passage && { id: passageId(set), ...set.passage };
    return set.rows.map((row, i) => {
      const id = idOf(set, i);
      return {
        id,
        skill: row.skill,
        prompt: row.prompt ?? "",
        ...mix(id, row),
        explanation: row.why,
        ...(passage ? { passage } : {}),
        ...(row.ref ? { ref: row.ref } : {}),
      };
    });
  });
}
