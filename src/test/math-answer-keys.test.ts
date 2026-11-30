import { expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { SAT_STYLE_FIGURE_SHAPES, satStyleMathFigureShape } from "@/lib/sat-style-math";
import { SHAPE_FAMILIES } from "@/lib/sat-style-math-families";

// Re-solves each question from the prompt and figure a student sees, not from the generator.
const value = (text: string): number => {
  const t = text.replace(/−/g, "-").trim();
  const pi = /^(-?[\d.]*)π(?:\/(\d+))?$/.exec(t);
  if (pi) return (((pi[1] === "" ? 1 : Number(pi[1])) * 1) / Number(pi[2] ?? 1)) * Math.PI;
  const ratio = /^(-?[\d.]+)(?:\/| to )([\d.]+)$/.exec(t);
  if (ratio) return Number(ratio[1]) / Number(ratio[2]);
  return Number(t);
};
const nums = (text: string) =>
  (text.replace(/−\s?(?=\d)/g, "-").match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
const keyOf = (q: ExamQuestion) => (q.input === "number" ? q.answer : q.choices[Number(q.answer)]!);

function solveFigure(q: ExamQuestion): number | string | undefined {
  const f = q.figure!;
  if (f.kind === "sector") {
    const r = Number(f.radius);
    return (f.angle / 360) * (/area/.test(q.prompt) ? Math.PI * r * r : 2 * Math.PI * r);
  }
  if (f.kind === "right-triangle") {
    if (/sin/.test(q.prompt)) {
      const [a, b] = nums(q.prompt);
      return a! / Math.hypot(a!, b!);
    }
    const [v, b, h] = [f.vertical, f.base, f.hypotenuse].map(Number);
    return f.hypotenuse === "x"
      ? Math.hypot(v!, b!)
      : Math.sqrt(h! ** 2 - (f.vertical === "x" ? b! : v!) ** 2);
  }
  if (f.kind === "triangle") {
    const c = f.angles.reduce((s, a) => {
      const k = a.includes("2x") ? a.replace("2x", "") : a;
      return s + (nums(k)[0] ?? 0);
    }, 0);
    return (180 - c) / 3;
  }
  if (f.kind === "parallel") {
    const line = (t: string) => {
      const m = /\((\d+)x ([+−]) (\d+)\)/.exec(t)!;
      return [Number(m[1]), (m[2] === "−" ? -1 : 1) * Number(m[3])] as const;
    };
    const [a, c] = line(f.first);
    const [b, d] = line(f.second);
    return (c - d) / (b - a);
  }
  if (f.kind === "rectangle") {
    const extra = nums(f.length)[0]!;
    const area = Number(/rectangle is (\d+) square/.exec(q.prompt)![1]);
    const x = (-extra + Math.sqrt(extra ** 2 + 4 * area)) / 2;
    return 2 * (2 * x + extra);
  }
  if (f.kind === "bars") {
    const total = f.bars.reduce((s, b) => s + b.value, 0);
    const named = [...q.prompt.matchAll(/in the (\w+) category/g)].map(
      (m) => f.bars.find((b) => b.label === m[1])!.value,
    );
    if (/What percent of all/.test(q.prompt)) return (100 * named[0]!) / total;
    if (/percent greater/.test(q.prompt)) return 100 * (named[0]! / named[1]! - 1);
    if (/ratio/.test(q.prompt)) return named[0]! / named[1]!;
    return Math.abs(named[0]! - named[1]!);
  }
  if (f.kind === "scatter") {
    if (/interpretation/.test(q.prompt)) return undefined;
    const residual = /is (\d+), the actual [^.]* is (\d+)\./.exec(q.prompt);
    if (residual) return Number(residual[2]) - (f.slope * Number(residual[1]) + f.intercept);
    return f.slope * Number(/is (\d+)\?$/.exec(q.prompt)![1]) + f.intercept;
  }
  if (f.kind === "table") {
    const rows = f.rows.map((r) => r.values.map(Number));
    if (f.columns.length === 4) {
      const total = rows[2]![2]!;
      return /fraction of all/.test(q.prompt) ? rows[1]![1]! / total : rows[1]![0]! / rows[2]![0]!;
    }
    const list = f.rows.flatMap((r, i) => Array<number>(rows[i]![0]!).fill(Number(r.label)));
    if (/more than 2/.test(q.prompt)) return list.filter((v) => v > 2).length;
    if (/mean/.test(q.prompt)) return list.reduce((s, v) => s + v, 0) / list.length;
    const mid = list.length / 2;
    return list.length % 2 ? list[Math.floor(mid)] : (list[mid - 1]! + list[mid]!) / 2;
  }
  return undefined;
}

it("keys every chart and diagram question correctly", () => {
  const wrong: string[] = [];
  for (const domain of [2, 3] as const)
    for (let shape = 0; shape < SAT_STYLE_FIGURE_SHAPES[domain]; shape++)
      for (let variant = 0; variant < 600; variant++) {
        const q = satStyleMathFigureShape(domain, shape, variant);
        const truth = solveFigure(q);
        if (truth === undefined) continue;
        if (Math.abs(value(keyOf(q)) - Number(truth)) > 1e-6)
          wrong.push(
            `${q.prompt.slice(0, 80)} ${JSON.stringify(q.figure)} key ${keyOf(q)} ≠ ${truth}`,
          );
      }
  expect([...new Set(wrong)].slice(0, 10)).toEqual([]);
});

const solvers: Record<string, (p: string, n: number[]) => number> = {
  "fee-months": (_, n) => (n[2]! - n[0]!) / n[1]!,
  "scaled-expression": (_, n) => (
    n[3] ?? 0,
    (n[2]! + Math.abs(n[1]!)) * (n[3]! / n[0]!) - Math.abs(n[4]!)
  ),
  "capacity-inequality": (_, n) => Math.floor((n[0]! - n[1]!) / n[2]!),
  "two-item-total": (_, n) => (n[3]! - n[0]! * n[2]!) / (n[1]! - n[2]!),
  "two-item-system": (_, n) => (n[3]! - n[0]! * n[2]!) / (n[1]! - n[2]!),
  "no-solution-system": (_, n) => (n[1]! * n[3]!) / n[0]!,
  "percent-increase": (_, n) => (100 * (n[1]! - n[0]!)) / n[0]!,
  "unit-rate": (_, n) => n[2]! / (n[0]! / n[1]!),
  "ratio-part": (_, n) => (n[2]! * n[0]!) / (n[0]! + n[1]!),
  "missing-mean": (_, n) => 5 * n[0]! - n[1]! - n[2]! - n[3]! - n[4]!,
  "sample-estimate": (_, n) => (n[2]! * n[1]!) / n[0]!,
  "percent-of-percent": (_, n) => (n[0]! * n[1]! * n[2]!) / 10000,
  "simple-probability": (_, n) => (n[1]! + n[2]!) / (n[0]! + n[1]! + n[2]!),
  "half-life": (_, n) => n[0]! / 2 ** (n[2]! / n[1]!),
  "regular-polygon-angle": (_, n) => 180 - 360 / n[0]!,
  "similar-side": (_, n) => (n[2]! * n[1]!) / n[0]!,
  "triangle-area-context": (_, n) => (n[0]! * n[1]!) / 2,
  "sphere-volume": (_, n) => (4 / 3) * Math.PI * n[0]! ** 3,
  "cylinder-volume": (_, n) => Math.PI * n[0]! ** 2 * n[1]!,
  "square-solve": (p) => {
    const m = /(\d+)x² = (\d+)/.exec(p)!;
    return Math.sqrt(Number(m[2]) / Number(m[1]));
  },
  "exponential-evaluate": (p) => {
    const m = /= (\d+)\((\d+)\)ˣ.*f\((\d+)\)/.exec(p)!;
    return Number(m[1]) * Number(m[2]) ** Number(m[3]);
  },
  "rational-exponent": (p) => {
    const m = /(\d+)\^\((\d+)\/(\d+)\)/.exec(p)!;
    return Number(m[1]) ** (Number(m[2]) / Number(m[3]));
  },
  "factored-zeros": (p) => {
    const m = /\(x − (\d+)\)\(x \+ (\d+)\)/.exec(p)!;
    return Number(m[1]) - Number(m[2]);
  },
  "radical-solve": (p) => {
    const m = /√\(x ([+−]) (\d+)\) = (\d+)/.exec(p)!;
    return Number(m[3]) ** 2 - (m[1] === "−" ? -1 : 1) * Number(m[2]);
  },
  "discriminant-count": (p) => {
    const m = /x² \+ (\d+)x \+ (\d+)/.exec(p)!;
    const d = Number(m[1]) ** 2 - 4 * Number(m[2]);
    return d > 0 ? 2 : d === 0 ? 1 : 0;
  },
};

it("keys the text-only Math families correctly", () => {
  const wrong: string[] = [];
  let checked = 0;
  for (const family of SHAPE_FAMILIES) {
    const solve = solvers[family.id];
    if (!solve) continue;
    for (let seed = 1; seed <= 400; seed++) {
      let state = seed * 2654435761;
      const next = () =>
        (state = (Math.imul(state ^ (state >>> 15), 2246822519) + 1013904223) >>> 0);
      const draft = family.make({
        int: (a, b) => a + (next() % (b - a + 1)),
        pick: (items) => items[next() % items.length]!,
      });
      const truth = solve(draft.prompt, nums(draft.prompt));
      checked++;
      if (Math.abs(value(String(draft.answer)) - truth) > 1e-6)
        wrong.push(`${family.id}: ${draft.prompt} key ${draft.answer} ≠ ${truth}`);
      // Identical text is replaced before a student sees it; a different spelling of the same
      // value would not be.
      if (
        draft.wrong.some(
          (c) => String(c) !== String(draft.answer) && Math.abs(value(String(c)) - truth) < 1e-9,
        )
      )
        wrong.push(`${family.id}: a wrong choice equals the answer in "${draft.prompt}"`);
    }
  }
  expect(checked).toBeGreaterThan(9000);
  expect([...new Set(wrong.map((w) => w.slice(0, 160)))].slice(0, 12)).toEqual([]);
});
