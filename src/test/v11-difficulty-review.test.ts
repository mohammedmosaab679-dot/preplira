import { expect, it } from "vitest";
import { V11_MATH } from "@/lib/v11-math";
import type { FamilyDraft } from "@/lib/sat-style-math-families";

const number = (v: string | number) => {
  const [n, d = 1] = String(v).replaceAll("−", "-").split("/").map(Number);
  return n! / d;
};
const capture = (q: FamilyDraft, re: RegExp) => q.prompt.match(re)!.slice(1).map(number);
const rows = (q: FamilyDraft) => {
  if (q.figure?.kind !== "table") throw Error("Expected a table");
  return q.figure.rows.map((row) => row.values.map((v) => number(String(v))));
};

// These checks solve from the displayed givens, rather than trusting a generator's `ok` flag.
const solvers: Record<string, (q: FamilyDraft) => number> = {
  "half-price-after-noon": (q) => {
    const [count, revenue, price] = capture(
      q,
      /sold (\d+) pies for \$(\d+)\. Each pie cost \$(\d+)/,
    );
    const morning = Array.from({ length: count! + 1 }, (_, i) => i).find(
      (n) => n * price! + ((count! - n) * price!) / 2 === revenue,
    )!;
    return revenue! - (morning * price! * 0.75 + (((count! - morning) * price!) / 2) * 1.25);
  },
  "backward-growth": (q) => {
    const [first] = capture(q, /first fee was \$([\d.]+)/);
    const [second] = capture(q, /second fee it was \$([\d.]+)/);
    const multiplier = (second! + 20) / first!;
    return (first! + 20) / multiplier;
  },
  "combined-class-mean": (q) => {
    const values = rows(q);
    const [target] = capture(q, /combined became (\d+)/);
    const count = values.reduce((sum, [n]) => sum + n!, 0);
    const total = values.reduce((sum, [n, mean]) => sum + n! * mean!, 0);
    return (count * target! - total) / values[2]![0]!;
  },
  "union-from-table": (q) => {
    const data = rows(q);
    const [a, b] = data[0]!;
    const [, d] = data[1]!;
    return (a! + d!) / (a! + b! + d!);
  },
  "unknown-bar-mean": (q) => {
    const values = rows(q);
    const [mean] = capture(q, /with a mean of (\d+)/);
    const [target] = capture(q, /corrected scores (\d+)/);
    const known = values.filter(([v]) => Number.isFinite(v)).reduce((sum, [v]) => sum + v!, 0);
    const missing = 4 * mean! - known;
    return 5 * target! - known - 2 * missing;
  },
  "grouped-mean-shift": (q) => {
    if (q.figure?.kind !== "table") throw Error("Expected a table");
    const [newMean] = capture(q, /becomes ([\d/]+) books/);
    const total = q.figure.rows.reduce(
      (sum, row) => sum + number(row.label) * number(row.values[0]!),
      0,
    );
    const count = q.figure.rows.reduce((sum, row) => sum + number(row.values[0]!), 0);
    return newMean! * count - total;
  },
  "residual-pair": (q) => {
    const [slope] = capture(q, /line y = (\d+)x/);
    const [first, second] = capture(q, /masses are (\d+) and (\d+)/);
    return (first! - 3 * slope! + second! - 6 * slope!) / 2;
  },
};

it.each(Object.entries(solvers))("v11 %s agrees with an independent solution", (id, solve) => {
  const family = V11_MATH.find((f) => f.id === `v11-${id}`)!;
  expect(family.difficulty).toBe("advanced");
  for (let seed = 1; seed <= 128; seed++) {
    let state = seed;
    const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
    const q = family.make({
      int: (lo, hi) => lo + (next() % (hi - lo + 1)),
      pick: (items) => items[next() % items.length]!,
    });
    expect(number(q.answer), q.prompt).toBeCloseTo(solve(q), 8);
  }
});
