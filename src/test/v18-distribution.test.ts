import { describe, expect, it } from "vitest";
import {
  advanceExam,
  createFreeExam,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";
import { mathShapeKey } from "@/lib/math-shapes";

/**
 * v18 distribution (Claude's area): hard Module 2 reaches first for the items the difficulty
 * review accepted as models. Math families may return, with new numbers, once three tests have
 * passed; English model items only after twelve, so they never repeat within twelve tests.
 */
const MODEL_MATH = [
  "v18-constrained-product-maximum",
  "v18-other-intersection-height",
  "v18-reversed-conditional",
  "v18-allowance-plan-crossing",
  "v18-double-root-parameter-range",
  "v18-missing-group-conditional",
  "v18-similar-area-segment",
  "v18-draining-tank-fraction",
  "v18-parabola-intercepts-vertex",
  "v18-five-integers-greatest",
];

function sit(start: ExamState) {
  let exam = prepareRealisticExam(start, 18);
  const modules: Record<number, ExamQuestion[]> = {};
  while (exam.stage < 5) {
    modules[exam.stage] = exam.modules[exam.stage] ?? [];
    for (const q of modules[exam.stage]!) exam.answers[q.id] = q.answer;
    exam = advanceExam(exam, 0);
  }
  return modules;
}

describe("v18 distribution of accepted model items", { timeout: 300000 }, () => {
  const sittings = Array.from({ length: 8 }, (_, i) =>
    sit(createFreeExam("full", (i + 1) * 47, 0)),
  );

  it("puts at least two accepted Math model families in most hard Math Module 2s", () => {
    const counts = sittings.map(
      (m) => m[4]!.filter((q) => MODEL_MATH.includes(mathShapeKey(q))).length,
    );
    expect(counts.filter((n) => n >= 2).length).toBeGreaterThanOrEqual(6);
    expect(Math.max(...counts)).toBeLessThanOrEqual(3);
  });

  it("never repeats a structure inside one test", () => {
    for (const m of sittings) {
      const keys = [...m[3]!, ...m[4]!].map(mathShapeKey);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });
});
