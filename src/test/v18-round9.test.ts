import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_SUBTLE_ENGLISH } from "@/lib/v18-subtle-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 9 English: wrong choices that never contradict the passage", () => {
  it("has long passages and no answer given away by length", () => {
    expect(V18_SUBTLE_ENGLISH).toHaveLength(5);
    for (const q of V18_SUBTLE_ENGLISH) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(85);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices)
        expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
    expect(new Set(V18_SUBTLE_ENGLISH.map((q) => reviewedReadingType(q)))).toEqual(
      new Set(["inference", "evidence-text", "synthesis", "cross-text", "structure"]),
    );
  });

  it("puts the closest trap beside the key: they share most of their opening words", () => {
    const opening = (s: string) => s.split(" ").slice(0, 6).join(" ");
    for (const q of V18_SUBTLE_ENGLISH.filter((q) => ["inference", "synthesis"].includes(reviewedReadingType(q)))) {
      const correct = q.choices[Number(q.answer)]!;
      expect(q.choices.filter((c) => c !== correct && opening(c) === opening(correct)).length, q.id).toBeGreaterThanOrEqual(1);
    }
  });
});
