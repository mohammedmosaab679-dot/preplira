import { describe, expect, it } from "vitest";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import { reviewedReadingType } from "@/lib/exam-selection";
import { familyShape } from "@/lib/math-shapes";
import { V18_MATH } from "@/lib/v18-math";
import { V18_READING } from "@/lib/v18-reading";

function sit(start: ExamState, strong = true) {
  let exam = prepareRealisticExam(start, 18);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return exam;
}
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 Math families", () => {
  it.each(V18_MATH.map((f) => [f.id, f] as const))(
    "%s has a figure and passes its check",
    (_, f) => {
      let made = 0;
      for (let seed = 1; seed <= 200; seed++) {
        const q = familyShape(f.id, f.domain, f.difficulty, f.make).make(
          seed * 31,
          f.difficulty,
          false,
        );
        if (!q) continue;
        made++;
        expect(q.figure, q.prompt).toBeTruthy();
        expect(new Set(q.choices).size, q.prompt).toBe(4);
        expect(q.prompt + q.choices.join(" ") + q.explanation).not.toMatch(
          /NaN|undefined|Infinity/,
        );
      }
      expect(made).toBeGreaterThan(80);
    },
  );
});

describe("v18 English", () => {
  it("is well formed and does not give the answer away by length", () => {
    expect(new Set(V18_READING.map((q) => q.id)).size).toBe(V18_READING.length);
    for (const q of V18_READING) {
      expect(q.id).toContain(reviewedReadingType(q));
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(60);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices).size, q.id).toBe(4);
      const sizes = q.choices.map((c) => c.length);
      const correct = sizes[Number(q.answer)]!;
      const others = sizes.filter((_, i) => i !== Number(q.answer));
      expect(correct, q.id).toBeLessThanOrEqual(1.08 * Math.max(...others));
    }
  });
});

describe("v18 sittings", { timeout: 900000 }, () => {
  it("use the new questions and grade exactly", () => {
    let math = 0,
      english = 0;
    for (let n = 1; n <= 12; n++)
      for (const start of [createFreeExam("full", n, 0), createAdaptiveExam("full", n * 3, 0)]) {
        const qs = examQuestions(sit(start));
        math += qs.filter((q) => q.id.includes("v18-")).filter((q) => q.section === "math").length;
        // Any v18 English: later rounds and the model preference share these places with round 1.
        english += qs.filter((q) => q.id.includes("v18-")).filter((q) => q.section === "rw").length;
      }
    expect(math).toBeGreaterThan(6);
    expect(english).toBeGreaterThan(6);
    for (const strong of [true, false]) {
      const exam = sit(createFreshExam(45, 0), strong);
      const questions = examQuestions(exam);
      const grade = gradeCreditExam({
        mode: exam.mode!,
        seed: exam.seed,
        adaptive: exam.adaptive !== false,
        answers: exam.answers,
        questionIds: questions.map((q) => q.id),
      });
      expect(grade.correct).toBe(strong ? questions.length : 0);
    }
  });
});
