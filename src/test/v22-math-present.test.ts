import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { fixPresentationV22 } from "@/lib/v22-math-present";
import { addFigureV22 } from "@/lib/v22-math-figures";
import { mathTaskTagsV22, mathWordingV22, numericValueV22 } from "@/lib/v22-math";
import { ExamFigureView } from "@/components/ExamFigureView";

const item = (over: Partial<ExamQuestion>): ExamQuestion =>
  ({
    id: "t",
    section: "math",
    skill: "Advanced Math",
    input: "choice",
    prompt: "",
    passage: "",
    choices: [],
    answer: "0",
    explanation: "",
    difficulty: "advanced",
    ...over,
  }) as ExamQuestion;
const value = (c: string) => numericValueV22(c)!;
const key = (q: ExamQuestion) => value(q.choices[Number(q.answer)]!);
function wellFormed(q: ExamQuestion) {
  const values = q.choices.map(value);
  expect(values.every(Number.isFinite), q.choices.join("|")).toBe(true);
  expect(new Set(values).size).toBe(4);
  expect([...values].sort((a, b) => a - b)).toEqual(values);
}
const frac = (top: number, bottom: number) => {
  const g = (a: number, b: number): number => (b === 0 ? Math.abs(a) : g(b, a % b));
  const d = g(top, bottom);
  const [p, q] = [top / d, bottom / d];
  const s = (n: number) => (n < 0 ? `−${-n}` : String(n));
  return q === 1 ? s(p) : `${s(p)}/${q}`;
};

describe("v22 round 4: composition", () => {
  it("replaces the identity with g(f(t)) = N over the whole generator range", () => {
    let checked = 0;
    let composed = 0;
    for (let a = 2; a <= 9; a++)
      for (let b = 2; b <= 4; b++)
        for (let c = 2; c <= 5; c++)
          for (let d = 1; d <= 7; d++) {
            const top = a * (c - 1) - d * (b - 1);
            const q = item({
              id: "realism-v22-3-20-pick-satfam~v13-order-of-functions~1",
              prompt: `Let f(x) = (x + ${a})/${b} and g(x) = ${c}x − ${d}. For every real number x,\ng(f(x)) = f(g(x)) + k, where k is a constant. What is the value of k?`,
              choices: [frac(top, b), "100", "101", "102"],
            });
            const out = fixPresentationV22(q);
            expect(out.prompt).not.toContain("+ k");
            expect(out.difficulty).toBe("advanced");
            wellFormed(out);
            // Round 6: f(g(t)) when it and f(t) are whole numbers.
            const both = /If g\(f\(t\)\) = (\d+), what is the value of f\(g\(t\)\)\?$/.exec(
              out.prompt,
            );
            if (both) {
              const N = Number(both[1]);
              const inner = (N + d) / c;
              const t = b * inner - a;
              const gt = c * t - d;
              expect(key(out)).toBe((gt + a) / b);
              for (const v of out.choices.map(value))
                if (v !== key(out)) expect([t, inner, gt]).toContain(v);
              expect(out.explanation).toMatch(/is g\(t\)/);
              composed++;
              checked++;
              continue;
            }
            const outer = /If g\(f\(t\)\) = (\d+), what is the value of g\(t\)\?$/.exec(out.prompt);
            if (outer) {
              const N = Number(outer[1]);
              const inner = (N + d) / c;
              const t = b * inner - a;
              expect(key(out)).toBe(c * t - d);
              for (const v of out.choices.map(value))
                if (v !== key(out)) expect([t, inner, N]).toContain(v);
              composed++;
              checked++;
              continue;
            }
            const m = /If g\(f\(t\)\) = (\d+), what is the value of t\?$/.exec(out.prompt)!;
            const t = key(out);
            expect(c * ((t + a) / b) - d).toBe(Number(m[1]));
            // Every wrong choice is a named mistake, never a key + 1 filler.
            const inner = (t + a) / b;
            const named = [inner, (b * Number(m[1]) + d - a) / c, inner - a, t + a];
            for (const v of out.choices.map(value))
              if (v !== t) expect(named.some((n) => Math.abs(n - v) < 1e-9)).toBe(true);
            checked++;
          }
    expect(checked).toBe(8 * 3 * 4 * 7);
    expect(composed / checked).toBeGreaterThan(0.9);
  });

  it("leaves a mismatched key alone", () => {
    const q = item({
      id: "x-v13-order-of-functions-1",
      prompt:
        "Let f(x) = (x + 6)/3 and g(x) = 2x − 2. For every real number x, g(f(x)) = f(g(x)) + k, where k is a constant. What is the value of k?",
      choices: ["5/3", "1", "2", "3"],
    });
    expect(fixPresentationV22(q)).toBe(q);
  });
});

