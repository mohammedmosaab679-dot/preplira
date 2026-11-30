import { expect, it } from "vitest";
import { V9_MATH, demandShapeV9 } from "@/lib/v9-math";
import { familyShape } from "@/lib/math-shapes";
import {
  advanceExam,
  createFreeExam,
  createAdaptiveSectionExam,
  prepareRealisticExam,
  examQuestions,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";
import type { FamilyDraft } from "@/lib/sat-style-math-families";
const numbers = (s: string) => (s.match(/\d+(?:\.\d+)?/g) || []).map(Number);
const val = (s: string) => {
  const [a, b] = s.replace(/−/g, "-").split("/").map(Number);
  return a! / (b ?? 1);
};
function solve(id: string, q: FamilyDraft): number {
  const n = numbers(q.prompt);
  switch (id) {
    case "v9-absolute-sum-product": {
      const [a, b, k] = n;
      const roots = [];
      for (let x = -100; x <= 100; x++)
        if (Math.abs(x - a!) + Math.abs(x - b!) === k) roots.push(x);
      expect(roots).toHaveLength(2);
      return roots[0]! * roots[1]!;
    }
    case "v9-positive-system-parameter": {
      const [a, b, c] = n;
      let count = 0;
      for (let k = 1; k < 1000; k++) {
        const x = (b! * k - c!) / (b! - a!),
          y = k - x;
        if (x > 0 && y > 0) count++;
      }
      return count;
    }
    case "v9-affine-addition-identity": {
      const [c, p, q0] = n;
      const value = Number(/f\(\d+\) = ([−-]?\d+)/.exec(q.prompt)![1]!.replace("−", "-"));
      return -((value + c!) / p!) * p! - c!;
    }
    case "v9-two-budget-bounds": {
      const [total, a, c, b, d, budget, space] = n;
      let count = 0;
      for (let l = 0; l <= total!; l++)
        if (a! * (total! - l) + b! * l <= budget! && c! * (total! - l) + d! * l <= space!) count++;
      return count;
    }
    case "v9-profit-discount-integer": {
      const [fixed, cost, price, discount, target] = n;
      for (let k = 0; k < 500; k++)
        if (k * price! * (1 - discount! / 100) - fixed! - cost! * k > target!) return k;
      return NaN;
    }
    case "v9-asymmetric-tolerance": {
      const m = /\|2x − (\d+)\| ≤ (\d+) and x ≥ (\d+)/.exec(q.prompt)!;
      const upper = (Number(m[1]) + Number(m[2])) / 2,
        lower = Math.max((Number(m[1]) - Number(m[2])) / 2, Number(m[3]));
      return upper + lower + (upper - lower);
    }
    case "v9-quadratic-table-difference": {
      if (q.figure?.kind !== "table") return NaN;
      const rows = q.figure.rows,
        h = Number(rows[1]!.label),
        y0 = Number(rows[0]!.values[0]),
        y1 = Number(rows[1]!.values[0]),
        y2 = Number(rows[2]!.values[0]),
        a = (y2 - 2 * y1 + y0) / (2 * h * h),
        b = (y1 - y0 - a * h * h) / h;
      const [u, v] = [...q.prompt.matchAll(/f\((\d+)\)/g)].map((m) => Number(m[1]));
      return a! * (u! * u! - v! * v!) + b * (u! - v!);
    }
    case "v9-remainder-two-values": {
      const [a, b, q0, x, fx, y, fy, z] = n,
        m = (fy! - fx!) / (y! - x!),
        c = fx! - m * x!;
      return (z! - a!) * (z! - b!) * (z! + q0!) + m * z! + c;
    }
    case "v9-extraneous-parameter": {
      const [x, a] = n,
        k = x! - Math.sqrt(x! + a!);
      return 2 * k + 1 - x!;
    }
    case "v9-root-ratio-constant": {
      const [a, b, , p, r] = n,
        u = b! / a! / (p! + r!);
      return a! * p! * r! * u * u;
    }
    case "v9-exponential-three-time": {
      const match = /f\(0\) = (\d+), f\((\d+)\) = (\d+), and f\((\d+)\) = (\d+)/.exec(q.prompt)!;
      const y0 = Number(match[1]),
        y1 = Number(match[3]),
        y2 = Number(match[5]),
        b = (y2 - y1) / (y1 - y0),
        a = (y1 - y0) / (b - 1);
      return a * b ** 3;
    }
    case "v9-quadratic-minimum-bound": {
      const [a, b, c] = n;
      return c! - (b! * b!) / (4 * a!);
    }
    case "v9-cubic-coefficient-condition": {
      const [s, k, a] = n;
      return (k! - a! ** 3 + s! * a! * a!) / a! + k! / a!;
    }
    case "v9-line-quadratic-two-positive": {
      const [a, b] = n;
      let count = 0;
      for (let k = 1; k < 1000; k++) if (b! * b! - 4 * a! * k > 0 && b! / a! > 0) count++;
      return count;
    }
    case "v9-frequency-mean-median": {
      const m = /contains (\d+) values and has mean ([\d/]+)/.exec(q.prompt)!,
        total = Number(m[1]),
        mean = val(m[2]!);
      if (q.figure?.kind !== "table") return NaN;
      const rows = q.figure.rows,
        known = rows.slice(0, 2).reduce((s, r) => s + Number(r.values[0]), 0);
      for (let p = 0; p <= total - known; p++) {
        const freqs = [
          Number(rows[0]!.values[0]),
          Number(rows[1]!.values[0]),
          p,
          total - known - p,
        ];
        const values = rows.flatMap((r, i) => Array<number>(freqs[i]!).fill(Number(r.label)));
        if (Math.abs(values.reduce((a, b) => a + b, 0) / total - mean) < 1e-9)
          return (values[total / 2 - 1]! + values[total / 2]!) / 2;
      }
      return NaN;
    }
    case "v9-conditional-reverse-count": {
      const a = Number([...q.prompt.matchAll(/1\/(\d+)/g)][0]![1]),
        b = Number([...q.prompt.matchAll(/1\/(\d+)/g)][1]![1]),
        t = n[n.length - 1]!;
      const morning = t! / (1 / a! + 2 / b!);
      return 3 * morning;
    }
    case "v9-replaced-observation-spread": {
      const [, m, a, b, c, d] = n;
      expect(a! + b!).toBe(c! + d!);
      return (c! - m!) ** 2 + (d! - m!) ** 2 - (a! - m!) ** 2 - (b! - m!) ** 2;
    }
    case "v9-percentage-point-inverse": {
      const [p, added, d] = n;
      return (added! * (100 - p! - d!)) / d!;
    }
    case "v9-density-unit-two-solids": {
      const [a, b, t, m, cube] = n,
        volume = (a! * b! * t!) / 10,
        density = m! / volume;
      return cube! / density;
    }
    case "v9-similar-frustum-ratio": {
      const [a, b, v] = n;
      return v! * (1 - (a! / b!) ** 3);
    }
    case "v9-right-triangle-altitude-perimeter": {
      const [a, b] = n,
        h = a! + b!;
      return h + Math.sqrt(h * a!) + Math.sqrt(h * b!);
    }
    case "v9-annulus-chord":
      return (n[0]! / 2) ** 2;
    case "v9-coordinate-circle-tangent-length": {
      const [h, k, r2, x, y] = n;
      return (x! - h!) ** 2 + (y! - k!) ** 2 - r2!;
    }
    case "v9-sector-composite-perimeter": {
      const [angle, area] = n,
        r = Math.sqrt((area! * 360) / angle!);
      return 2 * r + (angle! * r) / 180;
    }
    case "v9-absolute-window-count": {
      const bounds = /both ([−-]?\d+) ≤ x ≤ ([−-]?\d+)/.exec(q.prompt)!;
      const abs = /\|3x − (\d+)\| > (\d+)/.exec(q.prompt)!;
      let count = 0;
      for (let x = Number(bounds[1]!.replace("−", "-")); x <= Number(bounds[2]); x++)
        if (Math.abs(3 * x - Number(abs[1])) > Number(abs[2])) count++;
      return count;
    }
    case "v9-affine-composition-equation": {
      const [m, p, y, c] = n,
        b = y! - m! * p!;
      return (c! - (m! + 1) * b) / (m! * m! - 1);
    }
    case "v9-linear-interval-image": {
      const [x1, y1, x2, y2, , center, bound] = n;
      const m = (y2! - y1!) / (x2! - x1!);
      return Math.abs(m) * bound!;
    }
    case "v9-signed-linear-table": {
      if (q.figure?.kind !== "table") return NaN;
      const [a, b] = q.figure.rows,
        m = (Number(b!.values[0]) - Number(a!.values[0])) / (Number(b!.label) - Number(a!.label)),
        c = Number(a!.values[0]) - m * Number(a!.label);
      return m * -n[0]! + c;
    }
    case "v9-average-speed-return": {
      const [d, a, b] = n;
      return (2 * d!) / (d! / a! + d! / b!);
    }
    case "v9-intercept-coordinate-midpoint": {
      const signed = (q.prompt.replace(/−/g, "-").match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      const [mx, my, ax, ay, s] = signed;
      const bx = 2 * mx! - ax!,
        by = 2 * my! - ay!;
      return by - s! * bx;
    }
    case "v9-root-scaling-leading": {
      const [h, k, scale, sepnum, sepden] = n;
      const half = ((sepnum! / sepden!) * scale!) / 2;
      return k! / (half * half);
    }
    case "v9-quartic-positive-product": {
      const [sum, prod] = n;
      return sum! + 2 * Math.sqrt(prod!);
    }
    case "v9-exponent-inverse-units": {
      const [a, b, h, , power] = n;
      return b! ** (power! / h!);
    }
    case "v9-two-group-rate-shift": {
      const [a, ma, b, mb, added] = n;
      return (a! * (ma! + added!) + b! * mb!) / (a! + b!) - (a! * ma! + b! * mb!) / (a! + b!);
    }
    case "v9-sample-response-bound": {
      const [n, answered, yes] = numbers(q.prompt);
      return n! - answered! + yes!;
    }
    case "v9-circle-center-two-points": {
      const signed = (q.prompt.replace(/−/g, "-").match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      const [cy, x1, y1, x2] = signed,
        cx = (x1! + x2!) / 2;
      return (x1! - cx) ** 2 + (y1! - cy!) ** 2;
    }
    default:
      throw new Error(id);
  }
}
it.each(V9_MATH.map((f) => [f.id, f] as const))(
  "%s matches a separate solver across 300 variants",
  (id, f) => {
    const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
    for (let seed = 1; seed <= 300; seed++) {
      let state = seed;
      const r = {
        int: (a: number, b: number) => {
          state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
          return a + (state % (b - a + 1));
        },
        pick: <T>(a: readonly T[]) => a[state % a.length]!,
      };
      const draft = f.make(r);
      const expected = solve(id, draft);
      expect(Number(draft.answer), draft.prompt).toBeCloseTo(expected, 7);
      const q = shape.make(seed, f.difficulty, seed % 2 === 0)!;
      expect(q).toBeTruthy();
      expect(q.prompt.split(/\s+/).length).toBeLessThanOrEqual(90);
      if (q.input === "choice") {
        const expected2 = solve(id, { ...q, wrong: [] });
        expect(
          q.choices.filter((c) => Math.abs(val(c) - expected2) < 1e-7),
          q.prompt,
        ).toHaveLength(1);
      } else expect(val(q.answer)).toBeCloseTo(solve(id, { ...q, wrong: [] }), 7);
    }
  },
);
it("preserves English byte for byte and can grade both saved and new exams", () => {
  for (const v of [8, 9] as const) {
    let e = prepareRealisticExam(createFreeExam("full", 83, 0), v);
    while (e.stage < 5) {
      for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = q.answer;
      e = advanceExam(e, 0);
    }
    const questions = examQuestions(e);
    expect(
      gradeCreditExam({
        mode: e.mode!,
        seed: e.seed,
        adaptive: e.adaptive !== false,
        answers: e.answers,
        questionIds: questions.map((q) => q.id),
      }).correct,
    ).toBe(98);
    if (v === 9) {
      let before = prepareRealisticExam(createFreeExam("full", 83, 0), 8);
      for (const q of before.modules[0]!) before.answers[q.id] = q.answer;
      before = advanceExam(before, 0);
      expect(e.modules[0]).toEqual(before.modules[0]);
      expect(e.modules[1]).toEqual(before.modules[1]);
    }
  }
});

it("keeps routine questions in the pool as medium rather than hard", () => {
  const family = {
    id: "discriminant-count",
    domain: 1 as const,
    difficulty: "advanced" as const,
    make: () => ({
      prompt: "How many distinct real solutions does the equation x² + 3x + 9 = 0 have?",
      answer: 0,
      wrong: [1, 2, 3],
      explanation: "The discriminant is negative.",
    }),
  };
  const old = familyShape(family.id, family.domain, family.difficulty, family.make),
    current = demandShapeV9(old);
  expect(old.difficulties.has("advanced")).toBe(true);
  expect(current.difficulties.has("advanced")).toBe(false);
  expect(current.difficulties.has("standard")).toBe(true);
  expect(current.make(1, "standard", false)!.difficulty).toBe("standard");
  expect(old.make(1, "advanced", false)!.difficulty).toBe("advanced");
});

it("grades new subject-only exams on both adaptive routes", () => {
  for (const mode of ["rw", "math"] as const)
    for (const strong of [false, true]) {
      let e = prepareRealisticExam(createAdaptiveSectionExam(mode, 17, 0));
      while (e.stage < 5) {
        if (strong) for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = q.answer;
        e = advanceExam(e, 0);
      }
      const qs = examQuestions(e);
      const grade = gradeCreditExam({
        mode: e.mode!,
        seed: e.seed,
        adaptive: true,
        answers: e.answers,
        questionIds: qs.map((q) => q.id),
      });
      expect(grade.correct).toBe(strong ? qs.length : 0);
    }
});
