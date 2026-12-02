import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { READING_BANK } from "@/lib/exam-bank";
import { V8_READING } from "@/lib/v8-reading";
import { V8_LANGUAGE } from "@/lib/v8-language";
import { V10_LANGUAGE } from "@/lib/v10-language";
import { V14_LANGUAGE } from "@/lib/v14-language";
import { V12_LITERARY } from "@/lib/v12-literary";
import { V12_READING } from "@/lib/v12-reading";
import { REVIEWED_PRACTICE } from "@/lib/reviewed-practice";
import { REASONING_READING } from "@/lib/reasoning-reading";
import { COMPARISON_READING } from "@/lib/comparison-reading";
import { REFINED_READING } from "@/lib/refined-reading";
import { V18_READING } from "@/lib/v18-reading";
import { V18_LANGUAGE } from "@/lib/v18-language";
import { V18_EVIDENCE } from "@/lib/v18-evidence";
import { V8_GRAMMAR } from "@/lib/v8-grammar";
import { buildMathVariants } from "@/lib/math-practice-variants";
import { V16_MATH } from "@/lib/v16-math";
import { V17_MATH } from "@/lib/v17-math";
import { V18_MATH } from "@/lib/v18-math";
import { readingDemandV15 } from "@/lib/v15-reading";
import { readingDemandV17 } from "@/lib/v17-reading";
import {
  readingDemandV18,
  V18_READING_DISTRACTORS,
  V18_READING_STANDARD,
} from "@/lib/v18-reading-review";
import { mathDemandV18, V18_MATH_STRENGTHENED } from "@/lib/v18-math-review";
import { familyShape } from "@/lib/math-shapes";
import { SHAPE_FAMILIES } from "@/lib/sat-style-math-families";
import { freshMultiStepFamilies } from "@/lib/fresh-exam";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createFreeExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
  examQuestions,
} from "@/lib/exam-engine";

const sources = new Map(
  [
    ...READING_BANK,
    ...V8_READING,
    ...V8_LANGUAGE,
    ...V10_LANGUAGE,
    ...V14_LANGUAGE,
    ...V12_LITERARY,
    ...V12_READING,
    ...REVIEWED_PRACTICE,
    ...REASONING_READING,
    ...COMPARISON_READING,
    ...REFINED_READING,
    ...V18_READING,
  ].map((q) => [q.id, q]),
);

// The 51 report rows not reviewed in v17. Keep this manifest in the test: reports are not required at runtime.
const lengthReview = [
  "rw-q-b789f8b0",
  "extended-rw-long-noticeboard",
  "reviewed-rw-v4-9",
  "rw-varied-notes-9",
  "reviewed-rw-focus-grain-salinity",
  "reviewed-rw-maintaining-distance",
  "rw-varied-notes-6",
  "rw-varied-notes-1",
  "extended-rw-clay-notes",
  "reviewed-rw-reed-flute",
  "extended-rw-reef",
  "reviewed-rw-focus-observatory-visitor",
  "reasoning-rw-v5-13",
  "reviewed-rw-focus-gate-route",
  "extended-rw-orchard",
  "v12-reading-inference-39",
  "v12-literary-central-5",
  "extended-rw-survey",
  "extended-rw-falcon",
  "extended-rw-map",
  "reviewed-rw-architect-drafts",
  "extended-rw-long-marionette",
  "extended-rw-moths",
  "v12-structure-structure-1",
  "reasoning-rw-v6-16",
  "v12-structure-structure-3",
  "reviewed-rw-focus-public-clock-report",
  "reviewed-rw-catalog-omission",
  "reviewed-rw-microfilm-index",
  "v12-literary-inference-6",
  "extended-rw-ice",
  "rw-varied-notes-3",
  "reviewed-rw-piano-restoration",
  "extended-rw-pottery",
  "extended-rw-wind",
  "v12-reading-inference-34",
  "reviewed-rw-drainage-map",
  "reasoning-rw-v5-8",
  "extended-rw-sketches",
  "extended-rw-glass",
  "v12-structure-structure-10",
  "extended-rw-copper",
  "extended-rw-tide",
  "reviewed-rw-focus-draft-markings",
  "extended-rw-trains",
  "extended-rw-long-copies",
  "extended-rw-seeds",
  "reasoning-rw-v5-10",
  "v12-structure-structure-9",
  "extended-rw-grain",
  "extended-rw-peat",
];

