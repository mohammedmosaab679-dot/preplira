import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { V17_READING_DISTRACTORS, readingDemandV17 } from "@/lib/v17-reading";
import { readingDemandV15 } from "@/lib/v15-reading";
import { V17_MATH } from "@/lib/v17-math";
import { V8_READING } from "@/lib/v8-reading";
import { V8_LANGUAGE } from "@/lib/v8-language";
import { V10_LANGUAGE } from "@/lib/v10-language";
import { V14_LANGUAGE } from "@/lib/v14-language";
import { V12_LITERARY } from "@/lib/v12-literary";
import { REVIEWED_PRACTICE } from "@/lib/reviewed-practice";
import { REASONING_READING } from "@/lib/reasoning-reading";
import { COMPARISON_READING } from "@/lib/comparison-reading";
import { REFINED_READING } from "@/lib/refined-reading";
import { HARD_READING_QUESTIONS } from "@/lib/extended-reading";
import { LONG_READING_QUESTIONS, NEW_LONG_READING_QUESTIONS } from "@/lib/long-reading";
import { VARIED_STUDENT_NOTES } from "@/lib/student-notes-bank";
import { familyShape } from "@/lib/math-shapes";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createFreeExam,
  prepareRealisticExam,
  examQuestions,
} from "@/lib/exam-engine";

const originals = new Map(
  [
    ...V8_READING,
    ...V8_LANGUAGE,
    ...V10_LANGUAGE,
    ...V14_LANGUAGE,
    ...V12_LITERARY,
    ...REVIEWED_PRACTICE,
    ...REASONING_READING,
    ...COMPARISON_READING,
    ...REFINED_READING,
    ...HARD_READING_QUESTIONS,
    ...LONG_READING_QUESTIONS,
    ...NEW_LONG_READING_QUESTIONS,
    ...VARIED_STUDENT_NOTES,
  ].map((q) => [q.id, q]),
);

describe("v17 English difficulty overlay", () => {
  it.each(Object.keys(V17_READING_DISTRACTORS))(
    "preserves the answer and text of %s in every answer position",
    (id) => {
      const original = originals.get(id);
      expect(original, `Missing source for ${id}`).toBeDefined();
      const source = original!;
      const correct = source.choices[Number(source.answer)]!;
      const wrong = source.choices.filter((_, i) => i !== Number(source.answer));
      for (const position of [0, 1, 2, 3]) {
        const choices = [...wrong];
        choices.splice(position, 0, correct);
        const before = readingDemandV15({
          ...source,
          id: `realism-v17-test-pick-${id}`,
          choices,
          answer: String(position),
        });
        const snapshot = structuredClone(before);
        const after = readingDemandV17(before);
        expect(before).toEqual(snapshot);
        expect({ ...after, choices: before.choices }).toEqual(before);
        expect(after.passage).toBe(source.passage);
        expect(after.prompt).toBe(source.prompt);
        expect(after.answer).toBe(before.answer);
        expect(after.choices[position]).toBe(correct);
        expect(after.choices).toHaveLength(4);
        expect(new Set(after.choices).size).toBe(4);
        const lengths = after.choices.filter((_, i) => i !== position).map((s) => s.length);
        expect(correct.length).toBeLessThanOrEqual(1.08 * Math.max(...lengths));
        for (const length of lengths) {
          expect(length / correct.length).toBeGreaterThanOrEqual(1 / 1.08);
          expect(length / correct.length).toBeLessThanOrEqual(1.1);
        }
      }
    },
  );

  it("leaves the v15 overlay intact when v17 has no replacement", () => {
    const q: ExamQuestion = {
      ...V12_LITERARY[0]!,
      id: "realism-v17-test-pick-v14-reading-central-9",
      difficulty: "advanced",
    };
    const v15 = readingDemandV15(q);
    expect(v15).not.toEqual(q);
    expect(readingDemandV17(v15)).toBe(v15);
  });

  it("applies only to English choice questions", () => {
    const source = originals.get(Object.keys(V17_READING_DISTRACTORS)[0]!)!;
    expect(readingDemandV17({ ...source, section: "math" }).choices).toEqual(source.choices);
    expect(readingDemandV17({ ...source, input: "number" }).choices).toEqual(source.choices);
  });

  it("keeps v16 choices and applies v17 after selection with identical source text and answers", () => {
    const before = prepareRealisticExam(createFreeExam("full", 47, 0), 16);
    const after = prepareRealisticExam(createFreeExam("full", 47, 0), 17);
    expect(after.modules[0]!.map((q) => q.id.split("-pick-").at(-1))).toEqual(
      before.modules[0]!.map((q) => q.id.split("-pick-").at(-1)),
    );
    let changed = 0;
    for (const [i, q] of after.modules[0]!.entries()) {
      const old = before.modules[0]![i]!;
      expect(q.passage).toBe(old.passage);
      expect(q.prompt).toBe(old.prompt);
      expect(q.choices[Number(q.answer)]).toBe(old.choices[Number(old.answer)]);
      if (V17_READING_DISTRACTORS[q.id.split("-pick-").at(-1)!]) {
        changed++;
        expect(q.choices).toEqual(readingDemandV17(old).choices);
      } else expect(q.choices).toEqual(old.choices);
    }
    expect(changed).toBeGreaterThan(0);
  });
});

