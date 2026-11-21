import { describe, expect, it } from "vitest";
import { cleanNumericAnswer, isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  NEW_QUESTION_EXAMS,
  type ExamState,
} from "@/lib/exam-engine";

const finish = (start: ExamState) => {
  let exam = start;
  while (exam.stage < 5) exam = advanceExam(exam, 1);
  return exam;
};
const key = (q: ExamQuestion) => `${q.passage}|${q.prompt}`;
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
const exams = Array.from({ length: NEW_QUESTION_EXAMS }, (_, i) =>
  finish(createFreshExam(i + 1, 1)),
);

describe("New Questions exams", { timeout: 120000 }, () => {
  it("builds 200 complete exams with valid, unique questions", () => {
    expect(exams).toHaveLength(200);
    for (const exam of exams) {
      const questions = examQuestions(exam);
      expect(questions).toHaveLength(98);
      expect(new Set(questions.map((q) => q.id)).size).toBe(98);
      expect(new Set(questions.map(key)).size).toBe(98);
      for (const q of questions) {
        expect(`${q.passage} ${q.prompt} ${q.choices.join(" ")}`).not.toMatch(
          /undefined|NaN|Infinity/,
        );
        expect(isCorrect(q, q.answer)).toBe(true);
        if (q.input === "choice") expect(new Set(q.choices).size).toBe(4);
        else expect(cleanNumericAnswer(q.answer)).not.toBe("");
      }
    }
  });

  it("uses very long passages in English Module 2 and multi-step Math in Math Module 2", () => {
    for (const exam of exams) {
      const longReading = exam.modules[1]!.filter((q) => q.id.startsWith("fresh-rw-long-"));
      expect(longReading.length).toBeGreaterThanOrEqual(10);
      for (const q of longReading) expect(words(q.passage)).toBeGreaterThanOrEqual(130);
      const math = exam.modules[4]!;
      expect(math).toHaveLength(22);
      expect(math.every((q) => q.id.startsWith("fresh-math-") && q.difficulty === "advanced")).toBe(
        true,
      );
      expect(new Set(math.map((q) => q.id.split("-f")[0])).size).toBe(22);
      const typed = math.filter((q) => q.input === "number").length;
      expect(typed).toBeGreaterThanOrEqual(4);
      expect(typed).toBeLessThanOrEqual(7);
    }
  });

  it("shows each question in at most 2 of the 200 exams", () => {
    const counts = new Map<string, number>();
    for (const exam of exams) {
      for (const k of new Set(examQuestions(exam).map(key)))
        counts.set(k, (counts.get(k) ?? 0) + 1);
    }
    expect(Math.max(...counts.values())).toBeLessThanOrEqual(2);
  });

  it("never reuses a question from the other 800 exams", () => {
    const others = new Set<string>();
    for (let paper = 1; paper <= 500; paper++) {
      examQuestions(finish(createFreeExam("full", paper, 1))).forEach((q) => others.add(key(q)));
    }
    for (let paper = 1; paper <= 150; paper++) {
      examQuestions(finish(createFreeExam("rw", paper, 1))).forEach((q) => others.add(key(q)));
      examQuestions(finish(createFreeExam("math", paper, 1))).forEach((q) => others.add(key(q)));
    }
    for (let paper = 1; paper <= 200; paper++) {
      examQuestions(finish(createAdaptiveExam("full", paper, 1))).forEach((q) =>
        others.add(key(q)),
      );
    }
    const shared = exams.flatMap((exam) => examQuestions(exam).filter((q) => others.has(key(q))));
    expect(shared.map((q) => q.id)).toEqual([]);
  });

  it("can be verified for credits", () => {
    const exam = exams[0]!;
    const questions = examQuestions(exam);
    const graded = gradeCreditExam({
      mode: "full",
      seed: exam.seed,
      adaptive: false,
      answers: Object.fromEntries(questions.slice(0, 5).map((q) => [q.id, q.answer])),
      questionIds: questions.map((q) => q.id),
    });
    expect(graded.correct).toBeGreaterThanOrEqual(5);
  });
});
