import { describe, expect, it } from "vitest";
import { createDatedPracticeExam } from "@/lib/dated-practice-exam";
import {
  TIMED_DATED_FORMS,
  DATED_PRACTICE_FORMS,
  datedFormTitle,
} from "@/lib/dated-practice-content";
import {
  advanceExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  freeFormLimit,
  LEGACY_FREE_FULL_TESTS,
  LEGACY_FREE_SECTION_TESTS,
  NEW_QUESTION_EXAMS,
  SOURCED_FULL_TESTS,
  type ExamState,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";
import { countSeenQuestions, findFreshMatch, questionFingerprint } from "@/lib/fresh-test";
import { pacingReplay } from "@/lib/exam-pacing";
import { currentBenchmarkWeek, startWeeklyBenchmark } from "@/lib/weekly-benchmark";
import {
  DESMOS_PRACTICE_COUNT,
  DESMOS_TOPICS,
  desmosAnswerMatches,
  desmosPracticeNumbers,
  desmosPracticeQuestion,
} from "@/lib/desmos-practice";

function finish(exam: ExamState) {
  while (exam.stage < 5) exam = advanceExam(exam, 0);
  return exam;
}

const key = (q: { passage: string; prompt: string }) =>
  [q.passage, q.prompt].map((text) => text.trim().replace(/\s+/g, " ")).join("\0");

describe("Exam expansion", () => {
  it("adds 300 distinct forms with at most three shared questions per subject and no overlap with the reserved forms", () => {
    const original = { rw: new Map<string, number[]>(), math: new Map<string, number[]>() };
    const reserved = new Set<string>();
    const modes = ["full", "rw", "math"] as const;
    let form = 0;
    let expanded = 0;
    for (let n = 1; n <= NEW_QUESTION_EXAMS; n++) {
      for (const question of examQuestions(finish(createFreshExam(n, 0))))
        reserved.add(key(question));
    }
    for (const isNew of [false, true]) {
      for (const mode of modes) {
        const limit = mode === "full" ? LEGACY_FREE_FULL_TESTS : LEGACY_FREE_SECTION_TESTS;
        for (
          let paper = isNew ? limit + 1 : 1;
          paper <= (isNew ? freeFormLimit(mode) : limit);
          paper++
        ) {
          const questions = examQuestions(finish(createFreeExam(mode, paper, 0)));
          if (isNew) {
            expanded++;
            expect(questions).toHaveLength(mode === "full" ? 98 : mode === "rw" ? 54 : 44);
            expect(new Set(questions.map(({ id }) => id)).size).toBe(questions.length);
          }
          for (const section of ["rw", "math"] as const) {
            const questionTexts = questions
              .filter((question) => question.section === section)
              .map(key);
            const overlaps = new Map<number, number>();
            const unique = new Set(questionTexts);
            if (isNew) expect(unique.size).toBe(questionTexts.length);
            for (const text of unique) {
              const previous = original[section].get(text) ?? [];
              if (isNew) {
                expect(reserved.has(text)).toBe(false);
                for (const compared of previous) {
                  const count = (overlaps.get(compared) ?? 0) + 1;
                  expect(
                    count,
                    mode + " " + paper + " compared with " + compared,
                  ).toBeLessThanOrEqual(3);
                  overlaps.set(compared, count);
                }
              }
              previous.push(form);
              original[section].set(text, previous);
            }
          }
          form++;
        }
      }
    }
    expect(expanded).toBe(300 + SOURCED_FULL_TESTS);
  }, 120000);

  it("reconstructs an expanded form on the credit grading path", () => {
    const exam = finish(createFreeExam("full", 501, 0));
    const questions = examQuestions(exam);
    const report = gradeCreditExam({
      mode: "full",
      seed: exam.seed,
      adaptive: false,
      answers: Object.fromEntries(questions.map((q) => [q.id, q.answer])),
      questionIds: questions.map((q) => q.id),
    });
    expect(report).toMatchObject({ correct: 98, total: 98 });
  });

  it("counts saved questions and finds a zero-repeat form when one is available", async () => {
    const exam = finish(createFreshExam(1, 0));
    const seen = {
      text: new Set(examQuestions(exam).map((q) => questionFingerprint(q.passage, q.prompt))),
      ids: new Set<string>(),
    };
    expect(countSeenQuestions(exam, seen)).toEqual({ rw: 54, math: 44 });
    expect(await findFreshMatch("full", seen)).toMatchObject({ repeats: { rw: 0, math: 0 } });
  });

  it("flags marked correct guesses, slow questions and rushed mistakes", () => {
    const exam = createFreeExam("math", 151, 0);
    const [guess, slow, rushed] = exam.modules[3]!;
    exam.answers[guess!.id] = guess!.answer;
    exam.answers[rushed!.id] = "999";
    exam.unsure = [guess!.id];
    exam.confidence = { [rushed!.id]: "sure" };
    exam.times = { [slow!.id]: 200, [rushed!.id]: 5 };
    expect(pacingReplay(exam)).toMatchObject({
      guessed: 1,
      slow: 1,
      rushed: 1,
      confidentMisses: 1,
      skipCandidates: 1,
    });
  });

  it("opens the same benchmark for every student and rolls over on Monday in Cairo", () => {
    const before = Date.parse("2026-11-29T21:59:00Z");
    const after = Date.parse("2026-11-29T22:00:00Z");
    expect(currentBenchmarkWeek(before)).toBe("2026-11-23");
    expect(currentBenchmarkWeek(after)).toBe("2026-11-30");
    const first = startWeeklyBenchmark(undefined, before);
    const second = startWeeklyBenchmark(undefined, after);
    const oldLink = startWeeklyBenchmark(first.benchmarkWeek, after);
    expect(oldLink.catalogForm).toBe(first.catalogForm);
    expect(second.catalogForm).not.toBe(first.catalogForm);
    for (const exam of [first, second]) {
      expect(
        [0, 1, 3, 4].map(
          (stage) => exam.modules[stage]!.filter((q) => q.difficulty === "advanced").length,
        ),
      ).toEqual([6, 27, 3, 7]);
    }
  });
});

describe("Desmos practice", () => {
  it("has over 1,500 distinct problems per section and valid solved points", () => {
    const prompts = new Set<string>();
    expect(DESMOS_TOPICS.flatMap(desmosPracticeNumbers)).toHaveLength(DESMOS_PRACTICE_COUNT);
    for (const topic of DESMOS_TOPICS) {
      const ids = desmosPracticeNumbers(topic);
      expect(ids.length).toBeGreaterThan(1500);
      expect(ids.every((id) => desmosPracticeQuestion(id).topic === topic)).toBe(true);
    }
    expect(desmosPracticeQuestion(2006)).toMatchObject({ title: "Read a regression residual" });
    for (let id = 1; id <= DESMOS_PRACTICE_COUNT; id++) {
      const q = desmosPracticeQuestion(id);
      prompts.add(q.prompt + (q.method === "data" ? JSON.stringify(q.table ?? "") : ""));
      if (q.method === "graph") {
        for (const [x, y] of q.solutionPoints ?? [q.point]) {
          for (const curve of q.curves) expect(curve.y(x), q.prompt).toBeCloseTo(y, 8);
        }
      } else if (q.table) {
        expect(q.table.x).toHaveLength(q.table.y.length);
        expect(new Set(q.table.x).size).toBe(q.table.x.length);
      }
      expect(desmosAnswerMatches(String(q.answer), q.answer)).toBe(true);
      if (typeof q.answer === "number")
        expect(desmosAnswerMatches(2 * q.answer + "/2", q.answer)).toBe(true);
    }
    expect(prompts.size).toBe(DESMOS_PRACTICE_COUNT);
  });

  it("provides 1,550 distinct slider tasks without moving the old questions", () => {
    const ids = desmosPracticeNumbers("Slider Intersections");
    expect(ids).toHaveLength(1550);
    expect(ids[0]).toBe(15087);
    const titles = new Set();
    for (const id of ids) {
      const q = desmosPracticeQuestion(id);
      if (q.method !== "graph" || !q.slider || typeof q.answer !== "number")
        throw Error("Missing slider setup");
      titles.add(q.title);
      const [x, y] = q.point;
      expect(q.slider.start).not.toBe(q.answer);
      expect(q.answer).toBeGreaterThanOrEqual(q.slider.min);
      expect(q.answer).toBeLessThanOrEqual(q.slider.max);
      expect(q.answer / q.slider.step).toBe(Math.round(q.answer / q.slider.step));
      expect(x).toBeGreaterThan(q.slider.bounds.left);
      expect(x).toBeLessThan(q.slider.bounds.right);
      expect(y).toBeGreaterThan(q.slider.bounds.bottom);
      expect(y).toBeLessThan(q.slider.bounds.top);
      expect(q.curves.some((curve) => /k/.test(curve.entry))).toBe(true);
    }
    expect(titles.size).toBe(10);
  });
  it("distinguishes zero, one, two, and infinitely many solutions", () => {
    const answers = new Set();
    for (const id of desmosPracticeNumbers("Solution counts")) {
      const question = desmosPracticeQuestion(id);
      if (question.method !== "graph" || !question.solutionPoints)
        throw Error("Missing solution count graph");
      answers.add(question.answer);
      expect(question.solutionPoints).toHaveLength(
        question.answer === "infinitely many" ? 0 : question.answer,
      );
      if (question.answer === "infinitely many") {
        expect(desmosAnswerMatches("Infinite solutions", question.answer)).toBe(true);
        expect(desmosAnswerMatches("0", question.answer)).toBe(false);
        for (const x of [-20, 0, 30])
          expect(question.curves[0]!.y(x)).toBe(question.curves[1]!.y(x));
      }
    }
    expect(answers).toEqual(new Set([0, 1, 2, "infinitely many"]));
  });

  it("covers 1,550 tilde questions with complete regression setups and preserves existing question IDs", () => {
    const ids = desmosPracticeNumbers("Tilde Trick");
    expect(ids).toHaveLength(1550);
    expect(ids[0]).toBe(13537);
    const titles = new Map<string, number>();
    for (const id of ids) {
      const question = desmosPracticeQuestion(id);
      if (question.method !== "data") throw Error("Missing regression setup");
      expect(question.entries.some((line) => line.includes("~"))).toBe(true);
      expect(question.latex?.some((line) => line.includes("\\sim"))).toBe(true);
      titles.set(question.title, (titles.get(question.title) ?? 0) + 1);
    }
    expect([...titles.values()]).toEqual([310, 310, 310, 310, 310]);
    expect(ids.slice(0, 5).map((id) => desmosPracticeQuestion(id).answer)).toEqual([
      8, 0.02, 8, -1, 1,
    ]);
    expect(ids.slice(-5).map((id) => desmosPracticeQuestion(id).answer)).toEqual([
      80, 0.11, 374, -10, 10,
    ]);
  });

  it("matches the weighted table, median positions, and independent regression calculations", () => {
    for (const id of desmosPracticeNumbers("Tables")) {
      const question = desmosPracticeQuestion(id);
      if (question.method !== "data" || !question.table) throw Error("Missing frequency table");
      const { x, y } = question.table;
      if (question.title === "Find a conditional percentage") {
        expect(question.answer).toBeCloseTo(
          (100 * x[1]!) / x.reduce((sum, value) => sum + value, 0),
        );
        continue;
      }
      if (question.title === "Evaluate a piecewise price table") {
        expect(question.answer).toBeCloseTo((y[1]! + y[2]!) / 2);
        continue;
      }
      const values = x.flatMap((value, index) => Array<number>(y[index]!).fill(value));
      const calculated = question.title.includes("median")
        ? values[Math.floor(values.length / 2)]!
        : values.reduce((sum, value) => sum + value, 0) / values.length;
      expect(question.answer).toBeCloseTo(calculated);
    }
    for (const id of desmosPracticeNumbers("Regression")) {
      const question = desmosPracticeQuestion(id);
      if (question.method !== "data" || !question.table) throw Error("Missing regression table");
      const { x, y } = question.table;
      const meanX = x.reduce((a, b) => a + b, 0) / x.length;
      const meanY = y.reduce((a, b) => a + b, 0) / y.length;
      if (question.title.includes("linear") || question.title.includes("residual")) {
        const slope =
          x.reduce((sum, value, index) => sum + (value - meanX) * (y[index]! - meanY), 0) /
          x.reduce((sum, value) => sum + (value - meanX) ** 2, 0);
        const intercept = meanY - slope * meanX;
        expect(question.answer).toBeCloseTo(
          question.title.includes("residual")
            ? y[2]! - (2 * slope + intercept)
            : 7 * slope + intercept,
        );
      } else if (question.title.includes("growth")) {
        expect(question.answer).toBeCloseTo(100 * ((y[3]! / y[0]!) ** (1 / 3) - 1), 3);
      } else {
        expect(question.answer).toBeCloseTo(1 - (y[1]! - y[0]!) / 4);
      }
    }
  });
});

describe("Dated international practice", () => {
  it("builds six dated forms and the December forecast with four timed modules and server grading", () => {
    const newText = new Set<string>();
    expect(datedFormTitle(DATED_PRACTICE_FORMS[0])).toBe("August 2025 SAT practice test");
    for (const form of TIMED_DATED_FORMS) {
      // First editions: the December second edition is a fixed form tested in december-forecast.test.ts.
      const exam = finish(createDatedPracticeExam(form.id, 0, true, true, false));
      const questions = examQuestions(exam);
      expect([0, 1, 3, 4].map((stage) => exam.modules[stage]?.length)).toEqual([27, 27, 22, 22]);
      expect(new Set(questions.map((q) => q.id)).size).toBe(98);
      expect(new Set(questions.map(key)).size).toBe(98);
      expect(exam.modules[4]!.filter((q) => q.difficulty === "advanced").length).toBeGreaterThan(6);
      expect(exam.modules[4]!.filter((q) => q.input === "number").length).toBeGreaterThanOrEqual(4);
      expect(questions.every((q) => !q.artwork && q.explanation.trim())).toBe(true);
      const authored = questions.filter((q) => q.id.startsWith("dated-"));
      expect(authored).toHaveLength(7);
      for (const q of authored) {
        expect(newText.has(key(q))).toBe(false);
        newText.add(key(q));
      }
      expect(
        gradeCreditExam({
          mode: "full",
          seed: exam.seed,
          adaptive: false,
          answers: Object.fromEntries(questions.map((q) => [q.id, q.answer])),
          questionIds: questions.map((q) => q.id),
        }),
      ).toMatchObject({ correct: 98, total: 98 });
    }
  });
});