const numeric = (s: string) => Number(s.replaceAll(",", "").replaceAll("−", "-"));
describe("v17 Math label review", () => {
  it("retains all eleven advanced families and integral, independently checked answers", () => {
    expect(V17_MATH).toHaveLength(11);
    for (const f of V17_MATH) {
      expect(f.difficulty).toBe("advanced");
      const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
      for (const typed of [false, true]) {
        let checked = 0;
        for (let seed = 1; seed <= 150; seed++) {
          const q = shape.make(seed * 31, f.difficulty, typed);
          if (!q) continue;
          checked++;
          const right = numeric(q.input === "number" ? q.answer : q.choices[Number(q.answer)]!);
          const numbers = q.prompt
            .replaceAll(",", "")
            .match(/\d+(?:\.\d+)?/g)!
            .map(Number);
          if (f.id === "v17-phone-plans") {
            const [a, x, p, b, y, rate] = numbers as [
              number,
              number,
              number,
              number,
              number,
              number,
            ];
            expect(a + p * (right - x)).toBe(b + rate * (right - y));
            expect(right).toBeGreaterThan(y);
          } else if (f.id === "v17-tank-two-stages") {
            const [initial, rate, first, drain, full] = numbers as [
              number,
              number,
              number,
              number,
              number,
            ];
            expect(initial + rate * first + (rate - drain) * (right - first)).toBe(full);
          } else if (f.id === "v17-tiered-commission") {
            const [base, low, cut, high, , pay] = numbers as [
              number,
              number,
              number,
              number,
              number,
              number,
            ];
            expect(base + (low * cut) / 100 + (high * (right - cut)) / 100).toBe(pay);
          } else if (f.id === "v17-three-ticket-types") {
            const [total, adult, child, senior, gap, revenue] = numbers as [
              number,
              number,
              number,
              number,
              number,
              number,
            ];
            const children = (total - right - gap) / 2;
            expect(children).toBeGreaterThanOrEqual(0);
            expect(Number.isInteger(children)).toBe(true);
            expect(adult * right + child * children + senior * (children + gap)).toBe(revenue);
          } else if (f.id === "v17-linear-versus-doubling") {
            const [start, add, initial] = numbers as [number, number, number];
            expect(initial * 2 ** right).toBeGreaterThan(start + add * right);
            for (let m = 0; m < right; m++)
              expect(initial * 2 ** m).toBeLessThanOrEqual(start + add * m);
          } else if (f.id === "v17-fixed-fence") {
            const [fence, area] = numbers as [number, number];
            expect((right / 2) * (fence / 2 - right / 2)).toBe(area);
            expect(right).toBeGreaterThan(fence / 2);
          } else if (f.id === "v17-launch-height") {
            const [maximum, vertex, later, height] = numbers as [number, number, number, number];
            const a = (height - maximum) / (later - vertex) ** 2;
            expect(a).toBeLessThan(0);
            expect(a * vertex ** 2 + maximum).toBe(right);
          } else if (f.id === "v17-two-groups-percent") {
            const [total, students, teachers, yes] = numbers as [number, number, number, number];
            expect(students * right + teachers * (total - right)).toBe(100 * yes);
          } else if (f.id === "v17-removed-value") {
            const [n, mean, remaining, nextMean, gap] = numbers as [
              number,
              number,
              number,
              number,
              number,
            ];
            expect(remaining).toBe(n - 2);
            expect((n * mean - right - (right + gap)) / remaining).toBe(nextMean);
          } else if (f.id === "v17-cups-into-tank") {
            const [radius, height, tankRadius, tankHeight] = numbers as [
              number,
              number,
              number,
              number,
            ];
            expect((right * radius ** 2 * height) / 3).toBe(tankRadius ** 2 * tankHeight);
          } else {
            expect(f.id).toBe("v17-chord-sixty");
            const radius = numbers[0]! / (2 * Math.sin(Math.PI / 6));
            const outer = radius + numbers[2]!;
            expect(right).toBeCloseTo(outer ** 2 - radius ** 2);
          }
          expect(Number.isInteger(right)).toBe(true);
          if (!typed) {
            const options = q.choices.map(numeric);
            expect(new Set(options).size).toBe(4);
            expect(options.every(Number.isInteger)).toBe(true);
            expect(right, f.id + ": " + q.prompt).toBeGreaterThan(Math.min(...options));
            expect(right, f.id + ": " + q.prompt).toBeLessThan(Math.max(...options));
          }
        }
        expect(checked, f.id).toBeGreaterThan(60);
      }
    }
  });
});

describe("v17 full sitting", { timeout: 900000 }, () => {
  it("regenerates and grades the strong and weak adaptive paths", () => {
    for (const strong of [true, false]) {
      let exam = prepareRealisticExam(createFreeExam("full", 47, 0), 17);
      while (exam.stage < 5) {
        for (const q of exam.modules[exam.stage] ?? []) {
          exam.answers[q.id] = !strong && [0, 3].includes(exam.stage) ? "wrong" : q.answer;
        }
        exam = advanceExam(exam, 0);
      }
      const questions = examQuestions(exam);
      expect(questions).toHaveLength(98);
      expect(
        questions.some(
          (q) => q.id.includes("-pick-") && V17_READING_DISTRACTORS[q.id.split("-pick-").at(-1)!],
        ),
      ).toBe(true);
      const payload = {
        mode: exam.mode!,
        seed: exam.seed,
        adaptive: exam.adaptive !== false,
        answers: exam.answers,
        questionIds: questions.map((q) => q.id),
      };
      const correct = questions.filter((q) => exam.answers[q.id] === q.answer).length;
      expect(gradeCreditExam(payload).correct).toBe(correct);
      const last = questions.at(-1)!;
      expect(
        gradeCreditExam({
          ...payload,
          answers: { ...exam.answers, [last.id]: "wrong" },
        }).correct,
      ).toBe(correct - 1);
    }
  });
});
