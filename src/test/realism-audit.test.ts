import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  advanceExam,
  createAdaptiveExam,
  createAdaptiveSectionExam,
  createFreeExam,
  createFreshExam,
  prepareRealisticExam,
  scoreQuestions,
  type ExamState,
} from "@/lib/exam-engine";
import { ADAPTIVE_HARD_CUTOFFS } from "@/lib/exam-bank";
import { auditEnglish, auditMath, type ModuleSample } from "@/lib/realism-audit";
import { mathShapeKey } from "@/lib/math-shapes";

/** Plays a sitting the way a student would: strong students answer correctly, weak ones do not. */
function sit(start: ExamState, strong: boolean) {
  let exam = prepareRealisticExam(start);
  const samples: { stage: number; module: ModuleSample }[] = [];
  while (exam.stage < 5) {
    const questions = exam.modules[exam.stage] ?? [];
    const moduleNumber = exam.stage === 1 || exam.stage === 4 ? 2 : 1;
    const previous = exam.modules[exam.stage - 1] ?? [];
    const cutoff =
      exam.stage < 2 ? ADAPTIVE_HARD_CUTOFFS.rw.correct : ADAPTIVE_HARD_CUTOFFS.math.correct;
    const hard =
      moduleNumber === 2 && (exam.adaptive === false || scoreQuestions(exam, previous) >= cutoff);
    // Stage 2 is the break between sections and has no questions.
    if (questions.length)
      samples.push({ stage: exam.stage, module: { questions, moduleNumber, hard } });
    const answers = { ...exam.answers };
    for (const q of questions)
      answers[q.id] = strong
        ? q.answer
        : q.input === "number"
          ? "-999"
          : String((Number(q.answer) + 1) % 4);
    exam = advanceExam({ ...exam, answers }, 0);
  }
  return samples;
}

const sittings: [string, () => ExamState, boolean][] = [
  ["free full 7", () => createFreeExam("full", 7, 0), true],
  ["free full 333", () => createFreeExam("full", 333, 0), false],
  ["free full 640", () => createFreeExam("full", 640, 0), true],
  ["free english 90", () => createFreeExam("rw", 90, 0), true],
  ["free math 210", () => createFreeExam("math", 210, 0), false],
  ["adaptive full 12 strong", () => createAdaptiveExam("full", 12, 0), true],
  ["adaptive full 150 weak", () => createAdaptiveExam("full", 150, 0), false],
  ["adaptive english 40 strong", () => createAdaptiveSectionExam("rw", 40, 0), true],
  ["adaptive math 60 strong", () => createAdaptiveSectionExam("math", 60, 0), true],
  ["adaptive english 70 weak", () => createAdaptiveSectionExam("rw", 70, 0), false],
  ["adaptive math 80 weak", () => createAdaptiveSectionExam("math", 80, 0), false],
  ["new questions 40", () => createFreshExam(40, 0), true],
  ["new questions 155", () => createFreshExam(155, 0), true],
];

describe("Digital SAT realism audit", { timeout: 600000 }, () => {
  const rw: ModuleSample[] = [];
  const math: ModuleSample[] = [];
  for (const [, make, strong] of sittings) {
    for (const { stage, module } of sit(make(), strong)) (stage < 2 ? rw : math).push(module);
  }
  const english = auditEnglish(rw);
  const mathAudit = auditMath(math);
  if (process.env["REALISM_REPORT"]) {
    writeFileSync(
      process.env["REALISM_REPORT"],
      JSON.stringify(
        { english, math: mathAudit, rwModules: rw.length, mathModules: math.length },
        null,
        1,
      ),
    );
  }

  it("English modules score at least 92", () => {
    expect(english.score).toBeGreaterThanOrEqual(92);
  });
  it("Math modules score at least 92", () => {
    expect(mathAudit.score).toBeGreaterThanOrEqual(92);
  });
});

describe("Variety across exams and contrast between modules", { timeout: 900000 }, () => {
  const sittings = Array.from({ length: 20 }, (_, i) => {
    const modules: Record<number, ModuleSample["questions"]> = {};
    let exam = prepareRealisticExam(createFreeExam("full", (i + 1) * 13, 0));
    while (exam.stage < 5) {
      modules[exam.stage] = exam.modules[exam.stage] ?? [];
      for (const q of modules[exam.stage]!) exam.answers[q.id] = q.answer;
      exam = advanceExam(exam, 0);
    }
    return modules;
  });
  const advancedShare = (questions: ModuleSample["questions"]) =>
    (100 * questions.filter((q) => q.difficulty === "advanced").length) / questions.length;

  it("never repeats a Math question shape within an exam", () => {
    for (const modules of sittings) {
      const math = [...modules[3]!, ...modules[4]!];
      expect(new Set(math.map(mathShapeKey)).size).toBe(math.length);
    }
  });
  it("keeps every Math shape out of most exams", () => {
    const counts = new Map<string, number>();
    for (const modules of sittings)
      for (const key of new Set([...modules[3]!, ...modules[4]!].map(mathShapeKey)))
        counts.set(key, (counts.get(key) ?? 0) + 1);
    expect(Math.max(...counts.values())).toBeLessThanOrEqual(12);
  });
  it("makes the hard English Module 2 clearly harder than Module 1", () => {
    for (const modules of sittings) {
      expect(advancedShare(modules[1]!) - advancedShare(modules[0]!)).toBeGreaterThanOrEqual(30);
    }
  });
});
