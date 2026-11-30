import { describe, expect, it } from "vitest";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { familyShape } from "@/lib/math-shapes";
import { V10_MATH, type CheckedDraft } from "@/lib/v10-math";
import { V10_DATA, V10_READING } from "@/lib/v10-reading";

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

describe("v10 Math families", () => {
  it("have different ids", () => {
    expect(new Set(V10_MATH.map((f) => f.id)).size).toBe(V10_MATH.length);
  });
  it.each(V10_MATH.map((f) => [f.id, f] as const))("%s is consistent", (_id, f) => {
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

describe("v10 English content", () => {
  const all = [...V10_READING, ...V10_DATA];
  it("is well formed", () => {
    expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
    expect(new Set(all.map((q) => q.passage)).size).toBe(all.length);
    for (const q of all) {
      expect(words(q.passage), q.passage).toBeGreaterThanOrEqual(25);
      expect(words(q.passage), q.passage).toBeLessThanOrEqual(150);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      for (const c of q.choices) expect(words(c)).toBeLessThanOrEqual(50);
      expect(q.explanation).not.toMatch(
        /\b(first|second|third|fourth|last) (choice|option)|[Cc]hoice [A-D]\b/,
      );
    }
    for (const q of V10_DATA) expect(q.figure).toBeTruthy();
  });
});

describe("v10 sittings", { timeout: 600000 }, () => {
  it("do not depend on the order in which tests are opened", () => {
    const ids = (n: number) => {
      const exam = prepareRealisticExam(createFreeExam("full", n, 0), 10);
      return Object.values(exam.modules)
        .flat()
        .map((q) => q.id);
    };
    const late = ids(11);
    ids(3);
    for (let n = 400; n < 440; n++) ids(n);
    expect(ids(11)).toEqual(late);
  });
  it("grade exactly, on both second modules", () => {
    for (const make of [() => createFreeExam("full", 9, 0), () => createFreshExam(23, 0)])
      for (const strong of [true, false]) {
        let exam = prepareRealisticExam(make(), 10);
        while (exam.stage < 5) {
          for (const q of exam.modules[exam.stage] ?? [])
            exam.answers[q.id] = strong ? q.answer : "x";
          exam = advanceExam(exam, 0);
        }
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
