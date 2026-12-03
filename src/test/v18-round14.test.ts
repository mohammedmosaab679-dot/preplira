import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_LITERARY_SUPPLY_ADVANCED, V18_SUPPLY_ENGLISH } from "@/lib/v18-supply-english";
import { V18_MATH_ROUND14 } from "@/lib/v18-math-round14";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const seeded = (seed: number) => {
  let s = seed >>> 0 || 1;
  const next = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return (s ^ (s >>> 15)) >>> 0;
  };
  return {
    int: (a: number, b: number) => a + (next() % (b - a + 1)),
    pick: <T,>(items: readonly T[]) => items[next() % items.length]!,
  };
};
const value = (v: number | string) => {
  const [n, d = 1] = String(v).split("/").map(Number);
  return n! / d;
};
const ints = (s: string) => [...s.replace(/−\s?/g, "-").matchAll(/-?\d+/g)].map((m) => Number(m[0]));

describe("v18 round 14 English supply", () => {
  it("pins the reviewed labels, mix and keys", () => {
    expect(V18_SUPPLY_ENGLISH).toHaveLength(10);
    expect(V18_SUPPLY_ENGLISH.map((q) => [q.id, q.difficulty, q.answer])).toEqual([
      ["v18-supply-inference-0", "standard", "1"],
      ["v18-supply-inference-1", "standard", "0"],
      ["v18-supply-inference-2", "advanced", "3"],
      ["v18-supply-inference-3", "standard", "2"],
      ["v18-supply-central-4", "advanced", "1"],
      ["v18-supply-central-5", "standard", "0"],
      ["v18-supply-evidence-text-6", "advanced", "3"],
      ["v18-supply-evidence-text-7", "advanced", "2"],
      ["v18-supply-cross-text-8", "standard", "1"],
      ["v18-supply-cross-text-9", "advanced", "0"],
    ]);
    const types = V18_SUPPLY_ENGLISH.map((q) => reviewedReadingType(q));
    const count = (t: string) => types.filter((x) => x === t).length;
    expect([count("inference"), count("central"), count("evidence-text"), count("cross-text")]).toEqual([
      4, 2, 2, 2,
    ]);
    expect(V18_SUPPLY_ENGLISH.map((q) => q.choices[Number(q.answer)]!.slice(0, 30))).toEqual([
      "the narrow oak rings from that",
      "the share of residents who cau",
      "the rise in first graders’ rea",
      "the surviving quilts may say m",
      "Adjusting for size and severit",
      "Voss argues that lower prices ",
      "Applicants who passed the exam",
      "Marlowe’s dictated letters fro",
      "She would say that the village",
      "She would say that the drop in",
    ]);
  });

  it("keeps five literary structure passages at standard", () => {
    expect(V18_LITERARY_SUPPLY_ADVANCED.map((q) => q.answer)).toEqual(["1", "0", "3", "2", "1"]);
    expect(V18_LITERARY_SUPPLY_ADVANCED.map((q) => [q.id, q.difficulty, reviewedReadingType(q)])).toEqual(
      [0, 1, 2, 3, 4].map((i) => [`v18-literary-supply-hard-structure-${i}`, "standard", "structure"]),
    );
    for (const q of V18_LITERARY_SUPPLY_ADVANCED)
      expect(/^v1[28]-(hard-)?literary-/.test(q.id), q.id).toBe(true);
  });

  it("keeps long passages and balanced choices", () => {
    for (const q of [...V18_SUPPLY_ENGLISH, ...V18_LITERARY_SUPPLY_ADVANCED]) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(q.id.includes("literary") ? 80 : 95);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices) expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });
});

