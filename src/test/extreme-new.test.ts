import { describe, expect, it } from "vitest";
import { EXTREME_NEW_ENGLISH } from "@/lib/extreme-new-english";
import { EXTREME_NEW_MATH } from "@/lib/extreme-new-math";
import { familyShape } from "@/lib/math-shapes";

describe("new Extreme Module 2 questions", () => {
  it("every new Math structure solves and has four distinct choices for many seeds", () => {
    for (const family of EXTREME_NEW_MATH) {
      let built = 0;
      for (let seed = 1; seed <= 400; seed++) {
        const q = familyShape(family.id, family.domain, family.difficulty, family.make).make(
          seed,
          family.difficulty,
          false,
        );
        if (!q) continue;
        built++;
        expect(new Set(q.choices).size, family.id).toBe(4);
        expect(q.choices[Number(q.answer)]).toBeTruthy();
      }
      expect(built, family.id).toBeGreaterThan(40);
    }
  });

  it("new English questions have four distinct choices, a spread of keys and no copied openings", () => {
    expect(EXTREME_NEW_ENGLISH).toHaveLength(12);
    const keys = new Set(EXTREME_NEW_ENGLISH.map((q) => q.answer));
    expect(keys.size).toBe(4);
    for (const q of EXTREME_NEW_ENGLISH) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(q.passage.split(/\s+/).length, q.id).toBeGreaterThan(60);
    }
    expect(new Set(EXTREME_NEW_ENGLISH.map((q) => q.passage.slice(0, 40))).size).toBe(12);
  });
});
