import { describe, expect, it } from "vitest";
import {
  cleanNumericAnswer,
  englishQuestionOrder,
  isCorrect,
  LEGACY_FRESH_EXAM_CONTENT,
  type ExamQuestion,
} from "@/lib/exam-bank";
import { LONG_EXAM_PASSAGE_WORDS } from "@/lib/exam-module-rotation";
import { gradeCreditExam } from "@/lib/exam-credits";
import { OLDER_EXAM_REFERENCE_MATH } from "@/lib/original-hard-math";
import {
  advanceExam,
  createAdaptiveExam,
  createExam,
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
      const reading = exam.modules[1]!.filter((q) => englishQuestionOrder(q) === 1);
      expect(reading.length).toBeGreaterThanOrEqual(10);
      expect(
        reading.filter((q) => words(q.passage) >= LONG_EXAM_PASSAGE_WORDS).length,
      ).toBeGreaterThanOrEqual(reading.length - 2);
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

  it("accepts exact fractional answers for pumps and mixtures without rounding", () => {
    let nonTerminating = 0;
    for (const exam of exams) {
      for (const q of exam.modules[4]!) {
        if (q.input !== "number" || (!q.id.includes("-pipes-") && !q.id.includes("-alloy-mix-")))
          continue;
        const n = [...q.prompt.matchAll(/\d+/g)].map((match) => Number(match[0]));
        const pipes = q.id.includes("-pipes-");
        const top = pipes ? n[1]! * n[2]! * n[3]! : n[2]! * (n[3]! - n[0]!);
        const bottom = pipes ? n[2]! * n[3]! + n[1]! * n[3]! - n[1]! * n[2]! : n[1]! - n[0]!;
        expect(
          isCorrect(q, `${top}/${bottom}`),
          `${q.id}: stored ${q.answer}, exact ${top}/${bottom}; ${q.prompt}`,
        ).toBe(true);
        if (Math.abs(top / bottom - Number((top / bottom).toFixed(2))) > 0.000001) nonTerminating++;
      }
    }
    expect(nonTerminating).toBeGreaterThan(0);
  });

  it("varies the Math Module 2 family mix and keeps older source-inspired questions out", () => {
    const lineups = new Set<string>();
    const families = new Set<string>();
    let figures = 0;
    for (const exam of exams) {
      const math = exam.modules[4]!;
      const ids = math.map((q) => q.id.split("-f")[0]!);
      for (const id of ids) families.add(id);
      lineups.add([...ids].sort().join("|"));
      figures += math.filter((q) => q.figure).length;
      expect(
        math.filter((q) => q.skill === "Geometry and Trigonometry").length,
      ).toBeGreaterThanOrEqual(3);
      expect(
        math.filter((q) => q.skill === "Geometry and Trigonometry").length,
      ).toBeLessThanOrEqual(4);
      expect(math.some((q) => q.id.includes("original-hard-math"))).toBe(false);
    }
    expect(families.size).toBeGreaterThan(23);
    expect(lineups.size).toBeGreaterThan(12);
    expect(figures).toBeGreaterThan(200);

    const older = finish(createFreeExam("full", 1, 1));
    expect(
      older.modules[4]!.some((q) =>
        OLDER_EXAM_REFERENCE_MATH.some((source) => q.id.endsWith("-packet-" + source.id)),
      ),
    ).toBe(true);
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

  it("rotates original craft questions only in the older forms", () => {
    const skills = new Set<string>();
    for (const form of [1, 2, 3, 4, 5, 6, 301, 302, 400, 500]) {
      const exam = finish(createFreeExam("full", form, 1));
      const craft = examQuestions(exam).filter((q) => q.id.includes("-older-craft-"));
      expect(craft).toHaveLength(2);
      for (const q of craft) skills.add(q.skill);
    }
    expect(skills).toEqual(
      new Set(["Words in Context", "Text Structure and Purpose", "Cross-Text Connections"]),
    );
    expect(
      exams.some((exam) => examQuestions(exam).some((q) => q.id.includes("older-craft"))),
    ).toBe(false);
  });

  it("keeps the legacy form verifiable and accepts the formerly rounded key", () => {
    const exam = finish(createExam("full", 1, false, 5016 * 104729, LEGACY_FRESH_EXAM_CONTENT));
    const questions = examQuestions(exam);
    const q = exam.modules[4]![10]!;
    expect(q.id).toBe("fresh-math-m2-pipes-f5016-10");
    expect(isCorrect(q, "20/3")).toBe(true);
    expect(isCorrect(q, "6.67")).toBe(true);
    expect(
      gradeCreditExam({
        mode: "full",
        seed: exam.seed,
        adaptive: false,
        answers: { [q.id]: "6.67" },
        questionIds: questions.map((item) => item.id),
      }).correct,
    ).toBe(1);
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
