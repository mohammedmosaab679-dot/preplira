import { describe, expect, it } from "vitest";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";
import { familyShape } from "@/lib/math-shapes";
import type { CheckedDraft } from "@/lib/v11-kit";
import { V13_MATH } from "@/lib/v13-math";
import { mathWordingV13 } from "@/lib/v13-wording";

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const value = (text: string) => {
  const [a, b] = text.replace(/−/g, "-").split("/").map(Number);
  return b === undefined ? a! : a! / b;
};
/** The same seeded generator shape that exams use, so the checked draft matches what ships. */
function random(seed: number) {
  let state = seed >>> 0 || 1;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return (state ^ (state >>> 15)) >>> 0;
  };
  return {
    int: (min: number, max: number) => min + (next() % (max - min + 1)),
    pick: <T>(items: readonly T[]) => items[next() % items.length]!,
  };
}

describe("v13 Math families", () => {
  it("have different ids", () => {
    expect(new Set(V13_MATH.map((f) => f.id)).size).toBe(V13_MATH.length);
  });
  it.each(V13_MATH.map((f) => [f.id, f] as const))("%s is consistent", (_id, f) => {
    for (let seed = 1; seed <= 200; seed++) {
      const draft = f.make(random(seed * 7919)) as CheckedDraft;
      expect(draft.ok, draft.prompt).toBe(true);
      expect(`${draft.prompt} ${draft.explanation} ${draft.answer}`, f.id).not.toMatch(
        /NaN|undefined|Infinity|\d\.\d{5}|[+−] −|\+ 0\b(?!\.)|(^|[\s(])1x/,
      );
      expect(words(draft.prompt)).toBeGreaterThanOrEqual(6);
      expect(words(draft.prompt)).toBeLessThanOrEqual(90);
    }
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    let built = 0;
    for (let variant = 1; variant <= 300; variant++) {
      const q = shape.make(variant, f.difficulty, false);
      if (!q) continue;
      built++;
      const choices = q.choices.map((c) => c.trim());
      expect(new Set(choices).size, q.prompt + choices.join("|")).toBe(4);
      const numbers = choices.map(value);
      if (numbers.every((n) => !Number.isNaN(n)))
        expect(new Set(numbers.map((n) => n.toFixed(6))).size, q.prompt + choices.join("|")).toBe(
          4,
        );
    }
    expect(built).toBeGreaterThan(250);
  });
});

describe("v13 sittings", { timeout: 900000 }, () => {
  const sit = (start: ExamState, strong = true) => {
    let exam = prepareRealisticExam(start, 13);
    while (exam.stage < 5) {
      for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
      exam = advanceExam(exam, 0);
    }
    return exam;
  };
  const math = (exam: ExamState) => [...exam.modules[3]!, ...exam.modules[4]!];
  it("keep English exactly as it was in v12", () => {
    for (const n of [5, 44, 301]) {
      const strip = (version: 12 | 13) =>
        prepareRealisticExam(createFreeExam("full", n, 0), version).modules[0]!.map((q) => [
          q.passage,
          q.prompt,
          q.choices,
          q.answer,
        ]);
      expect(strip(13)).toEqual(strip(12));
    }
  });
  it("almost never bring back a Math problem word for word", () => {
    for (const first of [1, 30]) {
      const before = new Set(
        Array.from({ length: 12 }, (_, i) => math(sit(createFreeExam("full", first + i, 0))))
          .flat()
          .map((q) => q.prompt + JSON.stringify(q.figure ?? "")),
      );
      const later = Array.from({ length: 6 }, (_, i) =>
        math(sit(createFreeExam("full", first + 12 + i, 0))),
      ).flat();
      const same = later.filter((q) =>
        before.has(q.prompt + JSON.stringify(q.figure ?? "")),
      ).length;
      expect(same / later.length).toBeLessThan(0.08);
    }
  });
  it("use clean wording", () => {
    for (let n = 1; n <= 24; n++)
      for (const q of math(sit(createFreeExam("full", n * 7, 0)))) {
        expect(q.prompt, q.id).not.toMatch(
          /nearest (thousandth|hundredth)|\b\d+ dollars\b|\(x \+ 0\)|\ba 8%|\$\d{4,}(?![\d,])/,
        );
        expect(/[+−] −|undefined|NaN/.test(q.prompt), q.prompt).toBe(false);
      }
    const tidy = (prompt: string) =>
      mathWordingV13({ prompt, explanation: "" } as unknown as ExamQuestion).prompt;
    expect(tidy("It costs 13 dollars.")).toBe("It costs $13.");
    expect(tidy("a town of 36500 residents in 1998")).toBe("a town of 36,500 residents in 1998");
    expect(tidy("The circle (x + 0)² + y² = 7569 is shown.")).toContain("x² + y² = 7569 is");
  });
  it("do not depend on the order opened and grade exactly", () => {
    const ids = (n: number) => examQuestions(sit(createFreeExam("full", n, 0))).map((q) => q.id);
    const late = ids(12);
    for (let n = 800; n < 820; n++) ids(n);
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
