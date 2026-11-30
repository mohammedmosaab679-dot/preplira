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
import { familyShape, mathShapeKey } from "@/lib/math-shapes";
import type { CheckedDraft } from "@/lib/v11-kit";
import { V11_MATH } from "@/lib/v11-math";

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

describe("v11 Math families", () => {
  it("have different ids", () => {
    expect(new Set(V11_MATH.map((f) => f.id)).size).toBe(V11_MATH.length);
  });
  it.each(V11_MATH.map((f) => [f.id, f] as const))("%s is consistent", (_id, f) => {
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

describe("v11 sittings", { timeout: 600000 }, () => {
  const sit = (start: ExamState, strong: boolean) => {
    let exam = prepareRealisticExam(start, 11);
    while (exam.stage < 5) {
      for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
      exam = advanceExam(exam, 0);
    }
    return exam;
  };
  it("keep English exactly as it was in v10", () => {
    for (const n of [4, 31, 260]) {
      const strip = (version: 10 | 11) =>
        prepareRealisticExam(createFreeExam("full", n, 0), version).modules[0]!.map((q) => [
          q.passage,
          q.prompt,
          q.choices,
          q.answer,
        ]);
      expect(strip(11)).toEqual(strip(10));
    }
  });
  it("show almost no repeated Math structure in any twelve tests in a row", () => {
    for (const first of [1, 8, 205, 455]) {
      const seen = new Set<string>();
      let repeats = 0;
      for (let n = first; n < first + 12; n++) {
        const math = [3, 4].flatMap((s) => sit(createFreeExam("full", n, 0), true).modules[s]!);
        const keys = math.map(mathShapeKey);
        repeats += keys.filter((key) => seen.has(key)).length;
        keys.forEach((key) => seen.add(key));
      }
      expect(repeats / (12 * 44), `from test ${first}`).toBeLessThan(0.05);
    }
  });
  it("change most of the numbers when a structure returns (some older ones have one version)", () => {
    const prompts = (n: number) =>
      [3, 4].flatMap((s) =>
        sit(createFreeExam("full", n, 0), true).modules[s]!.map((q) => q.prompt),
      );
    const before = new Set(prompts(2));
    const after = prompts(14);
    expect(after.filter((p) => before.has(p)).length / after.length).toBeLessThan(0.35);
  });
  it("do not depend on the order opened and grade exactly", () => {
    const ids = (n: number) =>
      examQuestions(sit(createFreeExam("full", n, 0), true)).map((q) => q.id);
    const late = ids(12);
    for (let n = 600; n < 640; n++) ids(n);
    expect(ids(12)).toEqual(late);
    for (const strong of [true, false]) {
      const exam = sit(createFreshExam(23, 0), strong);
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
