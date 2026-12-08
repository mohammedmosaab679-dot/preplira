import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { mathShapeKey } from "@/lib/math-shapes";
import { mathTaskTagsV22, mathWordingV22 } from "@/lib/v22-math";

const item = (over: Partial<ExamQuestion>): ExamQuestion =>
  ({
    id: "t",
    section: "math",
    input: "number",
    prompt: "",
    passage: "",
    choices: [],
    answer: "1",
    explanation: "",
    ...over,
  }) as ExamQuestion;

describe("v22 task tags", () => {
  it("tags same-task word problems alike", () => {
    const a =
      "A freight elevator can carry at most 570 kilograms. Each crate weighs 41 kilograms. What is the greatest number of crates?";
    const b =
      "A delivery van can carry at most 958 kilograms. Each additional box weighs 28 kilograms. What is the maximum number of boxes?";
    expect(mathTaskTagsV22(a)).toContain("capacity-limit");
    expect(mathTaskTagsV22(b)).toContain("capacity-limit");
  });
  it("tags other tasks", () => {
    expect(mathTaskTagsV22("A tutor earns $16 per hour plus a weekly bonus of $20.")).toContain(
      "fee-plus-rate",
    );
    expect(
      mathTaskTagsV22("Two candles burn. How tall are they when their heights are equal?"),
    ).toContain("two-rates-meet");
    expect(mathTaskTagsV22("Its mass is halved every 2 hours.")).toContain("exponential-step");
    expect(
      mathTaskTagsV22("A population is multiplied by the same positive factor each year."),
    ).toContain("exponential-step");
  });
  it("tags the structures found twice in one sitting", () => {
    const pairs: [string, string, string][] = [
      [
        "box-volume",
        "A box has a square base with sides of length x inches. The volume of the box is 144 cubic inches.",
        "An open box is made by cutting squares from a sheet. The volume of the box is 676 cubic inches.",
      ],
      [
        "root-distance",
        "The graph of y = x³ − 7x² intersects y = 3 at three points. What is the positive difference between the x-coordinates?",
        "The graph of y = (x − 2)⁴ − 65(x − 2)² + 784 crosses the x-axis. What is the distance between the two points?",
      ],
      [
        "least-count",
        "What is the least number of visits for which the first service costs less?",
        "What is the least number of attendees for which the profit is positive?",
      ],
      [
        "table-linear-predict",
        "The table shows the pages a copier has printed. The copier prints at a constant rate.",
        "The table shows three values of a linear function g.",
      ],
    ];
    for (const [tag, a, b] of pairs) {
      expect(mathTaskTagsV22(a)).toContain(tag);
      expect(mathTaskTagsV22(b)).toContain(tag);
    }
  });
  it("leaves plain algebra untagged", () => {
    expect(mathTaskTagsV22("What is the value of x if 3x + 5 = 20?")).toEqual([]);
  });
});

describe("v22 wording", () => {
  it("uses an before numbers that begin with a vowel sound", () => {
    const q = {
      id: "x",
      section: "math",
      skill: "Algebra",
      passage: "",
      prompt: "A 89-centimeter wire and a 18-inch rod and a 9-foot pole.",
      choices: [],
      answer: "1",
      explanation: "",
      difficulty: "standard",
      input: "number",
    } as ExamQuestion;
    expect(mathWordingV22(q).prompt).toBe(
      "An 89-centimeter wire and an 18-inch rod and a 9-foot pole.",
    );
  });
  it("removes a duplicate constant declaration", () => {
    const q = item({
      prompt:
        "For a constant k, x = 14 solves √(x + 22) = x − k, where k is a constant. What is the other solution?",
    });
    expect(mathWordingV22(q).prompt).toBe(
      "For a constant k, x = 14 solves √(x + 22) = x − k. What is the other solution?",
    );
    const q2 = item({ prompt: "Here m is a constant. If 2m = x, where m is a constant, find x." });
    expect(mathWordingV22(q2).prompt).toBe("Here m is a constant. If 2m = x, find x.");
  });
  it("keeps a first declaration", () => {
    const q = item({ prompt: "x² = k, where k is a constant. What is k?" });
    expect(mathWordingV22(q)).toBe(q);
  });
  it("joins a mid-sentence relation", () => {
    const a = item({
      prompt: "Point D is chosen so that DE is parallel to BC and\nAD/AB = 1/5.\nWhat is the area?",
    });
    expect(mathWordingV22(a).prompt).toBe(
      "Point D is chosen so that DE is parallel to BC and AD/AB = 1/5. What is the area?",
    );
    const b = item({
      prompt: "The scatterplot includes the line\ny = x + 2.\nA residual is the difference.",
    });
    expect(mathWordingV22(b).prompt).toBe(
      "The scatterplot includes the line y = x + 2. A residual is the difference.",
    );
  });
  it("keeps SAT-style leading displays and sentence-final lines", () => {
    const a = item({ prompt: "x² − 12x + k = 0\nIn the given equation, k is a constant." });
    expect(mathWordingV22(a)).toBe(a);
    const b = item({ prompt: "Consider the line.\ny = x + 2\nWhat is the slope?" });
    expect(mathWordingV22(b)).toBe(b);
    const c = item({ prompt: "x + y = 3\n2x − y = 4\n\nIn the given system, what is x?" });
    expect(mathWordingV22(c)).toBe(c);
  });
  it("sorts numeric choices and moves the key", () => {
    const q = item({ input: "choice", choices: ["4π/3", "2π/3", "16π", "8π/3"], answer: "0" });
    const r = mathWordingV22(q);
    expect(r.choices).toEqual(["2π/3", "4π/3", "8π/3", "16π"]);
    expect(r.answer).toBe("1");
    const f = mathWordingV22(
      item({ input: "choice", choices: ["3/4", "−1/2", "2", "0.6"], answer: "0" }),
    );
    expect(f.choices).toEqual(["−1/2", "0.6", "3/4", "2"]);
    expect(f.answer).toBe("2");
    const s = mathWordingV22(
      item({ input: "choice", choices: ["2√3", "3", "√2", "4"], answer: "0" }),
    );
    expect(s.choices).toEqual(["√2", "3", "2√3", "4"]);
    expect(s.answer).toBe("2");
  });
  it("leaves unparsable, sorted and non-math items alone", () => {
    const a = item({ input: "choice", choices: ["x + 1", "2", "3", "4"], answer: "0" });
    expect(mathWordingV22(a)).toBe(a);
    const b = item({ input: "choice", choices: ["1", "2", "3", "4"], answer: "2" });
    expect(mathWordingV22(b)).toBe(b);
    const c = item({
      input: "choice",
      choices: ["4", "3", "2", "1"],
      answer: "0",
      choiceFigures: [] as never,
    });
    expect(mathWordingV22(c)).toBe(c);
    const d = item({ section: "reading" as never, input: "choice", choices: ["4", "3", "2", "1"] });
    expect(mathWordingV22(d)).toBe(d);
  });
});

