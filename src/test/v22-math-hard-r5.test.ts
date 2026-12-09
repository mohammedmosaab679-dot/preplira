import { describe, expect, it } from "vitest";
import { V22_MATH_HARD_R5 } from "@/lib/v22-math-hard-r5";
import type { CheckedDraft } from "@/lib/v11-kit";
import { difficultyV22 } from "@/lib/v22-difficulty";
import { mathCatalogV22 } from "@/lib/exam-realism-v2";

function seeded(seed: number) {
  let state = seed;
  const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
  return {
    int: (a: number, b: number) => a + (next() % (b - a + 1)),
    pick: <T>(xs: readonly T[]) => xs[next() % xs.length]!,
  };
}
const value = (s: string | number) => Number(String(s).replace(/%$/, "").replace("−", "-"));

describe("v22 round 5 hard Math families", () => {
  it("has 8 advanced v22 families: 1 algebra, 3 data (new figure kinds), 4 geometry", () => {
    expect(V22_MATH_HARD_R5).toHaveLength(8);
    expect(new Set(V22_MATH_HARD_R5.map((f) => f.id)).size).toBe(8);
    for (const f of V22_MATH_HARD_R5) {
      expect(f.id.startsWith("v22-")).toBe(true);
      expect(f.difficulty).toBe("advanced");
    }
    const count = (d: number) => V22_MATH_HARD_R5.filter((f) => f.domain === d).length;
    expect([count(0), count(1), count(2), count(3)]).toEqual([1, 0, 3, 4]);
  });

  for (const f of V22_MATH_HARD_R5) {
    it(`${f.id} solves cleanly for seeds 1..200`, () => {
      for (let seed = 1; seed <= 200; seed++) {
        const q = f.make(seeded(seed)) as CheckedDraft;
        expect(q.ok).toBe(true);
        const choices = [q.answer, ...q.wrong].map(String);
        expect(q.wrong).toHaveLength(3);
        expect(new Set(choices).size).toBe(4);
        for (const c of choices) expect(c).not.toMatch(/NaN|undefined|Infinity|\^/);
        expect(q.prompt).not.toMatch(/NaN|undefined|Infinity|\^|\+ −|− −/);
        if (f.domain === 2) expect(["histogram", "line", "boxplot"]).toContain(q.figure?.kind);
      }
    });
  }

  it("figures carry only data from the prompt, never the answer as a label", () => {
    for (let seed = 1; seed <= 100; seed++)
      for (const f of V22_MATH_HARD_R5) {
        const q = f.make(seeded(seed)) as CheckedDraft;
        const fig = q.figure;
        if (!fig) continue;
        if (fig.kind === "histogram") {
          expect(fig.counts.reduce((s, c) => s + c, 0)).toBe(40);
          expect(fig.edges).toHaveLength(fig.counts.length + 1);
          expect(Math.max(...fig.counts)).toBeLessThanOrEqual(12);
        }
        if (fig.kind === "line") for (const p of fig.points) expect(p.value % fig.yStep).toBe(0);
        if (fig.kind === "boxplot")
          for (const b of fig.boxes)
            for (const x of b.values) {
              expect((x - fig.axis.min) % fig.axis.step).toBe(0);
              expect(x).toBeGreaterThanOrEqual(fig.axis.min);
              expect(x).toBeLessThanOrEqual(fig.axis.max);
            }
      }
  });

  it("recomputes keys independently", () => {
    for (let seed = 1; seed <= 100; seed++) {
      for (const f of V22_MATH_HARD_R5) {
        const q = f.make(seeded(seed)) as CheckedDraft;
        const fig = q.figure;
        if (fig?.kind === "boxplot") {
          const [a, b] = fig.boxes as [(typeof fig.boxes)[0], (typeof fig.boxes)[0]];
          expect(value(q.answer)).toBe(a.values[3] - a.values[1] - (b.values[3] - b.values[1]));
        }
        if (fig?.kind === "line") {
          const vs = fig.points.map((p) => p.value);
          const [mx, mn] = [Math.max(...vs), Math.min(...vs)];
          expect(vs.indexOf(mx)).toBeLessThan(vs.indexOf(mn));
          expect(value(q.answer)).toBe((100 * (mx - mn)) / mx);
        }
        if (f.id === "v22-circle-tangent-axis-constant") {
          const m = /x² ([+−]) (\d+)x \+ y² ([+−]) (\d+)y/.exec(q.prompt)!;
          const h = (m[1] === "−" ? 1 : -1) * (Number(m[2]) / 2);
          expect(value(q.answer)).toBe(-(h * h));
        }
        if (f.id === "v22-cosine-complement-perimeter") {
          const m = /cos B = (\d+)\/(\d+), and the perimeter of the bed is (\d+)/.exec(q.prompt)!;
          const [bc, ab, p] = [Number(m[1]), Number(m[2]), Number(m[3])];
          const ac = Math.sqrt(ab * ab - bc * bc);
          expect(value(q.answer)).toBe((ac * p) / (bc + ac + ab));
        }
      }
    }
  });

  it("joins only the v22 catalog, stays advanced, and stays out of Module 1", () => {
    const catalog = mathCatalogV22().flat();
    for (const family of V22_MATH_HARD_R5) {
      const shape = catalog.find((s) => s.key === family.id)!;
      expect(shape, family.id).toBeDefined();
      expect([...shape.difficulties], family.id).toEqual(["advanced"]);
      const made = shape.make(101, "advanced", false)!;
      expect(made.difficulty).toBe("advanced");
      const delivered = difficultyV22({ ...made, id: `realism-v22-4-1-pick-${made.id}` });
      expect(delivered.difficulty).toBe("advanced");
    }
  });
});
