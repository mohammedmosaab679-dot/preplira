import { describe, expect, it } from "vitest";
import { examQuestionStudy, normalizedScenario, similarExamPassages } from "./exam-variety-helpers";
import {
  englishQuestionOrder,
  isCorrect,
  REVISED_NUMBERED_CONTENT,
  type ExamQuestion,
} from "@/lib/exam-bank";
import { createDatedPracticeExam } from "@/lib/dated-practice-exam";
import { TIMED_DATED_FORMS } from "@/lib/dated-practice-content";
import {
  advanceExam,
  createAdaptiveExam,
  createAdaptiveSectionExam,
  ADAPTIVE_SECTION_TESTS,
  createExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  freeFormLimit,
  FREE_FULL_TESTS,
  NEW_QUESTION_EXAMS,
  SOURCED_FULL_TESTS,
  previousSourcedExamFromSeed,
  type ExamState,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";

const signature = (q: ExamQuestion) =>
  (q.passage + "\0" + q.prompt).normalize("NFC").trim().replace(/\s+/g, " ");
const sourced = (q: ExamQuestion) => q.id.startsWith("sourced-practice-");

function finish(exam: ExamState, perfect = false) {
  while (exam.stage < 5) {
    if (perfect) for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = q.answer;
    exam = advanceExam(exam, 0);
  }
  return exam;
}

function checkGrading(exam: ExamState) {
  const questions = examQuestions(exam);
  expect(
    gradeCreditExam({
      mode: exam.mode!,
      seed: exam.seed,
      adaptive: Boolean(exam.adaptive),
      answers: Object.fromEntries(questions.map((q) => [q.id, q.answer])),
      questionIds: questions.map((q) => q.id),
    }).correct,
  ).toBe(questions.length);
}

describe("Source-based practice exams", () => {
  it("rotates every source into numbered Module 2 practice and verifies its answer keys", () => {
    const mathAnswers = [0.08, 0.77, 15.5, 23, 10.5, 12];
    const urls = new Set<string>();
    for (let form = 41; form <= 52; form++) {
      const exam = finish(createFreeExam("full", form, 0));
      checkGrading(exam);
      const reading = exam.modules[1]!.filter(sourced);
      const math = exam.modules[4]!.filter(sourced);
      expect(reading, String(form)).toHaveLength(1);
      expect(math, String(form)).toHaveLength(1);
      expect(reading[0]!.passage.trim().split(/\s+/).length).toBeGreaterThanOrEqual(130);
      expect(
        isCorrect(
          math[0]!,
          math[0]!.input === "number" ? String(mathAnswers[(form - 41) % 6]) : math[0]!.answer,
        ),
      ).toBe(true);
      const answer =
        math[0]!.input === "choice" ? math[0]!.choices[Number(math[0]!.answer)] : math[0]!.answer;
      expect(Number(answer)).toBe(mathAnswers[(form - 41) % 6]);
      for (const q of [...reading, ...math]) {
        for (const reference of q.sourceReferences ?? []) urls.add(new URL(reference.url).hostname);
        if (q.input === "choice") expect(new Set(q.choices).size).toBe(4);
      }
    }
    for (const domain of [
      "standardebooks.org",
      "www.gutenberg.org",
      "www.usgs.gov",
      "www.ncei.noaa.gov",
      "catalog.data.gov",
      "nssdc.gsfc.nasa.gov",
      "www.census.gov",
      "www.bls.gov",
      "nces.ed.gov",
    ])
      expect(urls.has(domain)).toBe(true);
    checkGrading(finish(createExam("full", 0, false, 41 * 104729, REVISED_NUMBERED_CONTENT, true)));
  });

  it(
    "gives every new full-length exam at most two shared questions with any other catalog form",
    { timeout: 150000 },
    () => {
      const limit = FREE_FULL_TESTS - SOURCED_FULL_TESTS;
      const newExams = Array.from({ length: SOURCED_FULL_TESTS }, (_, i) =>
        finish(createFreeExam("full", limit + i + 1, 0)),
      );
      expect(SOURCED_FULL_TESTS).toBeGreaterThan(3);
      checkGrading(previousSourcedExamFromSeed("full", newExams[3]!.seed)!);
      const ordinaryQuestions = new Set<string>();
      const texts = newExams.map((exam) => new Set(examQuestions(exam).map(signature)));
      function compare(exam: ExamState, maximum = 2) {
        const seen = new Set(examQuestions(exam).map(signature));
        for (const [offset, keys] of texts.entries()) {
          let matches = 0;
          for (const key of keys) if (seen.has(key)) matches++;
          if (matches > maximum)
            throw Error(
              "Form " +
                exam.seed +
                " shares " +
                matches +
                " questions with new form " +
                (limit + offset + 1),
            );
        }
      }
      for (const [i, exam] of newExams.entries()) {
        const questions = examQuestions(exam);
        expect(questions).toHaveLength(98);
        expect(new Set(questions.map((q) => q.id)).size).toBe(98);
        const passages = questions.filter((q) => q.section === "rw");
        const studyTopics = passages.map(examQuestionStudy).filter(Boolean);
        expect(new Set(studyTopics).size).toBe(studyTopics.length);
        const contexts = questions.map((q) =>
          normalizedScenario(q.section === "rw" ? q.passage : q.prompt),
        );
        expect(new Set(contexts).size).toBe(98);
        for (const [slot, question] of passages.entries()) {
          const next = passages[slot + 1];
          if (next)
            expect(
              similarExamPassages(question, next),
              exam.catalogForm + " question " + (slot + 1),
            ).toBe(false);
        }
        for (const q of questions) {
          if (!sourced(q)) {
            expect(ordinaryQuestions.has(signature(q))).toBe(false);
            ordinaryQuestions.add(signature(q));
          }
          expect(q.prompt).toBeTruthy();
          expect(q.explanation).toBeTruthy();
          expect([q.passage, q.prompt, ...q.choices].join(" ")).not.toMatch(
            /\b(?:undefined|NaN|Infinity)\b/,
          );
          expect(isCorrect(q, q.answer)).toBe(true);
          if (q.input === "choice") expect(new Set(q.choices).size).toBe(4);
        }
        expect(texts[i]!.size).toBe(98);
        expect(examQuestions(exam).filter(sourced)).toHaveLength(2);
        const order = exam.modules[1]!.map(englishQuestionOrder);
        expect(order).toEqual([...order].sort((a, b) => a - b));
        for (const previous of texts.slice(0, i)) {
          expect([...texts[i]!].filter((key) => previous.has(key)).length).toBeLessThanOrEqual(2);
        }
        checkGrading(exam);
      }
      for (let form = 1; form <= NEW_QUESTION_EXAMS; form++)
        compare(finish(createFreshExam(form, 0)), 0);
      for (const mode of ["full", "rw", "math"] as const) {
        for (let form = 1; form <= (mode === "full" ? limit : freeFormLimit(mode)); form++)
          compare(finish(createFreeExam(mode, form, 0)));
        for (let form = 1; form <= 200; form++) {
          const standard = finish(createAdaptiveExam(mode, form, 0));
          const hard = finish(createAdaptiveExam(mode, form, 0), true);
          compare(standard);
          compare(hard);
          if (mode === "full") {
            compare({ ...standard, modules: { ...standard.modules, 1: hard.modules[1]! } });
            compare({ ...hard, modules: { ...hard.modules, 1: standard.modules[1]! } });
          }
        }
      }
      for (const { id } of TIMED_DATED_FORMS) compare(createDatedPracticeExam(id, 0));
      for (const mode of ["rw", "math"] as const) {
        for (let paper = 1; paper <= ADAPTIVE_SECTION_TESTS; paper++) {
          compare(finish(createAdaptiveSectionExam(mode, paper, 0)));
          compare(finish(createAdaptiveSectionExam(mode, paper, 0), true));
        }
      }
    },
  );
});
