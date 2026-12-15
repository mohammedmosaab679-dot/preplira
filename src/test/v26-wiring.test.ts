import { describe, expect, it } from "vitest";
import { createAdaptiveExam, createFreshExam, prepareRealisticExam } from "../lib/exam-engine";
import { V26_ENGLISH } from "../lib/v26-english";
import { V26_MATH } from "../lib/v26-math";

const shown = (exam: ReturnType<typeof prepareRealisticExam>) =>
  Object.fromEntries(
    Object.entries(exam.modules).map(([stage, qs]) => [
      stage,
      qs.map((q) => `${q.prompt}|${q.passage ?? ""}|${q.choices.join("/")}|${q.difficulty}`),
    ]),
  );

describe("v26 wiring", () => {
  it("stamps v26", () => {
    expect(prepareRealisticExam(createAdaptiveExam("full", 7, 0), 26).realistic).toBe(26);
  });
  it("v26 rows have their own ids", () => {
    expect(V26_ENGLISH.every((q) => q.id.startsWith("v26-"))).toBe(true);
    expect(new Set(V26_ENGLISH.map((q) => q.id)).size).toBe(V26_ENGLISH.length);
  });
  it("with no v26 content, v26 delivers exactly what v25 delivers", () => {
    if (V26_ENGLISH.length || V26_MATH.length) return;
    for (const seed of [1, 2, 3, 5, 8, 13, 21]) {
      for (const make of [createAdaptiveExam("full", seed, 0), createFreshExam(seed, 0)]) {
        expect(shown(prepareRealisticExam(make, 26))).toEqual(shown(prepareRealisticExam(make, 25)));
      }
    }
  });
});
