import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_MECHANISM_ENGLISH } from "@/lib/v18-mechanism-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 11 English: two mechanisms told apart by separated findings", () => {
  it("matches the requested mix, lengths and choice balance", () => {
    expect(V18_MECHANISM_ENGLISH.map((q) => reviewedReadingType(q)).sort()).toEqual([
      "cross-text",
      "evidence-text",
      "inference",
      "inference",
    ]);
    for (const q of V18_MECHANISM_ENGLISH) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      const n = words(q.passage);
      expect(n, q.id).toBeGreaterThanOrEqual(95);
      expect(n, q.id).toBeLessThanOrEqual(150);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices)
        expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });

  it("never names the key's components in the question stem", () => {
    for (const q of V18_MECHANISM_ENGLISH) expect(q.prompt, q.id).not.toMatch(/\bboth\b|\band\b.*\bover\b/i);
  });
});
