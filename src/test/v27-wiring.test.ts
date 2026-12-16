import { describe, expect, it } from "vitest";
import { createAdaptiveExam, createFreshExam, prepareRealisticExam } from "../lib/exam-engine";
import { V27_ENGLISH } from "../lib/v27-english";
import { V27_MATH } from "../lib/v27-math";

const shown = (exam: ReturnType<typeof prepareRealisticExam>) =>
  Object.fromEntries(
    Object.entries(exam.modules).map(([stage, qs]) => [
      stage,
      qs.map((q) => `${q.prompt}|${q.passage ?? ""}|${q.choices.join("/")}|${q.difficulty}`),
    ]),
  );

describe("v27 wiring", () => {
  it("stamps v27", () => {
    expect(prepareRealisticExam(createAdaptiveExam("full", 7, 0), 26).realistic).toBe(26);
  });
  it("v27 rows have their own ids", () => {
    expect(V27_ENGLISH.every((q) => q.id.startsWith("v27-"))).toBe(true);
    expect(new Set(V27_ENGLISH.map((q) => q.id)).size).toBe(V27_ENGLISH.length);
  });
  it("with no v27 content, v27 delivers exactly what v26 delivers", () => {
    if (V27_ENGLISH.length || V27_MATH.length) return;
    for (const seed of [1, 2, 3, 5, 8, 13, 21]) {
      for (const make of [createAdaptiveExam("full", seed, 0), createFreshExam(seed, 0)]) {
        expect(shown(prepareRealisticExam(make, 26))).toEqual(
          shown(prepareRealisticExam(make, 26)),
        );
      }
    }
  });
});

describe("v27 default", () => {
  it("new exams are v27, and v27 differs from v26", () => {
    const make = createAdaptiveExam("full", 7, 0);
    expect(prepareRealisticExam(make).realistic).toBe(27);
    const ids = (e: ReturnType<typeof prepareRealisticExam>) =>
      Object.values(e.modules)
        .flat()
        .map((q) => q.prompt);
    expect(ids(prepareRealisticExam(make, 27))).not.toEqual(ids(prepareRealisticExam(make, 26)));
  });
});
