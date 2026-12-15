import { describe, expect, it } from "vitest";
import { V26_MATH } from "../lib/v26-math";
import { V26_MATH_HOMES } from "../lib/v26-math-homes";
import { mathCatalogV26 } from "../lib/exam-realism-v2";

const fresh = () =>
  mathCatalogV26()
    .flat()
    .filter((s) => s.key.startsWith("v26-"));

describe("v26 Math families", () => {
  it("has eight uniquely named families, with homes only for advanced families", () => {
    expect(V26_MATH).toHaveLength(8);
    expect(new Set(V26_MATH.map((f) => f.id)).size).toBe(8);
    for (const f of V26_MATH)
      expect(V26_MATH_HOMES.has(f.id), f.id).toBe(f.difficulty === "advanced");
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
        prompts.add(q!.prompt + JSON.stringify(q!.figure ?? ""));
      }
      expect(prompts.size, `${f.key} variety`).toBeGreaterThan(10);
    }
  });
  it("joins the v25 catalog", () => {
    const keys = mathCatalogV26()
      .flat()
      .map((s) => s.key);
    for (const f of V26_MATH) expect(keys).toContain(f.id);
  });
});