describe("v18 English review", () => {
  it("pins all ten round-four evidence verdicts and balanced options", () => {
    expect(V18_EVIDENCE).toHaveLength(10);
    expect(V18_EVIDENCE.filter((q) => q.difficulty === "advanced").map((q) => q.id)).toEqual([
      "v18-evidence-inference-5",
      "v18-evidence-data-hard-evidence-data-0",
    ]);
    for (const q of V18_EVIDENCE) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const [i, choice] of q.choices.entries())
        if (i !== Number(q.answer))
          expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
    const desk = V18_EVIDENCE[2]!;
    expect(desk.choices.some((c) => c.includes("just as often"))).toBe(true);
    expect(V18_EVIDENCE[3]!.passage).toContain("adjust their songs");
    expect(V18_EVIDENCE[7]!.explanation).toContain("does not guarantee");
    const drug = V18_EVIDENCE[8]!;
    expect(drug.figure?.kind).toBe("table");
    if (drug.figure?.kind === "table") {
      expect(drug.figure.rows.map((r) => r.values)).toEqual([
        ["45 of 50", "15 of 50", "60 of 100"],
        ["18 of 20", "24 of 80", "42 of 100"],
      ]);
      expect(45 / 50).toBe(18 / 20);
      expect(15 / 50).toBe(24 / 80);
    }
  });
  it("pins all round-three language and paired-text verdicts and option lengths", () => {
    expect(V18_LANGUAGE).toHaveLength(18);
    expect(V18_LANGUAGE.filter((q) => q.difficulty === "advanced").map((q) => q.id)).toEqual([
      "v18-language-form-0",
      "v18-language-boundaries-8",
    ]);
    const paired = V18_READING.slice(19);
    expect(paired.map((q) => q.id)).toEqual([
      "v18-reading-cross-text-19",
      "v18-reading-cross-text-20",
      "v18-reading-cross-text-21",
    ]);
    for (const q of [...V18_LANGUAGE, ...paired]) {
      if (!q.id.endsWith("form-0") && !q.id.endsWith("boundaries-8"))
        expect(q.difficulty, q.id).toBe("standard");
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const [i, choice] of q.choices.entries())
        if (i !== Number(q.answer))
          expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
    const reef = V18_LANGUAGE.find((q) => q.id === "v18-language-boundaries-9")!;
    expect(reef.choices.some((c) => c.includes("while"))).toBe(false);
    const bridge = V18_LANGUAGE.find((q) => q.id === "v18-language-transition-15")!;
    expect(bridge.choices).not.toContain("As a result,");
    const stake = V18_LANGUAGE.find((q) => q.id === "v18-language-boundaries-12")!;
    expect(stake.choices.some((c) => c.includes("and,"))).toBe(false);
  });
  it("pins inherited English relabels after selection without changing source objects", () => {
    expect(V18_READING_STANDARD).toEqual([
      "v8-language-form-43",
      "rw-q-843cd1f9",
      "v8-grammar-form-41",
      "sat-style-rw-transition-9-0-advanced",
      "reasoning-rw-v5-14",
      "v8-grammar-form-46",
      "v8-grammar-transition-57",
    ]);
    for (const id of V18_READING_STANDARD) {
      const source = [...V8_LANGUAGE, ...READING_BANK, ...V8_GRAMMAR, ...REASONING_READING].find(
        (q) => q.id === id,
      );
      // The generated SAT-style template has no standalone bank row.
      const q = source ?? { ...V8_LANGUAGE[0]!, id, difficulty: "advanced" as const };
      expect(q.difficulty).toBe("advanced");
      for (const selected of [q, { ...q, id: `realism-v18-test-pick-${id}` }]) {
        const snapshot = structuredClone(selected);
        expect(readingDemandV18(selected)).toEqual({ ...selected, difficulty: "standard" });
        expect(selected).toEqual(snapshot);
      }
    }
  });
  it("covers all remaining length-report rows", () => {
    expect(lengthReview).toHaveLength(51);
    for (const id of lengthReview) expect(V18_READING_DISTRACTORS[id], id).toBeDefined();
  });
  it.each(Object.keys(V18_READING_DISTRACTORS))(
    "preserves protected text and the keyed answer for %s",
    (id) => {
      const source = sources.get(id);
      expect(source, id).toBeDefined();
      const correct = source!.choices[Number(source!.answer)]!;
      const wrong = source!.choices.filter((_, i) => i !== Number(source!.answer));
      for (const position of [0, 1, 2, 3]) {
        const choices = [...wrong];
        choices.splice(position, 0, correct);
        const before = readingDemandV17(
          readingDemandV15({
            ...source!,
            id: `realism-v18-test-pick-${id}`,
            choices,
            answer: String(position),
          }),
        );
        const snapshot = structuredClone(before),
          after = readingDemandV18(before);
        expect(before).toEqual(snapshot);
        expect({ ...after, choices: before.choices }).toEqual(before);
        expect(after.passage).toBe(source!.passage);
        expect(after.prompt).toBe(source!.prompt);
        expect(after.choices[position]).toBe(correct);
        expect(after.choices).toHaveLength(4);
        expect(new Set(after.choices.map((s) => s.trim().toLowerCase())).size).toBe(4);
        const lengths = after.choices.filter((_, i) => i !== position).map((s) => s.length);
        expect(correct.length).toBeLessThanOrEqual(1.08 * Math.max(...lengths));
        for (const length of lengths) {
          expect(length / correct.length).toBeGreaterThanOrEqual(1 / 1.08);
          expect(length / correct.length).toBeLessThanOrEqual(1.1);
        }
      }
    },
  );
  it.each([
    ["v18-reading-inference-6", "standard"],
    ["v18-reading-inference-12", "standard"],
    ["v18-reading-inference-13", "standard"],
    ["v18-reading-evidence-text-14", "advanced"],
    ["v18-reading-evidence-text-15", "advanced"],
    ["v18-reading-structure-16", "standard"],
    ["v18-reading-central-17", "standard"],
    ["v18-reading-cross-text-18", "standard"],
  ])("pins the second-pass label and option balance for %s", (id, difficulty) => {
    const q = V18_READING.find((q) => q.id === id);
    expect(q, id).toBeDefined();
    expect(q!.difficulty, id).toBe(difficulty);
    expect(q!.choices).toHaveLength(4);
    expect(new Set(q!.choices.map((s) => s.trim().toLowerCase())).size).toBe(4);
    const correct = q!.choices[Number(q!.answer)]!;
    for (const [index, choice] of q!.choices.entries())
      if (index !== Number(q!.answer))
        expect(correct.length, id).toBeLessThanOrEqual(1.08 * choice.length);
  });
  it("does not touch Math, numeric questions or unreviewed items", () => {
    const q = sources.get("v14-language-synthesis-59")!;
    expect(readingDemandV18({ ...q, section: "math" }).choices).toEqual(q.choices);
    expect(readingDemandV18({ ...q, input: "number" }).choices).toEqual(q.choices);
    expect(readingDemandV18({ ...q, id: "unreviewed" }).choices).toEqual(q.choices);
  });
});

