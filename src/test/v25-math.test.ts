import { describe, expect, it } from "vitest";
import { V25_MATH } from "../lib/v25-math";
import { V25_MATH_HOMES } from "../lib/v25-math-homes";
import { mathCatalogV25 } from "../lib/exam-realism-v2";

const fresh = () =>
  mathCatalogV25()
    .flat()
    .filter((s) => s.key.startsWith("v25-"));

describe("v25 Math families", () => {
  it("has eight uniquely named families, with homes only for advanced families", () => {
    expect(V25_MATH).toHaveLength(8);
    expect(new Set(V25_MATH.map((f) => f.id)).size).toBe(8);
    for (const f of V25_MATH)
      expect(V25_MATH_HOMES.has(f.id), f.id).toBe(f.difficulty === "advanced");
  });
  it("solves, keeps four distinct choices, and differs between seeds", () => {
    expect(fresh()).toHaveLength(8);
    for (const f of fresh()) {
      const prompts = new Set<string>();
      for (let seed = 1; seed <= 400; seed++) {
        const q = f.make(seed, [...f.difficulties][0]!, false);
        expect(q, `${f.key} seed ${seed}`).toBeTruthy();
        expect(new Set(q!.choices).size, `${f.key} seed ${seed} choices`).toBe(4);
        expect(q!.explanation.length).toBeGreaterThan(80);
        prompts.add(q!.prompt);
      }
      expect(prompts.size, `${f.key} variety`).toBeGreaterThan(10);
    }
  });
  it("joins the v25 catalog", () => {
    const keys = mathCatalogV25()
      .flat()
      .map((s) => s.key);
    for (const f of V25_MATH) expect(keys).toContain(f.id);
  });
});
