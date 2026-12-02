import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_EXEMPLAR_ENGLISH, V18_LITERARY_SUPPLY } from "@/lib/v18-exemplar-english";
import { V18_MATH_ROUND13 } from "@/lib/v18-math-round13";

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

describe("v18 round 13 English: modeled on the accepted advanced exemplars", () => {
  it("pins the reviewed labels, keys and requested mix", () => {
    expect(V18_EXEMPLAR_ENGLISH).toHaveLength(12);
    // Same exemplar threshold: assigned analysis, measurement specificity, two biased samples,
    // and cross-text reinterpretations qualify; direct matches and simple reversals are standard.
    expect(V18_EXEMPLAR_ENGLISH.map((q) => [q.id, q.difficulty, q.answer])).toEqual([
      ["v18-exemplar-evidence-text-0", "advanced", "1"],
      ["v18-exemplar-evidence-text-1", "standard", "0"],
      ["v18-exemplar-evidence-text-2", "advanced", "3"],
      ["v18-exemplar-evidence-text-3", "standard", "2"],
      ["v18-exemplar-inference-4", "advanced", "1"],
      ["v18-exemplar-inference-5", "standard", "0"],
      ["v18-exemplar-inference-6", "standard", "3"],
      ["v18-exemplar-cross-text-7", "advanced", "2"],
      ["v18-exemplar-cross-text-8", "advanced", "1"],
      ["v18-exemplar-central-9", "standard", "0"],
      ["v18-literary-exemplar-inference-0", "standard", "1"],
      ["v18-literary-exemplar-central-1", "standard", "0"],
    ]);
    const types = V18_EXEMPLAR_ENGLISH.map((q) => reviewedReadingType(q));
    const count = (t: string) => types.filter((x) => x === t).length;
    expect([count("inference"), count("evidence-text"), count("cross-text"), count("central")]).toEqual([
      4, 4, 2, 2,
    ]);
    expect(V18_EXEMPLAR_ENGLISH.map((q) => q.choices[Number(q.answer)]!.slice(0, 40))).toEqual([
      "The assigned-call group had a lower retu",
      "Sensors in downtown spaces, which record",
      "The bilingual children were faster by ab",
      "The wall was built thickest and highest ",
      "neither group of letters reliably shows ",
      "probably declined at least as much as th",
      "the law may have improved new apartments",
      "The records may reflect how libraries ch",
      "She would say that the fossil’s long, na",
      "Ferrante holds that sewers built for a m",
      "Okafor meant for readers to question how",
      "Ines assumes her memory has exaggerated ",
    ]);
  });

  it("keeps at least eight long passages, the rest at least 60 words, and balanced choices", () => {
    const lengths = V18_EXEMPLAR_ENGLISH.map((q) => words(q.passage));
    expect(lengths.filter((n) => n >= 95 && n <= 150).length).toBeGreaterThanOrEqual(8);
    expect(lengths.every((n) => n >= 60 && n <= 150)).toBe(true);
    for (const q of [...V18_EXEMPLAR_ENGLISH, ...V18_LITERARY_SUPPLY]) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices) expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
  });

  it("adds six literary structure passages as variety supply", () => {
    expect(V18_LITERARY_SUPPLY.map((q) => [q.id, q.difficulty, reviewedReadingType(q)])).toEqual([
      ["v18-literary-supply-structure-0", "standard", "structure"],
      ["v18-literary-supply-structure-1", "standard", "structure"],
      ["v18-literary-supply-structure-2", "standard", "structure"],
      ["v18-literary-supply-structure-3", "standard", "structure"],
      ["v18-literary-supply-structure-4", "standard", "structure"],
      ["v18-literary-supply-structure-5", "standard", "structure"],
    ]);
    for (const q of V18_LITERARY_SUPPLY) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(80);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
    }
  });

  it("marks the two original literary passages as literary", () => {
    const literary = V18_EXEMPLAR_ENGLISH.filter((q) => /^v1[28]-(hard-)?literary-/.test(q.id));
    expect(literary.map((q) => q.id)).toEqual([
      "v18-literary-exemplar-inference-0",
      "v18-literary-exemplar-central-1",
    ]);
  });
});

