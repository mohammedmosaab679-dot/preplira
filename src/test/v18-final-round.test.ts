import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_FINAL_ENGLISH } from "@/lib/v18-final-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 final round: rhetorical items on the copies model", () => {
  it("pins the reviewed labels, type and keys", () => {
    expect(V18_FINAL_ENGLISH).toHaveLength(6);
    expect(V18_FINAL_ENGLISH.map((q) => q.difficulty)).toEqual([
      "advanced", "standard", "advanced", "advanced", "standard", "standard",
    ]);
    expect(V18_FINAL_ENGLISH.every((q) => reviewedReadingType(q) === "structure")).toBe(true);
    expect(V18_FINAL_ENGLISH.every((q) => q.prompt.startsWith("Which choice best describes the relationship"))).toBe(true);
    expect(V18_FINAL_ENGLISH.map((q) => q.choices[Number(q.answer)]!.slice(0, 26))).toEqual([
      "The organizer keeps the do",
      "The translator keeps regio",
      "The team drops only faulty",
      "The editor favors the comp",
      "The final plan keeps most ",
      "The archivist keeps the di",
    ]);
  });

  it("keeps long passages and balanced choices", () => {
    for (const q of V18_FINAL_ENGLISH) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(95);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices) expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });
});
