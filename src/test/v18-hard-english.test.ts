import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_HARD_ENGLISH } from "@/lib/v18-hard-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 6 English demand review", () => {
  it("pins the reviewed difficulty of every question", () => {
    expect(Object.fromEntries(V18_HARD_ENGLISH.map((q) => [q.id, q.difficulty]))).toEqual({
      "v18-hard-literary-inference-0": "standard",
      "v18-hard-inference-0": "standard",
      "v18-hard-cross-text-1": "standard",
      "v18-hard-evidence-text-2": "standard",
      "v18-hard-central-3": "standard",
      "v18-hard-inference-4": "standard",
      "v18-hard-structure-5": "standard",
    });
  });

  it("are well formed, long and do not give the answer away by length", () => {
    expect(V18_HARD_ENGLISH).toHaveLength(7);
    expect(new Set(V18_HARD_ENGLISH.map((q) => q.id)).size).toBe(7);
    for (const q of V18_HARD_ENGLISH) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      // Preserve the handoff's length requirement independently of difficulty labels.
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
