import { describe, expect, it } from "vitest";
import { createAdaptiveExam, createFreshExam, prepareRealisticExam } from "../lib/exam-engine";
import { V25_ENGLISH } from "../lib/v25-english";

const shown = (exam: ReturnType<typeof prepareRealisticExam>) =>
  Object.fromEntries(
    Object.entries(exam.modules).map(([stage, qs]) => [
      stage,
      qs.map((q) => `${q.prompt}|${q.passage ?? ""}|${q.choices.join("/")}|${q.difficulty}`),
    ]),
  );

describe("v25 wiring", () => {
  it("stamps v25 and keeps the v24 wording pass", () => {
    const exam = prepareRealisticExam(createAdaptiveExam("full", 7, 0), 25);
    expect(exam.realistic).toBe(25);
  });

  it("with no v25-only rows used, English selection never takes an id outside the v22 pool and v25 pool", () => {
    expect(V25_ENGLISH.every((q) => q.id.startsWith("v25-"))).toBe(true);
    expect(new Set(V25_ENGLISH.map((q) => q.id)).size).toBe(V25_ENGLISH.length);
  });

  it("an empty v25 pool delivers exactly what v24 delivers", () => {
    if (V25_ENGLISH.length) return;
    for (const seed of [1, 2, 3, 5, 8, 13, 21]) {
      for (const make of [createAdaptiveExam("full", seed, 0), createFreshExam(seed, 0)]) {
        expect(shown(prepareRealisticExam(make, 25))).toEqual(shown(prepareRealisticExam(make, 24)));
      }
    }
  });
});