describe("v22 round 4: wording", () => {
  it("asks for b + c instead of 'the y-intercept plus the coefficient'", () => {
    for (const [A, B, C, D] of [
      [3, 1, 3, 9],
      [4, 6, 1, 4],
      [5, 9, 2, 10],
    ] as const) {
      const sum = A * C - B - D - B * C;
      const q = item({
        input: "number",
        prompt: `The function h is defined by h(x) = (${A}x − ${B})(x + ${C}) − ${D}x. What is the y-intercept of the graph of y = h(x) plus the coefficient of x in h(x)?`,
        answer: String(sum),
      });
      const out = fixPresentationV22(q);
      expect(out.prompt).toContain("ax² + bx + c");
      expect(out.prompt).toContain("value of b + c?");
      expect(out.prompt).not.toMatch(/y-intercept|plus the coefficient/);
      expect(out.answer).toBe(String(sum));
    }
  });

  it("asks for b, not 100b, with named mistakes", () => {
    for (const p of [5, 10, 14, 16, 25]) {
      const q = item({
        prompt: `A function of the form f(t) = 500(b^t) models a quantity that increases by ${p}% each year, where b is a positive constant and t is the number of years. What is the value of 100b?`,
        choices: [String(p), String(100 - p), String(100 + p), "117"],
        answer: "2",
      });
      const out = fixPresentationV22(q);
      expect(out.prompt).toMatch(/What is the value of b\?$/);
      expect(key(out)).toBeCloseTo(1 + p / 100);
      expect(out.choices).toEqual(
        [p / 100, 1 - p / 100, 1 + p / 100, p]
          .sort((a, b) => a - b)
          .map((v) => String(Number(v.toFixed(4)))),
      );
      wellFormed(out);
      const spr = fixPresentationV22({
        ...q,
        input: "number",
        choices: [],
        answer: String(100 + p),
      });
      expect(Number(spr.answer)).toBeCloseTo(1 + p / 100);
    }
  });

  it("defines t in the rescaled exponential model", () => {
    const q = item({
      prompt:
        "A quantity follows Q(h) = 35 · 49^(h/6), where h is measured in hours. When time is measured in units of 3 hours, the model is Q = 35 · k^t, where k is a constant. What is the value of k?",
      choices: ["7", "8", "14", "49"],
    });
    const out = fixPresentationV22(q);
    expect(out.prompt).toContain("where t is the number of 3-hour periods and k is a constant.");
    expect(out.choices).toEqual(q.choices);
    expect(out.answer).toBe("0");
  });
});

