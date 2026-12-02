import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_INTERDEPENDENT_ENGLISH } from "@/lib/v18-interdependent-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 12 English: reviewed demand and answer validity", () => {
  // Review: totals plus subgroup rates already imply the enrollment shift; the portrait
  // needs only a straightforward date interval; the bird key still wins without the
  // learning-window sentence; the wolf traps add claims neither finding establishes.
  it("pins the reviewed standard labels and unchanged keys", () => {
    expect(V18_INTERDEPENDENT_ENGLISH.map((q) => [q.id, q.difficulty, q.answer])).toEqual([
      ["v18-interdependent-inference-0", "standard", "1"],
      ["v18-interdependent-inference-1", "standard", "0"],
      ["v18-interdependent-evidence-text-2", "standard", "3"],
      ["v18-interdependent-cross-text-3", "standard", "2"],
    ]);
    expect(V18_INTERDEPENDENT_ENGLISH.map((q) => q.choices[Number(q.answer)])).toEqual([
      "more likely reflects a change in which students took the course than a failure of the tutoring to help the students in it.",
      "was probably painted within about three decades after Verbeek’s death, possibly by one of the students she trained.",
      "Males that hatched on the northern island and crossed to the southern island before their first spring sang without a trill.",
      "She would say that it more likely reflects wolves killing more of the elk in narrow valleys than elk avoiding those valleys.",
    ]);
  });

  it("keeps the tutoring figures consistent: each group rose while the total fell", () => {
    // Before: 71 = 52f + 80(1 - f) gives f = 9/28 first-time; after: 66 = 57g + 84(1 - g) gives g = 2/3.
    const before = 9 / 28;
    const after = 2 / 3;
    expect(52 * before + 80 * (1 - before)).toBeCloseTo(71, 6);
    expect(57 * after + 84 * (1 - after)).toBeCloseTo(66, 6);
    expect(after).toBeGreaterThan(0.5); // "made up most of the course's enrollment"
    expect(before).toBeLessThan(0.5); // "for the first time"
  });

  it("matches the requested mix, lengths and choice balance", () => {
    expect(V18_INTERDEPENDENT_ENGLISH.map((q) => reviewedReadingType(q)).sort()).toEqual([
      "cross-text",
      "evidence-text",
      "inference",
      "inference",
    ]);
    for (const q of V18_INTERDEPENDENT_ENGLISH) {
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
    for (const q of V18_INTERDEPENDENT_ENGLISH) expect(q.prompt, q.id).not.toMatch(/\bboth\b|\band\b.*\bover\b/i);
  });
});
