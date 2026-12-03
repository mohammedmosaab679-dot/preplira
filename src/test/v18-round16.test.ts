import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_SUPPLY3_ENGLISH } from "@/lib/v18-supply3-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 16 English supply", () => {
  it("pins the reviewed labels, mix and keys", () => {
    expect(V18_SUPPLY3_ENGLISH).toHaveLength(12);
    expect(V18_SUPPLY3_ENGLISH.map((q) => q.difficulty)).toEqual([
      "standard", "advanced", "advanced", "standard", "standard",
      "standard", "standard", "advanced", "standard", "standard",
      "standard", "advanced",
    ]);
    expect(V18_SUPPLY3_ENGLISH.map((q) => reviewedReadingType(q))).toEqual([
      ...Array(5).fill("inference"),
      ...Array(2).fill("evidence-text"),
      ...Array(3).fill("cross-text"),
      ...Array(2).fill("central"),
    ]);
    expect(V18_SUPPLY3_ENGLISH.map((q) => q.choices[Number(q.answer)]!.slice(0, 22))).toEqual([
      "about 62 percent, sinc",
      "probably fell by rough",
      "less likely to be invo",
      "was probably copied af",
      "may account for the so",
      "Among speakers of the ",
      "Among couples who met ",
      "She would say that Val",
      "He would say that the ",
      "She would say that the",
      "The trial was followed",
      "The highway likely add",
    ]);
  });

  it("keeps long passages and balanced choices", () => {
    for (const q of V18_SUPPLY3_ENGLISH) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(95);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices) expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });

  it("keeps the arithmetic behind the figure-based keys", () => {
    // Parks: responders 30% at 80%, nonresponders 70% at 55%.
    expect(0.3 * 80 + 0.7 * 55).toBeCloseTo(62.5, 9);
    // Bike lanes: 10 deaths per T trips becomes 14 per 3T trips, about half the risk.
    expect(14 / 3 / 10).toBeGreaterThan(0.4);
    expect(14 / 3 / 10).toBeLessThan(0.55);
    // Intersection: residents 90% of drivers but 75% of crash drivers.
    expect(75 / 90).toBeLessThan(25 / 10);
    // Hospitals: severe shares that reproduce the overall rates; Valley lower in each group.
    const valleySevere = (4 - 1) / (8 - 1);
    const ridgeSevere = (3 - 1.5) / (10 - 1.5);
    expect(valleySevere).toBeGreaterThan(ridgeSevere);
    expect(8 * valleySevere + 1 * (1 - valleySevere)).toBeCloseTo(4, 9);
    expect(10 * ridgeSevere + 1.5 * (1 - ridgeSevere)).toBeCloseTo(3, 9);
  });
});
