import { describe, expect, it } from "vitest";
import type { ActWrittenSet } from "@/lib/act-forms";
import { ACT_ENGLISH_A } from "@/lib/act-english-a";
import { ACT_ENGLISH_B } from "@/lib/act-english-b";
import { ACT_ENGLISH_C } from "@/lib/act-english-c";
import { ACT_ENGLISH_D } from "@/lib/act-english-d";
import { ACT_ENGLISH_EXTRA } from "@/lib/act-english-extra";
import { ACT_READING_LITERARY } from "@/lib/act-reading-literary";
import { ACT_READING_SOCIAL } from "@/lib/act-reading-social";
import { ACT_READING_HUMANITIES } from "@/lib/act-reading-humanities";
import { ACT_READING_NATURAL } from "@/lib/act-reading-natural";
import { ACT_READING_EXTRA } from "@/lib/act-reading-extra";

/**
 * A key that is the single longest choice gives the answer away. On ACT's released tests that
 * happens on roughly a quarter of items. Each file stays between 10% and 30%: never the longest is a
 * giveaway too.
 */
const FILES: Record<string, readonly ActWrittenSet[]> = {
  "english-a": ACT_ENGLISH_A,
  "english-b": ACT_ENGLISH_B,
  "english-c": ACT_ENGLISH_C,
  "english-d": ACT_ENGLISH_D,
  "english-extra": ACT_ENGLISH_EXTRA,
  "reading-literary": ACT_READING_LITERARY,
  "reading-social": ACT_READING_SOCIAL,
  "reading-humanities": ACT_READING_HUMANITIES,
  "reading-natural": ACT_READING_NATURAL,
  "reading-extra": ACT_READING_EXTRA,
};

export function longestKeys(sets: readonly ActWrittenSet[]) {
  const ids: string[] = [];
  let total = 0;
  for (const set of sets)
    for (const q of set.questions) {
      total++;
      const lens = q.choices.map((c) => c.trim().length);
      const max = Math.max(...lens);
      if (lens[q.answer] === max && lens.filter((l) => l === max).length === 1) ids.push(q.id);
    }
  return { ids, total, share: total ? ids.length / total : 0 };
}

describe("ACT written choices", () => {
  for (const [name, sets] of Object.entries(FILES))
    it(`${name}: the key is the longest choice about as often as chance`, () => {
      const { ids, total, share } = longestKeys(sets);
      expect(
        share,
        `${name}: ${ids.length}/${total} keys are the longest choice: ${ids.join(", ")}`,
      ).toBeLessThanOrEqual(0.3);
      expect(
        share,
        `${name}: only ${ids.length}/${total} keys are the longest choice`,
      ).toBeGreaterThanOrEqual(0.1);
    });
});
