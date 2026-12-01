import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";
import { familyShape } from "@/lib/math-shapes";
import { rwType } from "@/lib/realism-audit";
import { V10_MATH } from "@/lib/v10-math";
import { V11_MATH } from "@/lib/v11-math";
import { mathWordingV13 } from "@/lib/v13-wording";
import { mathWordingV14 } from "@/lib/v14-wording";
import { V14_READING } from "@/lib/v14-reading";
import { mathDemandV15 } from "@/lib/v15-math";
import { readingDemandV15 } from "@/lib/v15-reading";

const value = (s: string) => Number(s.replaceAll("−", "-").replaceAll(",", ""));
const correct = (q: ExamQuestion) =>
  q.input === "number" ? q.answer : q.choices[Number(q.answer)]!;
const words = (s: string) => s.trim().split(/\s+/).length;
const stem = (s: string) =>
  s
    .match(/(?:What|How|what|how) [^.?!]*\?$/)?.[0]
    ?.toLowerCase()
    .replace(/\d+/g, "#");

function sit(start: ExamState, version: 14 | 15 = 15, strong = true) {
  let exam = prepareRealisticExam(start, version);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? [])
      exam.answers[q.id] = !strong && [0, 3].includes(exam.stage) ? "wrong" : q.answer;
    exam = advanceExam(exam, 0);
  }
  return exam;
}
function grade(exam: ExamState, answers = exam.answers) {
  return gradeCreditExam({
    mode: exam.mode ?? "full",
    seed: exam.seed,
    adaptive: exam.adaptive !== false,
    answers,
    questionIds: examQuestions(exam).map((q) => q.id),
  });
}

describe("v15 difficulty without selection changes", { timeout: 900000 }, () => {
  const starts = [1, 4, 5, 9, 17, 58, 127, 207, 461, 500].flatMap((n) => [
    createFreeExam("full", n, 0),
    createAdaptiveExam("full", (n % 100) + 1, 0),
    createFreshExam((n % 200) + 1, 0),
  ]);

  it("uses v15 for new sittings and preserves each selected ID, order, label and reading kind", () => {
    let changedMath = 0,
      changedEnglish = 0;
    for (const start of starts) {
      const old = sit(start, 14),
        next = sit(start);
      expect(next.realistic).toBe(15);
      const before = examQuestions(old),
        after = examQuestions(next);
      expect(after.map((q) => q.id.replace(/^realism-v15-/, "realism-v14-"))).toEqual(
        before.map((q) => q.id),
      );
      after.forEach((q, i) => {
        const prior = before[i]!;
        expect(q.difficulty).toBe(prior.difficulty);
        expect(q.input).toBe(prior.input);
        expect(q.figure).toEqual(prior.figure);
        if (q.section === "rw") {
          expect([q.passage, q.prompt, correct(q), q.answer, q.skill]).toEqual([
            prior.passage,
            prior.prompt,
            correct(prior),
            prior.answer,
            prior.skill,
          ]);
          expect(rwType(q)).toBe(rwType(prior));
          if (JSON.stringify(q.choices) !== JSON.stringify(prior.choices)) changedEnglish++;
        } else if (q.prompt !== prior.prompt) {
          expect(q.id).toMatch(/^realism-v15-4-/);
          expect(q.difficulty).toBe("advanced");
          expect(stem(q.prompt)).toBe(stem(prior.prompt));
          changedMath++;
        }
      });
      // Module 1 is byte-for-byte identical apart from the new ID prefix.
      expect(
        next.modules[3]?.map((q) => ({ ...q, id: q.id.replace(/^realism-v15-/, "realism-v14-") })),
      ).toEqual(old.modules[3]);
    }
    expect(changedMath).toBeGreaterThan(0);
    expect(changedEnglish).toBeGreaterThan(0);
  });

  it.each([
    ["free full", () => createFreeExam("full", 9, 0)],
    ["free English", () => createFreeExam("rw", 17, 0)],
    ["free Math", () => createFreeExam("math", 9, 0)],
    ["adaptive full", () => createAdaptiveExam("full", 17, 0)],
    ["adaptive English", () => createAdaptiveExam("rw", 17, 0)],
    ["adaptive Math", () => createAdaptiveExam("math", 17, 0)],
    ["New Questions", () => createFreshExam(17, 0)],
  ] as const)("grades complete %s v15 sittings, including both adaptive paths", (_name, make) => {
    for (const strong of [true, false]) {
      const exam = sit(make(), 15, strong),
        questions = examQuestions(exam);
      const count = questions.filter((q) => exam.answers[q.id] === q.answer).length;
      expect(grade(exam)).toEqual({
        correct: count,
        total: questions.length,
        points: Math.min(exam.mode === "full" ? 75 : 40, count),
      });
      const last = questions[questions.length - 1]!;
      expect(grade(exam, { ...exam.answers, [last.id]: "wrong" }).correct).toBe(count - 1);
    }
  });

  it("grades changed Math and English in the same full sitting and rejects substituted IDs", () => {
    const old = sit(createFreeExam("full", 5, 0), 14);
    const exam = sit(createFreeExam("full", 5, 0));
    const before = examQuestions(old),
      questions = examQuestions(exam);
    expect(questions.some((q, i) => q.section === "math" && q.prompt !== before[i]!.prompt)).toBe(
      true,
    );
    expect(
      questions.some(
        (q, i) =>
          q.section === "rw" && JSON.stringify(q.choices) !== JSON.stringify(before[i]!.choices),
      ),
    ).toBe(true);
    expect(grade(exam).correct).toBe(questions.length);
    expect(() =>
      gradeCreditExam({
        mode: exam.mode ?? "full",
        seed: exam.seed,
        adaptive: false,
        answers: exam.answers,
        questionIds: questions.map((q, i) =>
          i ? q.id : q.id.replace("realism-v15-", "realism-v14-"),
        ),
      }),
    ).toThrow("verified");
    const legacy = sit(createFreeExam("full", 5, 0), 14);
    expect(grade(legacy).correct).toBe(examQuestions(legacy).length);
  });
});

