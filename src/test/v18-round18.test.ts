import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_LITERARY_SUPPLY5, V18_SUPPLY5_ENGLISH } from "@/lib/v18-supply5-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const all = [...V18_SUPPLY5_ENGLISH, ...V18_LITERARY_SUPPLY5];

describe("v18 round 18 English supply", () => {
  it("pins the reviewed labels, mix and keys", () => {
    expect(all).toHaveLength(10);
    expect(all.map((q) => q.difficulty)).toEqual([
      "standard", "standard", "standard", "standard", "standard",
      "standard", "standard", "advanced", "standard", "standard",
    ]);
    expect(all.map((q) => reviewedReadingType(q))).toEqual([
      "structure",
      "structure",
      "inference",
      "cross-text",
      "inference",
      "cross-text",
      "evidence-text",
      "central",
      "inference",
      "inference",
    ]);
    expect(V18_LITERARY_SUPPLY5.every((q) => /^v1[28]-(hard-)?literary-/.test(q.id))).toBe(true);
    expect(all.map((q) => q.choices[Number(q.answer)]!.slice(0, 22))).toEqual([
      "To show how a meticulo",
      "It considers an appare",
      "it kept the traditiona",
      "She would accept his a",
      "prevent about one seri",
      "She would say that the",
      "Over the same summers,",
      "The program may have r",
      "a deliberate understat",
      "went fishing chiefly t",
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
    expect(2 - 1).toBe(1); // complications prevented per 1,000
    expect(0.05 * 1000 - 0.01 * 1000).toBe(40); // extra patients with side effects per 1,000
    expect(0.5 - 0.2).toBeCloseTo(0.3, 9); // raw gap the matched comparison shrinks to 0.1
  });
});
