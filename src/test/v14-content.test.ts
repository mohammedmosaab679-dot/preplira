import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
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
import { answerStandsOut, mathWordingV14, REWORDED_V14 } from "@/lib/v14-wording";

function sit(start: ExamState, strong = true, version: 13 | 14 = 14) {
  let exam = prepareRealisticExam(start, version);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return exam;
}
const math = (exam: ExamState) => [...exam.modules[3]!, ...exam.modules[4]!];
/** Phrases that read unnaturally on a test. */
const AWKWARD =
  /no breaks|share no points|points? in common with the circle|models agree|quotes match|ticket model|What number went into|strictly (less|greater)|copies of \d|taking the absolute value|signed prediction|geometrically similar|touch externally|is given by \(x|intersects y = \S+ three times|at which x-coordinate|the domain is|unit price|bounce number|\b[Ww]hat is [a-z]\?|√\(x \+ 0\)|\(x − 0\)|\$\d{4,}(?![\d,])|\b1 (liters|kilometers|meters)\b|Revenue was|\d row and the/;

describe("v14 Math wording", { timeout: 900000 }, () => {
  const starts = Array.from({ length: 24 }, (_, i) => i + 1).flatMap((n) => [
    createFreeExam("full", n, 0),
    createFreeExam("full", n + 300, 0),
    createAdaptiveExam("full", n * 5, 0),
    createFreshExam(n * 7, 0),
  ]);
  const sittings = starts.map((start, i) => sit(start, i % 5 !== 4));

  it("reads naturally in every sitting", () => {
    for (const exam of sittings)
      for (const q of math(exam)) {
        expect(q.prompt, q.id).not.toMatch(AWKWARD);
        expect(q.prompt, q.id).not.toMatch(/undefined|NaN/);
      }
  });
  it("still uses every rule", () => {
    const before = starts.flatMap((start, i) => math(sit(start, i % 5 !== 4, 13)));
    const unused = REWORDED_V14.filter(([from]) => !before.some((q) => from.test(q.prompt)));
    // A few structures come up only now and then.
    expect(unused.length).toBeLessThanOrEqual(6);
  });
  it("changes words only: numbers in each question stay the same", () => {
    const numbers = (text: string) =>
      new Set(text.replace(/(\d),(?=\d{3})/g, "$1").match(/\d+(?:\.\d+)?/g) ?? []);
    for (const exam of starts.slice(0, 40).map((s) => sit(s, true, 13)))
      for (const q of math(exam)) {
        const next = mathWordingV14(q);
        expect([next.answer, next.choices, next.difficulty]).toEqual([
          q.answer,
          q.choices,
          q.difficulty,
        ]);
        if (/ratio|tenths|red tiles|bounce|given by revenue/.test(q.prompt)) continue;
        const kept = numbers(next.prompt);
        for (const n of numbers(q.prompt))
          if (!["0", "1", "2"].includes(n) && !/t = \d+\?|f\(x\) = \d+x when/.test(q.prompt))
            expect(kept.has(n), `${q.prompt} -> ${next.prompt}`).toBe(true);
      }
  });
  it("asks for values the way the SAT does", () => {
    const ask = (prompt: string) =>
      mathWordingV14({ prompt, explanation: "" } as unknown as ExamQuestion).prompt;
    expect(ask("If 2x + 9 = 23, what is x?")).toBe("If 2x + 9 = 23, what is the value of x?");
    expect(ask("What is f(12) − f(10)?")).toBe("What is the value of f(12) − f(10)?");
    expect(ask("What is its slope?")).toBe("What is its slope?");
    expect(ask("What is 2x² when x = 4?")).toBe("What is 2x² when x = 4?");
    expect(ask("What is the area?")).toBe("What is the area?");
  });
  it("rarely leaves the answer as the only fraction or only whole number", () => {
    const all = sittings.flatMap(math);
    const odd = all.filter(answerStandsOut).length;
    expect(odd / all.length).toBeLessThan(0.01);
  });
  it("keeps English exactly as it was in v13", () => {
    for (const n of [5, 44, 301]) {
      const read = (version: 13 | 14) =>
        prepareRealisticExam(createFreeExam("full", n, 0), version).modules[0]!.map((q) => [
          q.passage,
          q.prompt,
          q.choices,
          q.answer,
        ]);
      expect(read(14)).toEqual(read(13));
    }
  });
  it("does not depend on the order opened and grades exactly", () => {
    const ids = (n: number) => examQuestions(sit(createFreeExam("full", n, 0))).map((q) => q.id);
    const late = ids(12);
    for (let n = 800; n < 815; n++) ids(n);
    expect(ids(12)).toEqual(late);
    for (const strong of [true, false]) {
      const exam = sit(createFreshExam(37, 0), strong);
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
