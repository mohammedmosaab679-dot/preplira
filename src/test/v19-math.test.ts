import { describe, expect, it } from "vitest";
import {
  advanceExam,
  createFreeExam,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import { mathCatalogV19 } from "@/lib/exam-realism-v2";
import { V19_MATH, V19_MODEL_MATH } from "@/lib/v19-math";
import { V18_MATH } from "@/lib/v18-math";
import { V18_MATH_HARD } from "@/lib/v18-math-hard";
import { V18_MATH_ROUND8 } from "@/lib/v18-math-round8";
import { V18_MATH_ROUND13 } from "@/lib/v18-math-round13";
import { V18_MATH_ROUND14 } from "@/lib/v18-math-round14";
import { mathShapeKey } from "@/lib/math-shapes";
import { mathDomain } from "@/lib/realism-audit";
import { coordinateTicks } from "@/components/CoordinatePlot";
import type { FamilyDraft, ShapeFamily } from "@/lib/sat-style-math-families";
function seeded(seed: number) {
  let state = seed;
  const next = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0);
  return {
    int: (a: number, b: number) => a + (next() % (b - a + 1)),
    pick: <T>(xs: readonly T[]) => xs[next() % xs.length]!,
  };
}
function drafts(f: ShapeFamily) {
  const result: FamilyDraft[] = [];
  for (let seed = 1; seed <= 300; seed++) {
    try {
      result.push(f.make(seeded(seed)));
    } catch {
      /* Degenerate choices are rejected by the production builder too. */
    }
  }
  return result;
}
const number = (s: number | string) => {
  const [n, d = 1] = String(s).replaceAll("−", "-").split("/").map(Number);
  return n! / d;
};
const bag = (s: string) =>
  new Set(
    s
      .replace(/\p{Lu}\p{Ll}+ \p{Lu}\p{Ll}+/gu, " ")
      .toLowerCase()
      .replace(/[−-]?\d[\d,.]*/g, " # ")
      .replace(/[^\p{Ll}#\s]/gu, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 || w === "#"),
  );
const overlap = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  return shared / (a.size + b.size - shared || 1);
};
function sit(seed: number, version: 18 | 19 | 20, strong = true) {
  let exam = prepareRealisticExam(createFreeExam("full", seed, 0), version);
  const modules: ExamState["modules"] = {};
  while (exam.stage < 5) {
    modules[exam.stage] = exam.modules[exam.stage] ?? [];
    for (const q of modules[exam.stage]!) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return modules;
}
describe("v19 original Math", { timeout: 300000 }, () => {
  it("supplies 71 independently identified families with reviewed labels", () => {
    expect(V19_MATH).toHaveLength(71);
    expect(new Set(V19_MATH.map((f) => f.id)).size).toBe(71);
    expect(
      ["foundation", "standard", "advanced"].map(
        (level) => V19_MATH.filter((f) => f.difficulty === level).length,
      ),
    ).toEqual([10, 25, 36]);
    expect(
      new Set(V19_MATH.filter((f) => f.difficulty === "advanced").map((f) => f.domain)).size,
    ).toBe(4);
  });
  it.each(V19_MATH.map((f) => [f.id, f] as const))("%s has usable, checked variants", (_id, f) => {
    const qs = drafts(f);
    expect(qs.length).toBeGreaterThan(75);
    for (const q of qs) {
      expect(q.prompt).toMatch(/\?$/);
      expect(q.prompt).not.toMatch(/\b(?:Find|Solve for|None of these|All of the above)\b/);
      expect(new Set([q.answer, ...q.wrong].map(String)).size).toBe(4);
    }
  });
  it("keeps new wording below the masked v18 repeat threshold", () => {
    const old = [
      ...V18_MATH,
      ...V18_MATH_HARD,
      ...V18_MATH_ROUND8,
      ...V18_MATH_ROUND13,
      ...V18_MATH_ROUND14,
    ].flatMap((f) =>
      drafts(f)
        .slice(0, 3)
        .map((q) => ({ id: f.id, words: bag(q.prompt) })),
    );
    for (const shape of mathCatalogV19()
      .flat()
      .filter((s) => !s.key.startsWith("v19-"))) {
      for (const variant of [1, 73, 209]) {
        const q = shape.make(variant, [...shape.difficulties][0]!, false);
        if (q) old.push({ id: shape.key, words: bag(q.prompt) });
      }
    }
    for (const f of V19_MATH)
      for (const q of drafts(f).slice(0, 3))
        for (const before of old)
          expect(overlap(bag(q.prompt), before.words), `${f.id} vs ${before.id}`).toBeLessThan(
            0.75,
          );
  });
  it("checks radical candidates in the original equation", () => {
    const f = V19_MATH.find((f) => f.id === "v19-radical-extraneous-count")!;
    for (const q of drafts(f)) {
      const c = Number(/x \+ (\d+)/.exec(q.prompt)![1]);
      const candidates = Array.from({ length: 2 * c + 1 }, (_, i) => i - c).filter(
        (x) => Math.abs(Math.sqrt(x + c) - x) < 1e-10,
      );
      expect(candidates.reduce((a, b) => a + b, 0)).toBe(number(q.answer));
    }
  });
  it("checks rational roots against the denominator restriction", () => {
    const f = V19_MATH.find((f) => f.id === "v19-rational-hole-root")!;
    for (const q of drafts(f)) {
      const [sum, product, excluded] = [...q.prompt.matchAll(/\d+/g)]
        .slice(0, 3)
        .map((m) => Number(m[0]));
      const roots = Array.from({ length: product! + 1 }, (_, i) => i).filter(
        (x) => x !== excluded && Math.abs((x * x - sum! * x + product!) / (x - excluded!)) < 1e-10,
      );
      expect(roots.reduce((a, b) => a + b, 0)).toBe(number(q.answer));
    }
  });
});
describe("v19 exam compatibility", { timeout: 900000 }, () => {
  it("uses exactly v18 English on both adaptive paths", () => {
    for (const seed of [1, 12, 25, 58])
      for (const strong of [true, false]) {
        const a = sit(seed, 18, strong),
          b = sit(seed, 19, strong);
        for (const stage of [0, 1])
          expect(
            b[stage]!.map((q) => ({ ...q, id: q.id.replace("realism-v19-", "realism-v18-") })),
          ).toEqual(a[stage]);
      }
  });
  it.each([19, 20] as const)("v%s keeps blueprint and typed counts, and never reuses a model in one cycle", (version) => {
    const seen = new Set<string>();
    const oldModels = new Set([
      "v18-constrained-product-maximum",
      "v18-other-intersection-height",
      "v18-reversed-conditional",
      "v18-allowance-plan-crossing",
      "v18-double-root-parameter-range",
      "v18-missing-group-conditional",
      "v18-similar-area-segment",
      "v18-draining-tank-fraction",
      "v18-parabola-intercepts-vertex",
      "v18-five-integers-greatest",
    ]);
    for (let seed = 1; seed <= 12; seed++) {
      const modules = sit(seed, version);
      for (const stage of [3, 4]) {
        const qs = modules[stage]!;
        expect([0, 1, 2, 3].map((d) => qs.filter((q) => mathDomain(q) === d).length)).toEqual(
          stage === 3 ? [8, 7, 4, 3] : [7, 8, 3, 4],
        );
        expect(qs.filter((q) => q.input === "number").length).toBeGreaterThanOrEqual(5);
        expect(qs.filter((q) => q.input === "number").length).toBeLessThanOrEqual(6);
        for (const q of qs) {
          const key = mathShapeKey(q);
          if (V19_MODEL_MATH.has(key) || oldModels.has(key)) {
            expect(seen.has(key), key).toBe(false);
            seen.add(key);
          }
        }
      }
    }
  });
});
it("uses regular integer grid ticks", () => {
  for (const [a, b] of [
    [-10, 10],
    [-6, 6],
    [0, 100],
    [-3, 45],
  ]) {
    const { ticks, step } = coordinateTicks(a!, b!);
    expect(ticks.every(Number.isInteger)).toBe(true);
    expect(ticks.slice(1).every((n, i) => n - ticks[i]! === step)).toBe(true);
  }
});
