import { describe, expect, it } from "vitest";
import { testedConcept } from "@/lib/exam-realism-v8";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_REPLACEMENTS } from "@/lib/v18-replacements";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 English replacements", () => {
  it("are well formed, long enough and do not give the answer away by length", () => {
    expect(V18_REPLACEMENTS).toHaveLength(12);
    expect(new Set(V18_REPLACEMENTS.map((q) => q.id)).size).toBe(12);
    for (const q of V18_REPLACEMENTS) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      // English Module 2 averages about 67 passage words; replacements must not pull it down.
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(60);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices)
        expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });

  it("pins the round 5 difficulty verdicts", () => {
    expect(Object.fromEntries(V18_REPLACEMENTS.map((q) => [q.id, q.difficulty]))).toEqual({
      "v18-literary-structure-0": "standard",
      "v18-literary-central-1": "standard",
      "v18-literary-inference-2": "standard",
      "v18-replacement-structure-0": "standard",
      "v18-replacement-structure-1": "standard",
      "v18-replacement-inference-2": "standard",
      "v18-replacement-form-3": "standard",
      "v18-replacement-form-4": "standard",
      "v18-replacement-form-5": "standard",
      "v18-replacement-boundaries-6": "standard",
      "v18-replacement-boundaries-7": "standard",
      "v18-replacement-boundaries-8": "standard",
    });
  });

  it("cover the kinds that ran out late in a group, with distinct grammar concepts", () => {
    const types = V18_REPLACEMENTS.map((q) => reviewedReadingType(q));
    expect(types.filter((t) => t === "structure")).toHaveLength(3);
    expect(types.filter((t) => t === "form")).toHaveLength(3);
    expect(types.filter((t) => t === "boundaries")).toHaveLength(3);
    const concepts = V18_REPLACEMENTS.map((q) => testedConcept(q)).filter(Boolean);
    expect(new Set(concepts).size).toBe(6);
    expect(V18_REPLACEMENTS.filter((q) => q.id.startsWith("v18-literary-"))).toHaveLength(3);
  });
});
