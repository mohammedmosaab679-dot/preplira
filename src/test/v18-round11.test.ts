import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_MECHANISM_ENGLISH } from "@/lib/v18-mechanism-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 11 English: two mechanisms told apart by separated findings", () => {
  it("pins the reviewed standard labels and unchanged keys", () => {
    expect(V18_MECHANISM_ENGLISH.map((q) => [q.id, q.difficulty, q.answer])).toEqual([
      ["v18-mechanism-inference-0", "standard", "1"],
      ["v18-mechanism-inference-1", "standard", "0"],
      ["v18-mechanism-evidence-text-2", "standard", "3"],
      ["v18-mechanism-cross-text-3", "standard", "2"],
    ]);
    expect(V18_MECHANISM_ENGLISH.map((q) => q.choices[Number(q.answer)])).toEqual([
      "the regional slowdown, rather than the fee, more likely accounts for most of the decline in sales at the downtown stores.",
      "the arrival of the predator accounts for the pattern of the trout’s decline better than the steady warming of the lake does.",
      "Grades rose about as much in afternoon classes as in first-period classes, the ones that students had most often missed before.",
      "He would say that the decline more likely reflects some change affecting the whole county that was under way before the hospital opened.",
    ]);
  });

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
