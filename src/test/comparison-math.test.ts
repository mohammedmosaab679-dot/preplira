import { expect, it } from "vitest";
import { COMPARISON_MATH } from "@/lib/comparison-math";
import { mathShapes } from "@/lib/math-shapes";
const minimum = { int: (min: number) => min, pick: <T>(a: readonly T[]) => a[0]! };
it("matches independently worked examples for every added family", () => {
  const expected = [13, 20, -4, 6, 12, 40, 60, 5, 0.6, 100, 96, 576];
  COMPARISON_MATH.forEach((f, i) => expect(Number(f.make(minimum).answer), f.id).toBe(expected[i]));
});
it("verifies generated answers against the defining equations and median bounds", () => {
  for (let seed = 1; seed <= 80; seed++) {
    let state = seed;
    const r = {
      int: (a: number, b: number) => {
        state = (state * 1664525 + 1013904223) >>> 0;
        return a + (state % (b - a + 1));
      },
      pick: <T>(a: readonly T[]) => a[0]!,
    };
    for (const f of COMPARISON_MATH) {
      const q = f.make(r),
        answer = Number(q.answer),
        nums = (q.prompt.match(/−?\d+(?:\.\d+)?/g) || []).map(Number);
      expect(Number.isFinite(answer), f.id).toBe(true);
      if (f.id === "v6-tiered-budget") {
        const [fee, c, b, d, budget] = nums;
        const cost = (n: number) => fee! + c! * Math.min(n, b!) + d! * Math.max(0, n - b!);
        expect(cost(answer)).toBeLessThanOrEqual(budget!);
        expect(cost(answer + 1)).toBeGreaterThan(budget!);
      }
      if (f.id === "v6-replacement-mixture") {
        const [v, p, first, target] = nums;
        expect(p! * (1 - first! / v!) * (1 - answer / v!)).toBeCloseTo(target!);
      }
      if (f.id === "v6-radical-domain") {
        const [a, b] = nums;
        expect(answer - b!).toBeGreaterThanOrEqual(0);
        expect(Math.sqrt(answer + a!)).toBeCloseTo(answer - b!);
      }
      if (f.id === "v6-transformed-root-product") {
        // First numeric 2 is the exponent in x² only if serialized as a digit? Superscripts are not matched.
        const [sum, prod, two, h] = nums;
        expect(two).toBe(2);
        expect(answer).toBeCloseTo((h! * h! + sum! * h! + prod!) / 4);
      }
      if (f.id === "v6-decay-interval") {
        const [initial, period, , later] = nums;
        expect(period).toBeGreaterThan(0);
        expect(initial! * (1 - answer / 100) ** 2).toBeCloseTo(later!);
      }
      if (f.id === "v6-two-group-preference") {
        const n = nums[0]!;
        expect(0.6 * answer + (2 / 3) * (n - answer)).toBeCloseTo((5 * n) / 8);
      }
      if (f.id === "v6-median-frequency-bound" && q.figure?.kind === "table") {
        const rows = q.figure.rows;
        let greatest = -1;
        for (let n = 0; n < 50; n++) {
          const a = rows.flatMap((row) =>
            Array<number>(row.values[0] === "n" ? n : Number(row.values[0])).fill(
              Number(row.label),
            ),
          );
          const median = (a[Math.floor((a.length - 1) / 2)]! + a[Math.floor(a.length / 2)]!) / 2;
          if (median === 20) greatest = n;
        }
        expect(answer).toBe(greatest);
      }
      if (f.id === "v6-regression-unit-change") {
        const [m, b] = nums;
        expect(answer).toBeCloseTo((m! * 60 * 3 + b!) / 1000 - (m! * 60 * 2 + b!) / 1000);
      }
      if (f.id === "v6-chord-radius") {
        const [chord, offset] = nums;
        expect(answer).toBe((chord! / 2) ** 2 + offset! ** 2);
      }
      if (f.id === "v6-cone-surface-volume") {
        const area = nums[3]!;
        const x = Math.sqrt(area / 24);
        expect(answer).toBeCloseTo(12 * x ** 3);
      }
      if (f.id === "v6-inscribed-square-area") {
        const [a, b] = nums;
        const side = Math.sqrt(answer / 49);
        expect(side / a! + side / b!).toBeCloseTo(1);
      }
    }
  }
});
it("clarifies the perpendicular-edge question for new exams while preserving saved versions", () => {
  const key = "v5-tetrahedron-density";
  const a = mathShapes([], 5)
    .flat()
    .find((s) => s.key === key)!
    .make(1, "advanced", true)!;
  const b = mathShapes([], 6)
    .flat()
    .find((s) => s.key === key)!
    .make(1, "advanced", true)!;
  expect(a.prompt).toContain("of its longest edge");
  expect(b.prompt).toContain("longest of these three perpendicular edges");
  expect(b.answer).toBe(a.answer);
});
