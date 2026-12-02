import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_MATH_HARD } from "@/lib/v18-math-hard";
import { V18_UNSTATED_LOGIC } from "@/lib/v18-unstated-logic";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const read = (v: number | string) => {
  const [n, d = 1] = String(v).split("/").map(Number);
  return n! / d;
};

/** A seeded stand-in for the exam's random source, so every family is tried on many numbers. */
function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  const next = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32;
  return {
    int: (min: number, max: number) => min + Math.floor(next() * (max - min + 1)),
    pick: <T>(items: readonly T[]) => items[Math.floor(next() * items.length)]!,
  };
}

describe("v18 round 7 English: unstated logic", () => {
  it("pins all six reviewed standard labels", () => {
    expect(V18_UNSTATED_LOGIC.map((q) => [q.id, q.difficulty])).toEqual([
      ["v18-unstated-evidence-text-0", "standard"],
      ["v18-unstated-inference-1", "standard"],
      ["v18-unstated-evidence-text-2", "standard"],
      ["v18-unstated-inference-3", "standard"],
      ["v18-unstated-inference-4", "standard"],
      ["v18-unstated-cross-text-5", "standard"],
    ]);
  });
  it("is well formed, long and does not give the answer away by length", () => {
    expect(V18_UNSTATED_LOGIC).toHaveLength(6);
    for (const q of V18_UNSTATED_LOGIC) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(60);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices)
        expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
    expect(new Set(V18_UNSTATED_LOGIC.map((q) => reviewedReadingType(q)))).toEqual(
      new Set(["evidence-text", "inference", "cross-text"]),
    );
  });

  it("states the base-rate arithmetic its explanation relies on", () => {
    const falsePositives = 0.02 * (10000 - 20),
      truePositives = 0.99 * 20;
    expect(falsePositives).toBeGreaterThan(truePositives);
  });
});

describe("v18 round 7 Math: hard structures", () => {
  it("pins the two advanced structures and three routine standard structures", () => {
    expect(V18_MATH_HARD.map((f) => [f.id, f.difficulty])).toEqual([
      ["v18-line-parabola-y-sum", "advanced"],
      ["v18-cofunction-angles", "standard"],
      ["v18-vertex-coefficient-sum", "advanced"],
      ["v18-radian-sector-area", "standard"],
      ["v18-rate-of-change-coefficient", "standard"],
    ]);
  });
  it("every family builds valid, distinct choices with the key checked independently", () => {
    expect(V18_MATH_HARD).toHaveLength(5);
    for (const family of V18_MATH_HARD) {
      let built = 0;
      for (let seed = 1; seed <= 400 && built < 40; seed++) {
        let draft;
        try {
          draft = family.make(seeded(seed));
        } catch {
          continue; // A version that fails its own check is thrown out, as in the exam.
        }
        built++;
        const values = [draft.answer, ...draft.wrong.slice(0, 3)].map(read);
        expect(new Set(values.map((v) => v.toFixed(9))).size, family.id).toBe(4);
        expect(Number.isFinite(read(draft.answer)), family.id).toBe(true);
        const p = draft.prompt;
        const answer = read(draft.answer);
        if (family.id.endsWith("line-parabola-y-sum")) {
          const [, b, c, m, d] =
            /y = x² ([−+] \d+)x ([−+] \d+) and the graph of y = (\d*)x ([−+] \d+)/
              .exec(p)!
              .map((t) => Number(String(t).replace("− ", "-").replace("+ ", "")));
          const mm = !m || Number.isNaN(m) ? 1 : m;
          // Solve both intersections numerically and add their y-values.
          const B = b! - mm,
            C = c! - d!;
          const root = Math.sqrt(B * B - 4 * C);
          const x1 = (-B + root) / 2,
            x2 = (-B - root) / 2;
          expect(mm * x1 + d! + mm * x2 + d!).toBeCloseTo(answer, 6);
        }
        if (family.id.endsWith("radian-sector-area")) {
          const [, k, L] = /π\/(\d+) radians and an arc length of (\d+)π/.exec(p)!.map(Number);
          const r = (L! * Math.PI) / (Math.PI / k!);
          expect((0.5 * r * r * (Math.PI / k!)) / Math.PI).toBeCloseTo(answer, 6);
        }
        if (family.id.endsWith("rate-of-change-coefficient")) {
          const [, c, p1, q1, rate] = /bx ([−+] \d+).*x = (\d+) to x = (\d+) is (\d+)/
            .exec(p)!
            .map((t) => Number(String(t).replace("− ", "-").replace("+ ", "")));
          const f = (x: number) => x * x + answer * x + c!;
          expect((f(q1!) - f(p1!)) / (q1! - p1!)).toBeCloseTo(rate!, 6);
        }
        if (family.id.endsWith("vertex-coefficient-sum")) {
          const [, h, k, c] =
            /vertex at \((−?\d+), (−?\d+)\) and crosses the y-axis at \(0, (−?\d+)\)/
              .exec(p)!
              .map((t) => Number(String(t).replace("−", "-")));
          const a = (c! - k!) / (h! * h!);
          expect(a * (1 - h!) ** 2 + k!).toBeCloseTo(answer, 6);
        }
        if (family.id.endsWith("cofunction-angles")) {
          const [, a1, b1, a2, b2] = /sin\(\((\d+)x ([−+] \d+)\)°\) = cos\(\((\d+)x ([−+] \d+)\)°\)/
            .exec(p)!
            .map((t) => Number(String(t).replace("− ", "-").replace("+ ", "")));
          const A = a1! * answer + b1!,
            B = a2! * answer + b2!;
          expect(Math.sin((A * Math.PI) / 180)).toBeCloseTo(Math.cos((B * Math.PI) / 180), 9);
          expect(A > 0 && A < 90 && B > 0 && B < 90).toBe(true);
        }
      }
      expect(built, family.id).toBeGreaterThanOrEqual(20);
    }
  });
});
