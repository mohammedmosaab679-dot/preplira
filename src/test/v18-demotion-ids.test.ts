import { describe, expect, it } from "vitest";
import {
  advanceExam,
  createFreeExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { mathDemandV18, V18_MATH_STANDARD } from "@/lib/v18-math-review";

describe("v18 demotions on production family IDs", { timeout: 120000 }, () => {
  it("recognizes generated questions in both modules and preserves their content", () => {
    const found = new Set<string>();
    const stages = new Set<number>();
    for (let n = 1; n <= 12; n++) {
      for (const start of [createFreeExam("full", n * 47, 0), createFreshExam(n * 16, 0)]) {
        let exam = prepareRealisticExam(start, 18);
        while (exam.stage < 5) {
          for (const q of exam.modules[exam.stage] ?? []) {
            const family = /satfam~([^~]+)~/.exec(q.id)?.[1];
            if (family && V18_MATH_STANDARD.some((id) => id === family)) {
              found.add(family);
              stages.add(exam.stage);
              expect(q.difficulty, q.id).toBe("standard");
              const original = { ...q, difficulty: "advanced" as const };
              for (const moduleTwo of [false, true])
                expect(mathDemandV18(original, moduleTwo)).toEqual(q);
              expect(original.difficulty).toBe("advanced");
              // Similar names must not accidentally inherit another family's demotion.
              const other = { ...original, id: q.id.replace(`~${family}~`, `~${family}-other~`) };
              expect(mathDemandV18(other).difficulty).toBe("advanced");
            }
            exam.answers[q.id] = q.answer;
          }
          exam = advanceExam(exam, 0);
        }
      }
    }
    expect([...found].sort()).toEqual(
      [
        "multi-complementary-trig",
        "v6-chord-radius",
        "v10-least-integer-fractions",
        "v11-intercept-ratio",
      ].sort(),
    );
    expect([...stages].sort()).toEqual([3, 4]);
  });
});
