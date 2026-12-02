import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_INTEGRATED_ENGLISH } from "@/lib/v18-integrated-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 10 English: evidence from separate parts of the passage", () => {
  it("pins the reviewed standard labels and unchanged keys", () => {
    expect(V18_INTEGRATED_ENGLISH.map((q) => [q.id, q.difficulty, q.answer])).toEqual([
      ["v18-integrated-inference-0", "standard", "1"],
      ["v18-integrated-evidence-text-1", "standard", "0"],
      ["v18-integrated-cross-text-2", "standard", "3"],
      ["v18-integrated-central-3", "standard", "2"],
    ]);
    expect(V18_INTEGRATED_ENGLISH.map((q) => q.choices[Number(q.answer)])).toEqual([
      "more likely reflects fewer fires burning in wetter conditions than any decline in the farming carried on around the lake.",
      "Most of the rise came from newly registered cardholders, and it was as large at branches whose hours did not change as at branches with longer hours.",
      "She would argue that the pattern may not reflect any effect of trees, since it could arise from other differences between wealthier and poorer neighborhoods.",
      "Reyes holds that the telegraph’s speed changed coverage less than the later practice of selling identical reports to many papers.",
    ]);
  });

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