const numeric = (s: string) => Number(s.replaceAll(",", "").replaceAll("−", "-"));
const answerOf = (q: ExamQuestion) =>
  numeric(q.input === "number" ? q.answer : q.choices[Number(q.answer)]!);
const families = [...V16_MATH, ...V17_MATH, ...V18_MATH];
describe("v18 Math review", () => {
  it("checks every area-change variant by enumerating feasible dimension changes", () => {
    const variants = buildMathVariants().filter((q) => q.id.startsWith("variant-math-area-rate-"));
    expect(variants).toHaveLength(160);
    for (const before of variants) {
      const snapshot = structuredClone(before);
      const [width, length] = before.prompt.match(/\d+/g)!.map(Number) as [number, number];
      const selected = { ...before, id: `realism-v18-test-pick-${before.id}` };
      const q = mathDemandV18(selected);
      const gain = Number(/new area is (\d+)/.exec(q.prompt)![1]);
      const widths = Array.from({ length: length - 1 }, (_, i) => i + 1)
        .filter((t) => (width + t) * (length - t) === width * length + gain)
        .map((t) => width + t);
      expect(widths).toHaveLength(2);
      expect(answerOf(q)).toBe(Math.max(...widths));
      expect(mathDemandV18(selected, false)).toBe(selected);
      expect(before).toEqual(snapshot);
      if (q.input === "choice") {
        const options = q.choices.map(numeric);
        expect(new Set(options).size).toBe(4);
        expect(options.every(Number.isInteger)).toBe(true);
        expect(answerOf(q)).toBeGreaterThan(Math.min(...options));
        expect(answerOf(q)).toBeLessThan(Math.max(...options));
      }
    }
  });
  it("distinguishes parallel inconsistent systems from coincident lines for every answer position", () => {
    const f = SHAPE_FAMILIES.find((f) => f.id === "no-solution-system")!;
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    for (const typed of [true, false])
      for (let seed = 1; seed <= 100; seed++) {
        const before = shape.make(seed * 31, "advanced", typed)!;
        const snapshot = structuredClone(before);
        for (const position of typed ? [0] : [0, 1, 2, 3]) {
          const selected = typed ? before : { ...before, answer: String(position) };
          const q = mathDemandV18(selected);
          expect(q.prompt).not.toBe(before.prompt);
          expect(mathDemandV18(selected, false)).toBe(selected);
          const m =
            /system (\d+)x \+ (\d+)y = (\d+) and (\d+)x \+ \(n² − (\d+)n \+ (\d+)\)y = (\d+) \+ n − (\d+)/.exec(
              q.prompt,
            )!;
          expect(m).toBeTruthy();
          const [a, b, c, d, sum, constant, rhs, offset] = m.slice(1).map(Number) as [
            number,
            number,
            number,
            number,
            number,
            number,
            number,
            number,
          ];
          const inconsistent: number[] = [],
            coincident: number[] = [];
          for (let n = -100; n <= 100; n++) {
            const coefficient = n * n - sum * n + constant;
            if (a * coefficient === b * d) {
              if (a * (rhs + n - offset) === c * d) coincident.push(n);
              else inconsistent.push(n);
            }
          }
          expect(inconsistent).toEqual([answerOf(q)]);
          expect(coincident).toHaveLength(1);
          if (!typed) {
            expect(q.answer).toBe(String(position));
            const options = q.choices.map(numeric);
            expect(new Set(options).size).toBe(4);
            expect(options.every(Number.isInteger)).toBe(true);
            expect(options).toContain(coincident[0]);
            expect(answerOf(q)).toBeGreaterThan(Math.min(...options));
            expect(answerOf(q)).toBeLessThan(Math.max(...options));
          }
        }
        expect(before).toEqual(snapshot);
      }
  });
  it("uses error-derived infinite-system choices with options on both sides of the key", () => {
    const f = freshMultiStepFamilies().find((f) => f.id === "infinite-system-sum")!;
    const shape = familyShape("multi-infinite-system-sum", 0, "advanced", f.make);
    for (let seed = 1; seed <= 150; seed++) {
      const before = shape.make(seed * 31, "advanced", false)!;
      const [p, b, c, scaled] = before.prompt.match(/\d+/g)!.map(Number) as [
        number,
        number,
        number,
        number,
      ];
      const scale = scaled / b;
      for (const position of [0, 1, 2, 3]) {
        const correct = before.choices[Number(before.answer)]!;
        const choices = before.choices.filter((_, i) => i !== Number(before.answer));
        choices.splice(position, 0, correct);
        const selected = { ...before, choices, answer: String(position) };
        const q = mathDemandV18(selected);
        expect({ ...q, choices: selected.choices }).toEqual(selected);
        expect(answerOf(q)).toBe(scale * (p + c));
        expect(q.choices.filter((_, i) => i !== position).map(numeric)).toEqual([
          scale * p,
          scale * (p + b + c),
          p === c ? p : scale * c,
        ]);
        expect(new Set(q.choices).size).toBe(4);
        expect(q.choices.map(numeric).every(Number.isInteger)).toBe(true);
        expect(answerOf(q)).toBeGreaterThan(Math.min(...q.choices.map(numeric)));
        expect(answerOf(q)).toBeLessThan(Math.max(...q.choices.map(numeric)));
      }
    }
  });
  it("relabels routine ratio-linear and parallel-chord variants only after selection", () => {
    const variants = buildMathVariants().filter((q) =>
      /variant-math-(ratio-linear|parallel-chords)-/.test(q.id),
    );
    expect(variants.some((q) => q.id === "variant-math-ratio-linear-32")).toBe(true);
    for (const q of variants) {
      expect(q.difficulty).toBe("advanced");
      for (const moduleTwo of [true, false]) {
        const selected = { ...q, id: `realism-v18-test-pick-${q.id}` };
        expect(mathDemandV18(selected, moduleTwo)).toEqual({ ...selected, difficulty: "standard" });
        expect(mathDemandV18(q, moduleTwo)).toEqual({ ...q, difficulty: "standard" });
      }
      expect(q.difficulty).toBe("advanced");
    }
  });
  it("uses independently computed mistaken results for removed-value distractors", () => {
    const f = V17_MATH.find((f) => f.id === "v17-removed-value")!;
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    let checked = 0;
    for (let seed = 1; seed <= 150; seed++) {
      const before = shape.make(seed * 31, f.difficulty, false);
      if (!before) continue;
      const snapshot = structuredClone(before);
      const [n, mean, remaining, after, gap] = before.prompt.match(/\d+/g)!.map(Number);
      const totalRemoved = n! * mean! - remaining! * after!;
      const lower = (totalRemoved - gap!) / 2;
      for (const position of [0, 1, 2, 3]) {
        const choices = before.choices.filter((_, i) => i !== Number(before.answer));
        choices.splice(position, 0, String(lower));
        const selected = { ...before, choices, answer: String(position) };
        const q = mathDemandV18(selected);
        expect({ ...q, choices: selected.choices }).toEqual(selected);
        expect(q.choices[position]).toBe(String(lower));
        expect(q.choices.filter((_, i) => i !== position).map(numeric)).toEqual([
          lower + gap!,
          (mean! + after!) / 2,
          n! * mean! - (n! - 1) * after!,
        ]);
        expect(new Set(q.choices).size).toBe(4);
      }
      expect(before).toEqual(snapshot);
      checked++;
    }
    expect(checked).toBeGreaterThan(60);
  });
  it("reviews all 11 proposed Math labels and all 19 English labels", () => {
    // Both review passes covered the first 19 v18 reading questions; later ones await review.
    const reviewed = V18_READING.slice(0, 19);
    expect(V18_MATH).toHaveLength(11);
    expect(reviewed).toHaveLength(19);
    expect(V18_MATH.filter((f) => f.difficulty === "advanced").map((f) => f.id)).toEqual([
      "v18-two-shift-rate-table",
      "v18-table-exponential",
      "v18-parabola-from-graph",
    ]);
    expect(reviewed.filter((q) => q.difficulty === "advanced").map((q) => q.id)).toEqual([
      "v18-reading-structure-3",
      "v18-reading-inference-7",
      "v18-reading-evidence-text-9",
      "v18-reading-cross-text-10",
      "v18-reading-evidence-text-14",
      "v18-reading-evidence-text-15",
    ]);
  });
  it("relabels cups only in v18 and in either Math module", () => {
    const f = V17_MATH.find((f) => f.id === "v17-cups-into-tank")!;
    expect(f.difficulty).toBe("advanced");
    const q = familyShape(f.id, f.domain, f.difficulty, f.make).make(31, "advanced", false)!;
    expect(q).toBeDefined();
    for (const moduleTwo of [true, false])
      expect(mathDemandV18(q, moduleTwo)).toEqual({ ...q, difficulty: "standard" });
  });
  it.each(V18_MATH_STRENGTHENED)("independently checks answers and option balance for %s", (id) => {
    const f = families.find((f) => f.id === id)!;
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    for (const typed of [false, true]) {
      let checked = 0;
      for (let seed = 1; seed <= 150; seed++) {
        const before = shape.make(seed * 31, f.difficulty, typed);
        if (!before) continue;
        const q = mathDemandV18(before),
          right = answerOf(q);
        expect(q.prompt).not.toBe(before.prompt);
        if (id.startsWith("v18-")) expect(mathDemandV18(before, false)).toEqual(q);
        else {
          expect(mathDemandV18(before, false)).toBe(before);
          const selected = { ...before, id: `realism-v18-module1-${before.id}` };
          expect(mathDemandV18(selected, false)).toBe(selected);
        }
        checked++;
        const nums = q.prompt.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
        if (id === "v18-two-shift-rate-table" && q.figure?.kind === "table") {
          const [day, night] = q.figure.rows;
          const h = Number(day!.values[0]),
            made = Number(day!.values[1]);
          const nightRate = Number(night!.values[1]) / Number(night!.values[0]);
          expect(made + (right - h) * 0.8 * nightRate).toBeCloseTo(nums[0]!);
          expect(right).toBeGreaterThan(h);
        } else if (id === "v18-table-exponential" && q.figure?.kind === "table") {
          const [first, second] = q.figure.rows;
          const initial = Number(first!.values[0]),
            interval = Number(second!.label);
          const ratio = Number(second!.values[0]) / initial;
          const target = nums.at(-1)!;
          expect(initial * ratio ** (right / interval - 1)).toBe(target);
          expect(initial * ratio ** (right / interval - 2)).toBeLessThan(target);
          expect(right).toBeGreaterThan(2 * interval);
        } else if (id === "v18-parabola-from-graph" && q.figure?.kind === "coordinate") {
          const [[h, k], [x, y]] = q.figure.dots! as [[number, number], [number, number]];
          const a = (y - k) / (x - h) ** 2;
          const [shift, up, target] = nums as [number, number, number];
          // Product of roots from the constant and leading coefficients, independent of factoring.
          expect(right).toBeCloseTo((a * (shift - h) ** 2 + k + up - target) / a);
        } else if (id === "v16-diameter-chord-triangle") {
          const [area, a, b] = nums as [number, number, number];
          const scaleSquared = (2 * area) / (a * b);
          expect(right ** 2).toBeCloseTo(((a * a + b * b) * scaleSquared) / 4);
        } else {
          const chord = nums[0]!;
          const radius = chord / (2 * Math.sin(Math.PI / 6));
          expect(right).toBeCloseTo((radius + 3) ** 2 - radius ** 2);
        }
        expect(Number.isInteger(right)).toBe(true);
        if (q.input === "choice") {
          const options = q.choices.map(numeric);
          expect(new Set(options).size).toBe(4);
          expect(options.every(Number.isInteger)).toBe(true);
          expect(right).toBeGreaterThan(Math.min(...options));
          expect(right).toBeLessThan(Math.max(...options));
        }
      }
      expect(checked).toBeGreaterThan(60);
    }
  });
});

describe("v18 sittings", { timeout: 900000 }, () => {
  it("regenerates and grades numbered, adaptive and fresh exams on both paths", () => {
    for (const make of [
      () => createFreeExam("full", 47, 0),
      () => createAdaptiveExam("full", 16, 0),
      () => createFreshExam(16, 0),
    ])
      for (const strong of [true, false]) {
        let exam = prepareRealisticExam(make(), 18);
        while (exam.stage < 5) {
          for (const q of exam.modules[exam.stage] ?? [])
            exam.answers[q.id] = !strong && [0, 3].includes(exam.stage) ? "wrong" : q.answer;
          exam = advanceExam(exam, 0);
        }
        const questions = examQuestions(exam);
        expect(questions).toHaveLength(98);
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
          gradeCreditExam({ ...payload, answers: { ...exam.answers, [last.id]: "wrong" } }).correct,
        ).toBe(correct - 1);
      }
  });
});
