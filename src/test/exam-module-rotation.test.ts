import { describe, expect, it } from "vitest";
import { englishQuestionOrder, isCorrect } from "@/lib/exam-bank";
import { LONG_EXAM_PASSAGE_WORDS } from "@/lib/exam-module-rotation";
import { createDatedPracticeExam } from "@/lib/dated-practice-exam";
import { TIMED_DATED_FORMS } from "@/lib/dated-practice-content";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  type ExamState,
} from "@/lib/exam-engine";

function finish(exam: ExamState, perfect = false) {
  while (exam.stage < 5) {
    if (perfect)
      exam.answers = {
        ...exam.answers,
        ...Object.fromEntries((exam.modules[exam.stage] ?? []).map((q) => [q.id, q.answer])),
      };
    exam = advanceExam(exam, 1);
  }
  return exam;
}

describe("Module rotation", { timeout: 120000 }, () => {
  it("rotates the last comprehension question and the share of long passages across all exam families", () => {
    const exams = Array.from({ length: 54 }, (_, i) => [
      finish(createFreeExam("full", i + 1)),
      finish(createFreeExam("rw", i + 1)),
      finish(createFreeExam("full", i + 301)),
      finish(createFreeExam("full", i + 501)),
      finish(createFreshExam(i + 1)),
      finish(createAdaptiveExam("full", i + 101)),
      finish(createAdaptiveExam("full", i + 101), true),
    ]);
    const catalogs = exams[0]!.map((_, index) => exams.map((set) => set[index]!));
    for (const catalog of [
      ...catalogs,
      // First editions rotate; the December second edition is fixed (december-forecast.test.ts).
      TIMED_DATED_FORMS.map((form) => createDatedPracticeExam(form.id, Date.now(), true, true, false)),
    ]) {
      const boundaries = new Set<number>();
      const lengths = new Set<number>();
      for (const exam of catalog) {
        const questions = exam.modules[1]!;
        expect(questions, "Module 2 " + exam.seed).toHaveLength(27);
        const order = questions.map(englishQuestionOrder);
        expect(order).toEqual([...order].sort((a, b) => a - b));
        const boundary = order.indexOf(2);
        expect([14, 15, 16]).toContain(boundary);
        const reading = questions.filter((q) => englishQuestionOrder(q) === 1);
        const short = reading.filter(
          (q) => q.passage.trim().split(/\s+/).length < LONG_EXAM_PASSAGE_WORDS,
        ).length;
        expect([0, 1, 2], "unexpected length share for " + exam.seed).toContain(short);
        boundaries.add(boundary);
        lengths.add(short);
      }
      if (catalog.length >= 50) {
        expect(boundaries.size).toBe(3);
        expect(lengths.size).toBe(3);
      }
    }
  });

  it("rotates all three Advanced Math families primarily in Module 2 and still grades older sittings", () => {
    let first = 0;
    const families = new Set<string>();
    for (let paper = 1; paper <= 35; paper++) {
      const exam = finish(createFreeExam("full", paper));
      const replacements = (stage: number) =>
        exam.modules[stage]!.filter((q) => q.id.startsWith("math-family-rotation-"));
      first += replacements(3).length;
      const second = replacements(4);
      expect(second.length).toBeGreaterThan(0);
      for (const q of second) {
        const correct = Number(q.input === "choice" ? q.choices[Number(q.answer)] : q.answer);
        const family = q.id.split("-").at(-1)!;
        families.add(family);
        const numbers = q.prompt.match(/\d+(?:\.\d+)?/g)!.map(Number);
        if (family === "0") {
          expect(correct).toBe(numbers[0]! - numbers[2]! + numbers[3]! - numbers[1]!);
        } else if (family === "1") {
          const [a, b, c] = numbers;
          expect(correct).toBe(b! ** 2 + 4 * a! * c!);
        } else {
          const [a, c, floor] = numbers;
          expect(a! * correct ** 2 + c!).toBeCloseTo(floor!);
        }
        expect(isCorrect(q, q.answer)).toBe(true);
      }
    }
    expect(families.size).toBe(3);
    expect(first).toBeGreaterThan(0);
    expect(first).toBeLessThan(18);
    for (const exam of [
      finish(createFreeExam("full", 30, 0, false)),
      finish(createFreeExam("full", 501, 0, false)),
      finish(createFreeExam("full", 501)),
      finish(createAdaptiveExam("full", 105), true),
    ]) {
      const questions = examQuestions(exam);
      expect(
        gradeCreditExam({
          mode: "full",
          seed: exam.seed,
          adaptive: Boolean(exam.adaptive),
          answers: Object.fromEntries(questions.map((q) => [q.id, q.answer])),
          questionIds: questions.map((q) => q.id),
        }).correct,
      ).toBe(98);
    }
  });
});