describe("v18 round 13 Math: answers checked by an independent solver", () => {
  const family = (id: string) => V18_MATH_ROUND13.find((f) => f.id === `v18-${id}`)!;
  const drafts = (id: string) => {
    const out = [];
    for (let seed = 1; seed <= 400; seed++) {
      try {
        out.push(family(id).make(seeded(seed)));
      } catch {
        // A version that fails its own check is skipped by the exam builder too.
      }
    }
    expect(out.length, id).toBeGreaterThan(150);
    return out;
  };
  const distinctChoices = (d: { answer: number | string; wrong: (number | string)[] }) => {
    expect(d.wrong).toHaveLength(3);
    expect(new Set([d.answer, ...d.wrong].map((v) => value(v).toFixed(9))).size).toBe(4);
  };

  it("retains one reviewed advanced structure per domain", () => {
    expect(V18_MATH_ROUND13.map((f) => [f.id, f.domain, f.difficulty])).toEqual([
      ["v18-allowance-plan-crossing", 0, "advanced"],
      ["v18-double-root-parameter-range", 1, "advanced"],
      ["v18-missing-group-conditional", 2, "advanced"],
      ["v18-similar-area-segment", 3, "advanced"],
    ]);
  });

  it("allowance plans: the only equal-cost usage is the key", () => {
    for (const d of drafts("allowance-plan-crossing")) {
      const [f1, allowance, c1, , f2, c2] = ints(d.prompt);
      const x = (g: number) => (g <= allowance! ? f1! : f1! + c1! * (g - allowance!));
      const y = (g: number) => f2! + c2! * g;
      const equal = Array.from({ length: 401 }, (_, g) => g / 2).filter((g) => x(g) === y(g));
      expect(equal, d.prompt).toEqual([d.answer]);
      distinctChoices(d);
    }
  });

  it("double root: exactly one k gives a single solution in the stated range", () => {
    for (const d of drafts("double-root-parameter-range")) {
      // Numbers in order: m, alpha, beta, the 0 on the right side, then the bound.
      const [m, alpha, beta, , bound] = ints(d.prompt.replace("x²", "x"));
      const above = d.prompt.includes("greater");
      const fits: number[] = [];
      for (let k = -60; k <= 120; k++) {
        if ((k + m!) ** 2 - 4 * (alpha! * k + beta!) !== 0) continue;
        const root = (k + m!) / 2;
        if (above ? root > bound! : root < bound!) fits.push(k);
      }
      expect(fits, d.prompt).toEqual([d.answer]);
      distinctChoices(d);
    }
  });

  it("missing group: the group size from the overall rate gives the key", () => {
    for (const d of drafts("missing-group-conditional")) {
      const [total, , x, , y, overall] = ints(d.prompt);
      const sizes = Array.from({ length: total! + 1 }, (_, n) => n).filter(
        (n) => x! * n + y! * (total! - n) === overall! * total!,
      );
      expect(sizes, d.prompt).toHaveLength(1);
      const n = sizes[0]!;
      const p = (x! * n) / (x! * n + y! * (total! - n));
      expect(value(d.answer)).toBeCloseTo(p, 9);
      distinctChoices(d);
    }
  });

  it("similar triangles: the side ratio is the square root of the area ratio", () => {
    for (const d of drafts("similar-area-segment")) {
      const [small, rest, ad] = ints(d.prompt);
      const ab = ad! * Math.sqrt((small! + rest!) / small!);
      expect(value(d.answer)).toBeCloseTo(ab - ad!, 9);
      expect(value(d.answer)).toBeGreaterThanOrEqual(2);
      distinctChoices(d);
    }
  });
});
