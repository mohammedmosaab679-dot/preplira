import { describe, expect, it } from "vitest";
import { englishQuestionOrder, isCorrect } from "@/lib/exam-bank";
import { HARD_ENGLISH_BATCH } from "@/lib/hard-english";

describe("hand-written hard English batch", () => {
  it("contains valid, unique questions", () => {
    expect(HARD_ENGLISH_BATCH).toHaveLength(20);
    expect(new Set(HARD_ENGLISH_BATCH.map((q) => q.id)).size).toBe(20);
    expect(new Set(HARD_ENGLISH_BATCH.map((q) => q.passage)).size).toBe(20);
    for (const q of HARD_ENGLISH_BATCH) {
      expect(q.choices).toHaveLength(4);
      expect(new Set(q.choices).size).toBe(4);
      expect(isCorrect(q, q.answer)).toBe(true);
      expect(q.explanation.length).toBeGreaterThan(15);
    }
  });

  it("covers every English category and balances answer positions", () => {
    const categories = HARD_ENGLISH_BATCH.map(englishQuestionOrder);
    expect([0, 1, 2, 3, 4].map((c) => categories.filter((v) => v === c).length)).toEqual([
      3, 11, 3, 2, 1,
    ]);
    for (const position of ["0", "1", "2", "3"]) {
      expect(HARD_ENGLISH_BATCH.filter((q) => q.answer === position).length).toBeGreaterThanOrEqual(
        4,
      );
    }
  });
});
