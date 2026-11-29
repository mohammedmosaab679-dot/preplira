import { expect, it } from "vitest";
import {
  advanceExam,
  createFreeExam,
  createFreshExam,
  createAdaptiveSectionExam,
  examQuestions,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";
import { practicePromptKey } from "@/lib/practice-variety";

it(
  "keeps revised forms deterministic, distinct and verifiable for credit awards",
  { timeout: 120000 },
  () => {
    for (const initial of [
      createFreeExam("full", 1, 0),
      createFreeExam("full", 500, 0),
      createFreeExam("full", 637, 0),
      createFreshExam(1, 0),
      createAdaptiveSectionExam("math", 7, 0),
    ]) {
      let exam = prepareRealisticExam(initial);
      expect(prepareRealisticExam(initial)).toEqual(exam);
      while (exam.stage < 5) {
        for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = q.answer;
        exam = advanceExam(exam, 0);
      }
      const questions = examQuestions(exam);
      expect(new Set(questions.map(practicePromptKey)).size).toBe(questions.length);
      expect(questions.every((q) => q.input === "number" || new Set(q.choices).size === 4)).toBe(
        true,
      );
      const grade = gradeCreditExam({
        mode: exam.mode!,
        seed: exam.seed,
        adaptive: exam.adaptive !== false,
        answers: exam.answers,
        questionIds: questions.map((q) => q.id),
      });
      expect(grade.correct).toBe(questions.length);
      const math = questions.filter((q) => q.section === "math");
      expect(math.filter((q) => /data|problem.solving/i.test(q.skill)).length).toBeLessThanOrEqual(
        8,
      );
    }
  },
);

it(
  "still verifies credits for sittings started under the first realism pass",
  { timeout: 120000 },
  () => {
    let exam = prepareRealisticExam(createFreeExam("full", 12, 0), 1);
    while (exam.stage < 5) {
      for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = q.answer;
      exam = advanceExam(exam, 0);
    }
    const questions = examQuestions(exam);
    expect(questions.every((q) => q.id.startsWith("realism-v1-"))).toBe(true);
    const grade = gradeCreditExam({
      mode: exam.mode!,
      seed: exam.seed,
      adaptive: exam.adaptive !== false,
      answers: exam.answers,
      questionIds: questions.map((q) => q.id),
    });
    expect(grade.correct).toBe(questions.length);
  },
);

it("retains old saved sessions and routes lower performance to easier second modules", () => {
  const initial = createAdaptiveSectionExam("math", 7, 0);
  const low = advanceExam(prepareRealisticExam(initial), 0);
  const highInitial = prepareRealisticExam(initial);
  highInitial.answers = Object.fromEntries(highInitial.modules[3]!.map((q) => [q.id, q.answer]));
  const high = advanceExam(highInitial, 0);
  expect(high.modules[4]!.filter((q) => q.difficulty === "advanced").length).toBeGreaterThan(
    low.modules[4]!.filter((q) => q.difficulty === "advanced").length,
  );
  expect(initial.realistic).toBeUndefined();
  expect(initial.modules[3]!.every((q) => !q.id.startsWith("realism-v1-"))).toBe(true);
});

it("still verifies credits for sittings started under realism v2", { timeout: 120000 }, () => {
  let exam = prepareRealisticExam(createFreeExam("full", 33, 0), 2);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = q.answer;
    exam = advanceExam(exam, 0);
  }
  const questions = examQuestions(exam);
  expect(questions.every((q) => q.id.startsWith("realism-v2-"))).toBe(true);
  const grade = gradeCreditExam({
    mode: exam.mode!,
    seed: exam.seed,
    adaptive: exam.adaptive !== false,
    answers: exam.answers,
    questionIds: questions.map((q) => q.id),
  });
  expect(grade.correct).toBe(questions.length);
});
