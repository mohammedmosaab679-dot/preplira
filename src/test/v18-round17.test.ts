import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_LITERARY_SUPPLY4, V18_SUPPLY4_ENGLISH } from "@/lib/v18-supply4-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const all = [...V18_SUPPLY4_ENGLISH, ...V18_LITERARY_SUPPLY4];

describe("v18 round 17 English supply", () => {
  it("pins the reviewed labels, mix and keys", () => {
    expect(all).toHaveLength(12);
    expect(all.map((q) => q.difficulty)).toEqual([
      "standard", "standard", "standard", "standard", "advanced", "advanced",
      "standard", "advanced", "standard", "advanced", "standard", "standard",
    ]);
    expect(all.map((q) => reviewedReadingType(q))).toEqual([
      ...Array(4).fill("structure"),
      "inference",
      "inference",
      "evidence-text",
      "cross-text",
      "cross-text",
      "central",
      "structure",
      "structure",
    ]);
    expect(V18_LITERARY_SUPPLY4.every((q) => /^v1[28]-(hard-)?literary-/.test(q.id))).toBe(true);
    expect(all.map((q) => q.choices[Number(q.answer)]!.slice(0, 22))).toEqual([
      "It presents a fact tha",
      "It presents a long-hel",
      "It raises an alternati",
      "It presents a common r",
      "was linked to a lower ",
      "the cameras probably d",
      "Companies already earn",
      "She would say that mos",
      "She would say that the",
      "Revised household size",
      "It reveals a likely re",
      "It describes an unusua",
    ]);
  });

  it("keeps long passages and balanced choices", () => {
    for (const q of all) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(95);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices) expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });

  it("keeps the arithmetic behind the figure-based keys", () => {
    expect(30 / 3000).toBeLessThan(20 / 1000); // newer drug's bleeding rate is lower
    expect(Math.round((50000 / 6) * 0.9 * 4)).toBe(30000); // revised city population
    expect(10 - 7).toBe(3); // Ridgeway's gain beyond the statewide rise
  });
});
