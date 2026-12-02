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
import { familyShape } from "@/lib/math-shapes";
import { V16_MATH } from "@/lib/v16-math";
import { answerStandsOut } from "@/lib/v14-wording";

function sit(start: ExamState, strong = true, version: 15 | 16 = 16) {
  let exam = prepareRealisticExam(start, version);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return exam;
}
const math = (exam: ExamState) => [...exam.modules[3]!, ...exam.modules[4]!];

describe("v16 Math families", () => {
  it.each(V16_MATH.map((f) => [f.id, f] as const))("%s passes its own check", (_, f) => {
    let made = 0;
    for (let seed = 1; seed <= 200; seed++) {
      const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
      const q = shape.make(seed * 31, f.difficulty, false);
      if (!q) continue;
      made++;
      expect(new Set(q.choices).size, q.prompt).toBe(4);
      expect(q.prompt + q.choices.join(" ") + q.explanation).not.toMatch(
        /NaN|undefined|Infinity|\d\.\d{4}/,
      );
    }
    // Failed checks are thrown out, but a family must still produce most of the time.
    expect(made).toBeGreaterThan(120);
  });
});

describe("v16 sittings", { timeout: 900000 }, () => {
  const starts = Array.from({ length: 12 }, (_, i) => i + 1).flatMap((n) => [
    createFreeExam("full", n, 0),
    createAdaptiveExam("full", n * 5, 0),
    createFreshExam(n * 7, 0),
  ]);
  it("use the new structures and keep English exactly as in v15", () => {
    let fresh = 0;
    for (const start of starts.slice(0, 18)) {
      const next = sit(start);
      fresh += math(next).filter((q) => q.id.includes("v16-")).length;
      const before = sit(start, true, 15);
      for (const stage of [0, 1])
        expect(next.modules[stage]!.map((q) => [q.passage, q.prompt, q.choices, q.answer])).toEqual(
          before.modules[stage]!.map((q) => [q.passage, q.prompt, q.choices, q.answer]),
        );
    }
    expect(fresh).toBeGreaterThan(18);
  });
  it("rarely leaves the answer as the only fraction or only whole number", () => {
    const all = starts.flatMap((s) => math(sit(s)));
    expect(all.filter(answerStandsOut).length / all.length).toBeLessThan(0.01);
  });
  it("grades exactly", () => {
    for (const strong of [true, false]) {
      const exam = sit(createFreshExam(41, 0), strong);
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
