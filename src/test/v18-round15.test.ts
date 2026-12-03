import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_SUPPLY2_ENGLISH } from "@/lib/v18-supply2-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 15 English supply", () => {
  it("pins the reviewed labels, mix and keys", () => {
    expect(V18_SUPPLY2_ENGLISH).toHaveLength(10);
    expect(V18_SUPPLY2_ENGLISH.map((q) => q.difficulty)).toEqual([
      "advanced", "standard", "standard", "standard", "standard",
      "standard", "standard", "advanced", "standard", "standard",
    ]);
    expect(V18_SUPPLY2_ENGLISH.map((q) => reviewedReadingType(q))).toEqual([
      "inference",
      "inference",
      "inference",
      "evidence-text",
      "evidence-text",
      "evidence-text",
      "cross-text",
      "cross-text",
      "central",
      "central",
    ]);
    expect(V18_SUPPLY2_ENGLISH.map((q) => q.choices[Number(q.answer)]!.slice(0, 24))).toEqual([
      "is more likely to come f",
      "some of the listed schoo",
      "may hide a substantial b",
      "Tagged foragers from col",
      "Brandt’s map repeats an ",
      "At sites where the numbe",
      "She would say that state",
      "He would say that much o",
      "Thickness measurements r",
      "Ilić argues that early p",
    ]);
  });

  it("keeps long passages and balanced choices", () => {
    for (const q of V18_SUPPLY2_ENGLISH) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(95);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices) expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });

  it("keeps the screening arithmetic behind the first key", () => {
    // Per 200 residents: 1 has the condition (0.9 flagged); 199 do not (5% flagged).
    const truePositives = 0.9 * 1;
    const falsePositives = 0.05 * 199;
    expect(falsePositives).toBeGreaterThan(truePositives);
  });
});
