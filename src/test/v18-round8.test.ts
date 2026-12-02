import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_CLOSE_CHOICES } from "@/lib/v18-close-choices";
import { V18_MATH_ROUND8 } from "@/lib/v18-math-round8";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const read = (v: number | string) => {
  const [n, d = 1] = String(v).split("/").map(Number);
  return n! / d;
};
const signed = (t: string) => Number(t.replace("−", "-").replace(/\s/g, ""));
function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  const next = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32;
  return {
    int: (min: number, max: number) => min + Math.floor(next() * (max - min + 1)),
    pick: <T,>(items: readonly T[]) => items[Math.floor(next() * items.length)]!,
  };
}

describe("v18 round 8 English: close wrong choices", () => {
  it("pins the five reviewed standard labels", () => {
    expect(V18_CLOSE_CHOICES.map((q) => [q.id, q.difficulty])).toEqual([
      ["v18-close-inference-0", "standard"],
      ["v18-close-evidence-text-1", "standard"],
      ["v18-close-cross-text-2", "standard"],
      ["v18-close-central-3", "standard"],
      ["v18-close-structure-4", "standard"],
    ]);
  });
  it("has long passages and no answer given away by length", () => {
    expect(V18_CLOSE_CHOICES).toHaveLength(5);
    for (const q of V18_CLOSE_CHOICES) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(85);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices)
        expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
    expect(new Set(V18_CLOSE_CHOICES.map((q) => reviewedReadingType(q)))).toEqual(
      new Set(["inference", "evidence-text", "cross-text", "central", "structure"]),
    );
  });
});

describe("v18 round 8 Math: answers checked another way", () => {
  it("pins the three advanced structures and the routine shifted substitution", () => {
    expect(V18_MATH_ROUND8.map((f) => [f.id, f.difficulty])).toEqual([
      ["v18-shifted-input-value", "standard"],
      ["v18-reversed-conditional", "advanced"],
      ["v18-constrained-product-maximum", "advanced"],
      ["v18-other-intersection-height", "advanced"],
    ]);
  });
  it("every family builds four distinct choices and an independently verified key", () => {
    expect(V18_MATH_ROUND8).toHaveLength(4);
    for (const family of V18_MATH_ROUND8) {
      let built = 0;
      for (let seed = 1; seed <= 600 && built < 40; seed++) {
        let draft;
        try {
          draft = family.make(seeded(seed));
        } catch {
          continue;
        }
        built++;
        const values = [draft.answer, ...draft.wrong.slice(0, 3)].map(read);
        expect(new Set(values.map((v) => v.toFixed(9))).size, family.id).toBe(4);
        const answer = read(draft.answer);
        const p = draft.prompt;
        if (family.id.endsWith("shifted-input-value")) {
          const m = /f\(x \+ (\d+)\) = (\d*)x² ([−+] \d*)x ([−+] \d+) for all values of x\. What is the value of f\((−?\d+)\)/.exec(
            p,
          )!;
          const c = Number(m[1]),
            a = m[2] ? Number(m[2]) : 1,
            b = m[3]!.replace(/\s/g, "") === "+" || m[3]!.replace(/\s/g, "") === "−" ? signed(`${m[3]}1`) : signed(m[3]!),
            d = signed(m[4]!),
            k = signed(m[5]!);
          // Build f directly: f(u) = a(u − c)² + b(u − c) + d.
          expect(a * (k - c) ** 2 + b * (k - c) + d).toBe(answer);
        }
        if (family.id.endsWith("reversed-conditional")) {
          const [p1, q1, s1] = [...p.matchAll(/(\d+)%/g)].map((x) => Number(x[1]) / 100);
          // Simulate 10,000 students.
          const spanishFrench = 10000 * p1! * q1!,
            otherFrench = 10000 * (1 - p1!) * s1!;
          expect(spanishFrench / (spanishFrench + otherFrench)).toBeCloseTo(answer, 9);
        }
        if (family.id.endsWith("constrained-product-maximum")) {
          const [, a0, b0, c0] = /satisfy (\d*)x \+ (\d+)y = (\d+)/.exec(p)!;
          const a = a0 ? Number(a0) : 1,
            b = Number(b0),
            c = Number(c0);
          // Search x finely; the largest product must match the key.
          let best = 0;
          for (let x = 0; x <= c / a; x += c / a / 20000) best = Math.max(best, (x * (c - a * x)) / b);
          expect(best).toBeCloseTo(answer, 3);
        }
        if (family.id.endsWith("other-intersection-height")) {
          const [, k0, x0] = /y = x² − (\d+) and y = mx.*x-coordinate of (\d+)/.exec(p)!;
          const k = Number(k0),
            x1 = Number(x0);
          const m = (x1 * x1 - k) / x1;
          // Solve x² − mx − k = 0 and take the root that is not x1.
          const root = Math.sqrt(m * m + 4 * k);
          const other = [(m + root) / 2, (m - root) / 2].find((x) => Math.abs(x - x1) > 1e-9)!;
          expect(m * other).toBeCloseTo(answer, 9);
        }
      }
      expect(built, family.id).toBeGreaterThanOrEqual(20);
    }
  });
});
