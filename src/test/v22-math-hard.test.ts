import { describe, expect, it } from "vitest";
import { V22_MATH_HARD } from "@/lib/v22-math-hard";
import type { CheckedDraft } from "@/lib/v11-kit";

function seeded(seed: number) {
  let state = seed;
  const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
  return {
    int: (a: number, b: number) => a + (next() % (b - a + 1)),
    pick: <T>(xs: readonly T[]) => xs[next() % xs.length]!,
  };
}

describe("v22 hard Math families", () => {
  it("has 14 advanced families with v22 ids and the requested domain spread", () => {
    expect(V22_MATH_HARD).toHaveLength(14);
    expect(new Set(V22_MATH_HARD.map((f) => f.id)).size).toBe(14);
    for (const f of V22_MATH_HARD) {
      expect(f.id.startsWith("v22-")).toBe(true);
      expect(f.difficulty).toBe("advanced");
    }
    const count = (d: number) => V22_MATH_HARD.filter((f) => f.domain === d).length;
    expect([count(0), count(1), count(2), count(3)]).toEqual([2, 3, 4, 5]);
  });

  for (const f of V22_MATH_HARD) {
    it(`${f.id} solves cleanly for seeds 1..60`, () => {
      for (let seed = 1; seed <= 60; seed++) {
        const q = f.make(seeded(seed)) as CheckedDraft;
        expect(q.ok).toBe(true);
        const choices = [q.answer, ...q.wrong].map(String);
        expect(q.wrong).toHaveLength(3);
        expect(new Set(choices).size).toBe(4);
        for (const c of choices) expect(c).not.toMatch(/NaN|undefined|Infinity|\^/);
        expect(q.prompt).not.toMatch(/NaN|undefined|Infinity|\^/);
        if (typeof q.answer === "number") expect(Number.isFinite(q.answer)).toBe(true);
        if (f.domain >= 2) expect(q.figure).toBeTruthy();
      }
    });
  }
});