describe("v22 round 4: distractors", () => {
  it("cube: a filler becomes the side length", () => {
    const q = item({
      prompt:
        "The total surface area of a cube is 216 square inches. What is the volume of the cube, in cubic inches?",
      choices: ["36", "37", "216", "432"],
      answer: "2",
    });
    const out = fixPresentationV22(q);
    expect(out.choices).toEqual(["6", "36", "216", "432"]);
    expect(key(out)).toBe(216);
    const fine = {
      ...q,
      prompt: q.prompt.replace("216", "150"),
      choices: ["25", "30", "125", "250"],
    };
    expect(fixPresentationV22(fine)).toBe(fine);
  });

  it("30-60-90: 6s² becomes the longer leg 3s√3", () => {
    for (let s = 2; s <= 8; s++) {
      const q = item({
        prompt: `An equilateral triangle has side length ${2 * s}√3. Its altitude is also the shorter leg of a second right triangle whose acute angles measure 30° and 60°. What is the hypotenuse length of the second triangle?`,
        choices: [String(3 * s), String(4 * s), String(6 * s), String(6 * s * s)].sort(
          (a, b) => Number(a) - Number(b),
        ),
      });
      q.answer = String(q.choices.indexOf(String(6 * s)));
      const out = mathWordingV22(q);
      expect(out.choices).toContain(`${3 * s}√3`);
      expect(out.choices).not.toContain(String(6 * s * s));
      expect(key(out)).toBe(6 * s);
      wellFormed(out);
    }
  });

  it("midpoint line: midpoint y + 3 becomes the segment's own slope", () => {
    const q = item({
      prompt:
        "A line in the xy-plane passes through (0, 0) and through the midpoint of the segment with endpoints (3, 14) and (5, 18). What is the slope of the line?",
      choices: ["4", "5", "6", "19"],
    });
    const out = fixPresentationV22(q);
    expect(out.choices).toEqual(["2", "4", "5", "6"]);
    expect(key(out)).toBe(4);
    // When the segment slope equals the key, the midpoint's y-coordinate is used.
    const clash = item({
      prompt:
        "A line with x-intercept (0, 0) passes through the midpoint of the segment with endpoints (2, 8) and (6, 24). What is the slope of the line?",
      choices: ["4", "5", "6", "19"],
    });
    expect(fixPresentationV22(clash).choices).toEqual(["4", "5", "6", "16"]);
  });
});

describe("v22 round 4: figures", () => {
  const markup = (q: ExamQuestion) =>
    renderToStaticMarkup(createElement(ExamFigureView, { figure: q.figure! }));

  it("draws DE parallel to BC at the given ratio, letters only", () => {
    const q = addFigureV22(
      item({
        prompt:
          "Triangle ABC has an area of 189 square units. Point D lies on AB and point E lies on AC so that DE is parallel to BC and AD/AB = 2/3. What is the area of quadrilateral DBCE, in square units?",
        choices: ["63", "64", "84", "105"],
        answer: "3",
      }),
    );
    expect(q.figure).toEqual({ kind: "triangle-parallel", ratio: 2 / 3 });
    const svg = markup(q);
    expect(svg).toContain("Figure not drawn to scale.");
    for (const n of ["189", "84", "105"]) expect(svg).not.toContain(`>${n}<`);
  });

  it("draws the linked triangles without the altitude or hypotenuse", () => {
    const q = addFigureV22(
      item({
        prompt:
          "An equilateral triangle has side length 16√3. Its altitude is also the shorter leg of a second right triangle whose acute angles measure 30° and 60°. What is the hypotenuse length of the second triangle?",
      }),
    );
    expect(q.figure).toEqual({ kind: "linked-triangles", side: "16√3" });
    const svg = markup(q);
    expect(svg).toContain("30°");
    expect(svg).toContain("60°");
    expect(svg).toContain("Figure not drawn to scale.");
    expect(svg).not.toMatch(/>(24|48)</);
  });

  it("drops the decorative circle on the two-point circle item", () => {
    const q = item({
      prompt:
        "A circle has center (h, 3) and passes through (16, 19) and (−8, 19). Its area is cπ square units. What is the value of c?",
      figure: { kind: "circle", radius: "r" },
    });
    expect(addFigureV22(q).figure).toBeUndefined();
    const other = item({
      prompt: "A circle has radius r.",
      figure: { kind: "circle", radius: "r" },
    });
    expect(addFigureV22(other)).toBe(other);
  });
});