it("strengthens fourteen English items without changing any protected text or singling out the correct option by length", () => {
  let changed = 0;
  for (const original of V14_READING) {
    const snapshot = structuredClone(original),
      next = readingDemandV15(original);
    expect(original).toEqual(snapshot);
    if (next === original) continue;
    changed++;
    expect({ ...next, choices: original.choices }).toEqual(original);
    expect(correct(next)).toBe(correct(original));
    expect(new Set(next.choices).size).toBe(4);
    for (const length of [words, (s: string) => s.length]) {
      const sizes = next.choices.map(length),
        target = length(correct(next));
      expect(sizes.filter((n) => n <= target).length).toBeGreaterThan(1);
      expect(sizes.filter((n) => n >= target).length).toBeGreaterThan(1);
    }
    expect(
      Math.max(...next.choices.map(words)) - Math.min(...next.choices.map(words)),
    ).toBeLessThanOrEqual(4);
  }
  expect(changed).toBe(14);
});

const families = [...V10_MATH, ...V11_MATH].filter((f) =>
  [
    "v10-coin-difference",
    "v10-slope-parameter",
    "v10-two-division-share",
    "v11-pairwise-sums",
    "v11-mirror-across-diagonal",
    "v11-water-levels-cross",
  ].includes(f.id),
);
it.each(families.map((f) => [f.id, f] as const))(
  "%s has varied, clean, verified v15 answers for choice and typed input",
  (_id, f) => {
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make),
      variants = new Set<string>();
    for (let n = 1; n <= 100; n++)
      for (const typed of [false, true]) {
        const source = mathWordingV14(mathWordingV13(shape.make(n * 97, "advanced", typed)!));
        const snapshot = structuredClone(source),
          q = mathDemandV15(source);
        expect(source).toEqual(snapshot);
        expect(q.prompt).not.toBe(source.prompt);
        expect(stem(q.prompt)).toBe(stem(source.prompt));
        const answer = value(correct(q));
        expect(Number.isInteger(answer)).toBe(true);
        expect(answer).not.toBe(0);
        variants.add(q.prompt);
        if (!typed) {
          const options = q.choices.map(value);
          expect(new Set(options).size).toBe(4);
          expect(options.every(Number.isInteger)).toBe(true);
          expect(answer).toBeGreaterThan(Math.min(...options));
          expect(answer).toBeLessThan(Math.max(...options));
          expect(q.answer).toBe(source.answer);
        }
        const numbers = source.prompt
          .replaceAll(",", "")
          .replaceAll("−", "-")
          .match(/-?\d+/g)!
          .map(Number);
        // Independently solve each rewritten model rather than trusting its explanation.
        if (f.id === "v10-coin-difference") {
          const [count, cents] = q.prompt.match(/\d+/g)!.slice(0, 2).map(Number);
          const quarters = count! / 4,
            rest = count! - quarters;
          const dimes = (cents! - 25 * quarters - 5 * rest) / 5;
          expect(answer).toBe(dimes - (rest - dimes));
        } else if (f.id === "v11-pairwise-sums") {
          const [a, b, c, total] = q.prompt.match(/\d+/g)!.map(Number);
          const error = (a! + b! + c! - 2 * total!) / 3;
          expect(answer).toBe(
            (total! - (b! - error)) * (total! - (c! - error)) * (total! - (a! - error)),
          );
        } else if (f.id === "v11-mirror-across-diagonal") {
          const [m, b, up] = numbers;
          expect(m! * (answer - up!) + b!).toBe(0);
        } else if (f.id === "v10-slope-parameter") {
          const [a, b, slope] = numbers;
          expect((answer - a!) / (b! - answer)).toBe(slope);
        } else if (f.id === "v10-two-division-share") {
          const [p, n1, r, hired, combined] = q.prompt
            .replaceAll(",", "")
            .match(/\d+/g)!
            .map(Number);
          expect(p! * n1! + r! * answer).toBe(combined! * (n1! + hired! + answer));
          expect(Number.isInteger((r! * answer) / 100)).toBe(true);
        } else if (f.id === "v11-water-levels-cross") {
          const [a, drain, b, fill, faster, gap] = q.prompt.match(/\d+/g)!.map(Number);
          const meet = (a! - b!) / (drain! + fill!);
          expect(b! + fill! * meet + faster! * (answer - meet) - (a! - drain! * answer)).toBe(gap);
          expect(a! - drain! * answer).toBeGreaterThan(0);
        }
      }
    expect(variants.size).toBeGreaterThan(3);
  },
);

it("keeps the geometric-mean altitude reasoning, adds the ratio inference and preserves the original area", () => {
  for (let n = 2; n <= 12; n++) {
    const q: ExamQuestion = {
      id: "altitude",
      section: "math",
      skill: "Geometry and Trigonometry",
      difficulty: "advanced",
      passage: "",
      prompt: `The altitude to the hypotenuse of a right triangle divides the hypotenuse into segments of lengths ${n} and ${9 * n}. What is the area of the triangle?`,
      input: "number",
      choices: [],
      answer: String(15 * n * n),
      explanation: "",
    };
    const next = mathDemandV15(q);
    expect(next.prompt).toContain("ratio of 1 to 9");
    expect(next.answer).toBe(q.answer);
    expect(value(next.answer)).toBe(((n + 9 * n) * Math.sqrt(n * 9 * n)) / 2);
  }
});
