import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_COPIES_ENGLISH } from "@/lib/v18-copies-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 copies-pattern rhetorical supply", () => {
  it("pins the proposed labels, type and prompts", () => {
    expect(V18_COPIES_ENGLISH).toHaveLength(20);
    expect(V18_COPIES_ENGLISH.every((q) => q.difficulty === "advanced")).toBe(true);
    expect(V18_COPIES_ENGLISH.every((q) => reviewedReadingType(q) === "structure")).toBe(true);
    expect(V18_COPIES_ENGLISH.every((q) => q.prompt.startsWith("Which choice best describes the relationship"))).toBe(true);
    // Every key names the decision's main purpose and its accommodation; spot-check its opening words.
    expect(V18_COPIES_ENGLISH.map((q) => q.choices[Number(q.answer)]!.split(" ").slice(0, 3).join(" "))).toEqual([
      "The agency adjusts",
      "The folklorist presents",
      "The garden makes",
      "The archive restores",
      "The society keeps",
      "The editors restore",
      "The league records",
      "The city restores",
      "The researchers keep",
      "The editor prints",
      "The historian keeps",
      "The linguists record",
      "The library keeps",
      "The conservators recover",
      "The staff present",
      "The astronomers rely",
      "The library keeps",
      "The editor follows",
      "The archaeologists keep",
      "The seismologists keep",
    ]);
  });

  it("keeps long passages and balanced choices", () => {
    for (const q of V18_COPIES_ENGLISH) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(95);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices) expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });
});