function measure(version: 21 | 22) {
  let pairs = 0,
    sittings = 0;
  for (let n = 1; n <= 30; n++)
    for (const strong of [true, false]) {
      const make = strong ? createFreshExam : (k: number) => createAdaptiveExam("full", k, 0);
      let exam = prepareRealisticExam(
        (make as (k: number, t?: number) => ReturnType<typeof createFreshExam>)(n, 0),
        version,
      );
      const qs: ExamQuestion[] = [];
      let g = 0;
      while (exam.stage < 5 && g++ < 10) {
        const m = exam.modules[exam.stage] ?? [];
        if (exam.stage >= 3) {
          expect(m.length).toBe(22);
          qs.push(...m);
        }
        for (const q of m) exam.answers[q.id] = !strong && exam.stage === 3 ? "x" : q.answer;
        exam = advanceExam(exam, 0);
      }
      sittings++;
      const seen = new Map<string, ExamQuestion>();
      for (const q of qs)
        for (const t of mathTaskTagsV22(q.prompt)) {
          const o = seen.get(t);
          if (o && mathShapeKey(o) !== mathShapeKey(q)) pairs++;
          seen.set(t, q);
        }
    }
  return { pairs, sittings, perSitting: pairs / sittings };
}

it("v22 keeps same-task pairs rare and modules full", () => {
  const v21 = measure(21);
  const v22 = measure(22);
  console.log(
    `same-tag pairs per sitting: v21 ${v21.perSitting.toFixed(3)}, v22 ${v22.perSitting.toFixed(3)} (${v22.sittings} sittings)`,
  );
  expect(
    v22.perSitting,
    `v21 ${v21.perSitting.toFixed(3)} v22 ${v22.perSitting.toFixed(3)}`,
  ).toBeLessThanOrEqual(0.05);
  expect(v21.perSitting).toBeGreaterThanOrEqual(0);
}, 900000);

describe("v22 round 2 notation fixes", () => {
  it("uses an before 80°, 18% and 89-", () => {
    const p = (prompt: string) => mathWordingV22(item({ prompt })).prompt;
    expect(p("Two rays form a 80° angle.")).toBe("Two rays form an 80° angle.");
    expect(p("Mix it with a 18% acid solution.")).toBe("Mix it with an 18% acid solution.");
    expect(p("A 89-centimeter wire is cut.")).toBe("An 89-centimeter wire is cut.");
    expect(p("A 9-centimeter wire is cut.")).toBe("A 9-centimeter wire is cut.");
  });
  it("cleans double signs and caret exponents in prompt, choices and explanation", () => {
    const q = mathWordingV22(
      item({
        input: "choice",
        prompt: "(x^5)^2/x^3 is equivalent to x^n. What is n?",
        choices: ["6g + −10", "6g − −10", "x^2", "7"],
        answer: "1",
        explanation: "g(x) = (x − 2)² + −1",
      }),
    );
    expect(q.prompt).toBe("(x⁵)²/x³ is equivalent to xⁿ. What is n?");
    expect(q.explanation).toBe("g(x) = (x − 2)² − 1");
    expect(q.choices).toContain("6g + 10");
    expect(q.choices).toContain("6g − 10");
    expect(q.choices).toContain("x²");
  });
  it("drops 'to the nearest tenth' only when every choice is a whole number", () => {
    const whole = mathWordingV22(
      item({
        input: "choice",
        prompt: "What is the measure, in degrees, of angle DFG, to the nearest tenth?",
        choices: ["30", "40", "50", "60"],
        answer: "0",
      }),
    );
    expect(whole.prompt).toBe("What is the measure, in degrees, of angle DFG?");
    const tenth = mathWordingV22(
      item({
        input: "choice",
        prompt: "What is x, to the nearest tenth?",
        choices: ["1.2", "2.4", "3", "4"],
        answer: "0",
      }),
    );
    expect(tenth.prompt).toBe("What is x, to the nearest tenth?");
  });
});