describe("v18 round 14 Math: answers checked by an independent solver", () => {
  const drafts = (id: string) => {
    const family = V18_MATH_ROUND14.find((f) => f.id === `v18-${id}`)!;
    const out = [];
    for (let seed = 1; seed <= 400; seed++) {
      try {
        out.push(family.make(seeded(seed)));
      } catch {
        // A version that fails its own check is skipped by the exam builder too.
      }
    }
    expect(out.length, id).toBeGreaterThan(100);
    return out;
  };
  const distinct = (d: { answer: number | string; wrong: (number | string)[] }) => {
    expect(d.wrong).toHaveLength(3);
    expect(new Set([d.answer, ...d.wrong].map((v) => value(v).toFixed(9))).size).toBe(4);
  };

  it("pins three advanced and three standard families across the domains", () => {
    expect(V18_MATH_ROUND14.map((f) => [f.id, f.domain, f.difficulty])).toEqual([
      ["v18-draining-tank-fraction", 0, "advanced"],
      ["v18-exponential-from-two-values", 1, "standard"],
      ["v18-parabola-intercepts-vertex", 1, "advanced"],
      ["v18-combined-mean-missing-count", 2, "standard"],
      ["v18-five-integers-greatest", 2, "advanced"],
      ["v18-altitude-segments-leg", 3, "standard"],
    ]);
  });

  it("tank: the rate and starting volume from two readings", () => {
    for (const d of drafts("draining-tank-fraction")) {
      const [t1, v1, t2, v2] = ints(d.prompt);
      const rate = (v1! - v2!) / (t2! - t1!);
      const start = v1! + rate * t1!;
      expect(value(d.answer), d.prompt).toBeCloseTo((0.75 * start) / rate, 9);
      distinct(d);
    }
  });

  it("exponential: f(0) from two values", () => {
    for (const d of drafts("exponential-from-two-values")) {
      const [, f1, far, fFar] = ints(d.prompt);
      const b = (fFar! / f1!) ** (1 / (far! - 1));
      expect(value(d.answer), d.prompt).toBeCloseTo(f1! / b, 9);
      distinct(d);
    }
  });

  it("parabola: the vertex height from its three intercepts", () => {
    for (const d of drafts("parabola-intercepts-vertex")) {
      const [p, , q, , , c] = ints(d.prompt);
      // Solve y = Ax² + Bx + C through the three points directly.
      const C = c!;
      const A = (-C / p! + C / q!) / (p! - q!) / 1;
      const B = -A * (p! + q!);
      const check = (x: number) => A * x * x + B * x + C;
      expect(check(p!)).toBeCloseTo(0, 6);
      expect(check(q!)).toBeCloseTo(0, 6);
      expect(value(d.answer), d.prompt).toBeCloseTo(check(-B / (2 * A)), 6);
      distinct(d);
    }
  });

  it("combined mean: the afternoon section's size", () => {
    for (const d of drafts("combined-mean-missing-count")) {
      const [a, x, y, z] = ints(d.prompt);
      const sizes = Array.from({ length: 200 }, (_, n) => n + 1).filter(
        (n) => a! * x! + n * y! === z! * (a! + n),
      );
      expect(sizes, d.prompt).toEqual([d.answer]);
      distinct(d);
    }
  });

  it("five integers: the greatest possible largest value by search", () => {
    for (const d of drafts("five-integers-greatest")) {
      const [m, med] = ints(d.prompt);
      const total = 5 * m!;
      let best = 0;
      for (let a = 1; a < med!; a++)
        for (let b = a + 1; b < med!; b++)
          for (let e = med! + 1; e < total; e++) {
            const largest = total - a - b - med! - e;
            if (largest > e) best = Math.max(best, largest);
          }
      expect(value(d.answer), d.prompt).toBe(best);
      distinct(d);
    }
  });

  it("altitude: the leg from coordinates of a right angle at C", () => {
    for (const d of drafts("altitude-segments-leg")) {
      const [p, q] = ints(d.prompt);
      // A = (0, 0), B = (p + q, 0), C = (p, h) with CA ⟂ CB, so (−p)(q) + h² = 0.
      const h = Math.sqrt(p! * q!);
      const ca = [-p!, -h],
        cb = [q!, -h];
      expect(ca[0]! * cb[0]! + ca[1]! * cb[1]!).toBeCloseTo(0, 9);
      expect(value(d.answer), d.prompt).toBeCloseTo(Math.hypot(p!, h), 9);
      distinct(d);
    }
  });
});
