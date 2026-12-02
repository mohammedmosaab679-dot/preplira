import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_INTEGRATED_ENGLISH } from "@/lib/v18-integrated-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 10 English: evidence from separate parts of the passage", () => {
  it("has long passages and no answer given away by length", () => {
    expect(V18_INTEGRATED_ENGLISH).toHaveLength(4);
    for (const q of V18_INTEGRATED_ENGLISH) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(85);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices)
        expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
    expect(new Set(V18_INTEGRATED_ENGLISH.map((q) => reviewedReadingType(q)))).toEqual(
      new Set(["inference", "evidence-text", "cross-text", "central"]),
    );
  });
});
