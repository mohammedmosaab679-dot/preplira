import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_HARD_ENGLISH } from "@/lib/v18-hard-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 6 hard English", () => {
  it("are well formed, long and do not give the answer away by length", () => {
    expect(V18_HARD_ENGLISH).toHaveLength(7);
    expect(new Set(V18_HARD_ENGLISH.map((q) => q.id)).size).toBe(7);
    for (const q of V18_HARD_ENGLISH) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      // Long passages keep English Module 2 above its 67-word average.
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(80);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices)
        expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });

  it("are reasoning questions, not single-rule grammar", () => {
    const types = new Set(V18_HARD_ENGLISH.map((q) => reviewedReadingType(q)));
    expect([...types].sort()).toEqual(["central", "cross-text", "evidence-text", "inference", "structure"]);
    expect(V18_HARD_ENGLISH.filter((q) => q.id.startsWith("v18-hard-literary-"))).toHaveLength(1);
  });
});
