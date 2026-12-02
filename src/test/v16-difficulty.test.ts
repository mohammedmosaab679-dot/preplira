import { describe, expect, it } from "vitest";
import { V16_MATH } from "@/lib/v16-math";
import { familyShape } from "@/lib/math-shapes";
import { answerStandsOut } from "@/lib/v14-wording";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createFreeExam,
  createAdaptiveExam,
  createFreshExam,
  examQuestions,
  prepareRealisticExam,
} from "@/lib/exam-engine";

const numeric = (s: string) => Number(s.replaceAll(",", "").replaceAll("−", "-"));
const changed = [
  "value-decrease-rate",
  "doubling-meets-quadrupling",
  "app-growth-form",
  "savings-plans",
  "half-every-hours",
  "coffee-blend",
  "rides-and-tickets",
];

describe("v16 difficulty review", () => {
  it("reviews all 37 families, keeping the slot labels after strengthening the shortcuts", () => {
    expect(V16_MATH).toHaveLength(37);
    expect(V16_MATH.filter((f) => f.difficulty === "foundation")).toHaveLength(6);
    expect(V16_MATH.filter((f) => f.difficulty === "standard")).toHaveLength(21);
    expect(V16_MATH.filter((f) => f.difficulty === "advanced")).toHaveLength(10);
    for (const name of changed)
      expect(V16_MATH.find((f) => f.id === `v16-${name}`)?.difficulty).toBe(
        name === "value-decrease-rate" ? "standard" : "advanced",
      );
  });

  it.each(changed)("independently solves %s for choice and typed answers", (name) => {
    const f = V16_MATH.find((f) => f.id === `v16-${name}`)!;
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    for (const typed of [false, true]) {
      let checked = 0;
      for (let seed = 1; seed <= 200; seed++) {
        const q = shape.make(seed * 31, f.difficulty, typed);
        if (!q) continue;
        checked++;
        const right = q.input === "number" ? q.answer : q.choices[Number(q.answer)]!;
        const text = q.prompt.replaceAll(",", "");
        let expected: number;
        if (name === "value-decrease-rate") {
          const m = /V\(t\) = (\d+).*value was \$(\d+)/.exec(text)!;
          expected = 100 * (1 - Number(m[2]) / Number(m[1]));
        } else if (name === "doubling-meets-quadrupling") {
          const m = /with (\d+) users.*launched (\d+) months? later with (\d+) users/.exec(text)!;
          expected = Math.log2(Number(m[1]) / Number(m[3])) + Number(m[2]) - 1;
        } else if (name === "app-growth-form") {
          const m =
            /At 10:00 a.m. the sample contains (\d+) bacteria and at (\d+):(\d+) a.m. it contains (\d+)/.exec(
              text,
            )!;
          const elapsed = (Number(m[2]) - 10) * 60 + Number(m[3]);
          const periods = Math.log2(Number(m[4]) / Number(m[1]));
          expect(right).toBe(`${Number(m[1]) / 2}(${2 ** ((60 * periods) / elapsed)})^h`);
          continue;
        } else if (name === "savings-plans") {
          const balance = Number(/holds \$(\d+)/.exec(text)![1]);
          const annual = Number(/grows by \$(\d+)/.exec(text)![1]);
          const principal = balance / 1.1 ** 2;
          expected = Math.abs(principal + 3 * annual - principal * 1.1 ** 3);
        } else if (name === "half-every-hours") {
          const m = /holds (\d+) liters.*first (\d+) hours.*hold (\d+) liters/.exec(text)!;
          const initial = Number(m[1]),
            interval = Number(m[2]),
            end = Number(m[3]);
          expected = interval * (1 + Math.log2((0.75 * initial) / end));
          expect(initial * 0.75 * 0.5 ** (numeric(right) / interval - 1)).toBeCloseTo(end, 8);
        } else if (name === "coffee-blend") {
          const m =
            /makes (\d+) pounds.*worth \$(\d+) per pound and coffee worth \$(\d+).*worth \$([\d.]+) per pound/.exec(
              text,
            )!;
          const total = Number(m[1]),
            low = Number(m[2]),
            high = Number(m[3]),
            final = Number(m[4]);
          const originalPrice = 2 * final - high;
          expected = (total * (high - originalPrice)) / (high - low);
        } else {
          const [a, b, count, spent, nextA, nextB] = text.match(/\d+/g)!.map(Number);
          const large = (spent! - a! * count!) / (b! - a!);
          expected = nextA! * (count! - large) + nextB! * large;
        }
        expect(numeric(right), q.prompt).toBeCloseTo(expected, 8);
        expect(Number.isInteger(numeric(right))).toBe(true);
        if (!typed) {
          const options = q.choices.map(numeric);
          expect(new Set(options).size).toBe(4);
          expect(options.every(Number.isInteger)).toBe(true);
          expect(answerStandsOut(q)).toBe(false);
          expect(numeric(right)).toBeGreaterThan(Math.min(...options));
          expect(numeric(right)).toBeLessThan(Math.max(...options));
        }
      }
      expect(checked).toBeGreaterThan(120);
    }
  });
});

describe("v16 full-sitting grading", { timeout: 900000 }, () => {
  it.each([
    createFreeExam("full", 9, 0),
    createAdaptiveExam("full", 17, 0),
    createFreshExam(41, 0),
  ])("regenerates the reviewed questions and grades both adaptive paths", (start) => {
    for (const strong of [true, false]) {
      let exam = prepareRealisticExam(start, 16);
      while (exam.stage < 5) {
        for (const q of exam.modules[exam.stage] ?? [])
          exam.answers[q.id] = !strong && [0, 3].includes(exam.stage) ? "wrong" : q.answer;
        exam = advanceExam(exam, 0);
      }
      const questions = examQuestions(exam);
      const payload = {
        mode: exam.mode!,
        seed: exam.seed,
        adaptive: exam.adaptive !== false,
        answers: exam.answers,
        questionIds: questions.map((q) => q.id),
      };
      const correct = questions.filter((q) => exam.answers[q.id] === q.answer).length;
      expect(gradeCreditExam(payload).correct).toBe(correct);
      const last = questions[questions.length - 1]!;
      expect(
        gradeCreditExam({ ...payload, answers: { ...exam.answers, [last.id]: "wrong" } }).correct,
      ).toBe(correct - 1);
    }
  });
});