describe("v22 round 4: one idea per sitting", () => {
  it("tags the repeated ideas", () => {
    const tags = (p: string) => mathTaskTagsV22(p);
    expect(
      tags(
        "A parabola in the xy-plane crosses the x-axis at x = −3 and x = 7. What is the x-coordinate of its vertex?",
      ),
    ).toContain("parabola-symmetry");
    expect(
      tags(
        "A quadratic function f has a leading coefficient of 2 and satisfies f(−3) = f(8) = 59. What is the value of f(0)?",
      ),
    ).toContain("parabola-symmetry");
    expect(
      tags(
        "The ball is 41 meters high at t = 1 and 66 meters high at t = 2. At what other time t, in seconds, is the ball 41 meters high?",
      ),
    ).toContain("parabola-symmetry");
    expect(
      tags(
        "The roots of x² − 12x + 27 = 0 are r and s. A second quadratic has roots r + 2 and s + 2.",
      ),
    ).toContain("quadratic-root-relation");
    expect(
      tags(
        "x^2 − 12x + k = 0\nIn the given equation, k is a constant. One solution to the given equation is 4 greater than the other.",
      ),
    ).toContain("quadratic-root-relation");
    expect(
      tags(
        "The perimeter P of a rectangle with length L and width W is given by the formula P = 2L + 2W.",
      ),
    ).toContain("rectangle-perimeter");
    expect(tags("A rectangular garden has a perimeter of 84 feet.")).toContain(
      "rectangle-perimeter",
    );
    expect(tags("How many integers x satisfy the inequality x² − 2x − 15 < 0?")).toContain(
      "integer-count",
    );
    expect(tags("How many integer values of k are possible?")).toContain("integer-count");
    expect(tags("What is the value of g(f(2))?")).toEqual(["composition"]);
    expect(tags("For every real number x, g(f(x)) = f(g(x)) + k.")).toEqual(["composition"]);
    expect(tags("An increasing linear function f satisfies f(f(0)) = 20.")).toEqual([
      "composition",
    ]);
    expect(tags("What is the value of 2x + 3?")).toEqual([]);
  });

  it("60 sittings: no idea twice, and none of the old wording survives", () => {
    const ideas = [
      "parabola-symmetry",
      "quadratic-root-relation",
      "rectangle-perimeter",
      "integer-count",
      "composition",
    ];
    let pairs = 0;
    for (let n = 1; n <= 30; n++)
      for (const strong of [true, false]) {
        const make = strong ? createFreshExam : (k: number) => createAdaptiveExam("full", k, 0);
        let exam = prepareRealisticExam(
          (make as (k: number, t?: number) => ReturnType<typeof createFreshExam>)(n, 0),
          22,
        );
        const qs: ExamQuestion[] = [];
        for (let g = 0; exam.stage < 5 && g < 10; g++) {
          const m = exam.modules[exam.stage] ?? [];
          if (exam.stage >= 3) qs.push(...m);
          for (const q of m) exam.answers[q.id] = !strong && exam.stage === 3 ? "x" : q.answer;
          exam = advanceExam(exam, 0);
        }
        for (const idea of ideas) {
          const hits = qs.filter((q) => mathTaskTagsV22(q.prompt).includes(idea)).length;
          pairs += Math.max(0, hits - 1);
        }
        for (const q of qs) {
          expect(q.prompt).not.toMatch(
            /f\(g\(x\)\) \+ k|value of 100b|y = h\(x\) plus|units of \d+ hours, the model/,
          );
          if (/surface area of a cube/.test(q.prompt)) expect(q.choices).not.toContain("37");
          if (/second right triangle/.test(q.prompt)) expect(q.choices).not.toContain("384");
          if (/^A circle has center \(h,/.test(q.prompt)) expect(q.figure).toBeUndefined();
        }
      }
    // Before round 4 the same 60 sittings had 25 such pairs (6 + 2 + 11 + 6); composition pairs
    // were in 6 sittings before the composition tag.
    expect(pairs).toBe(0);
  }, 900000);
});
