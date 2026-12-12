import { describe, expect, it } from "vitest";
import { buildDailyDrill } from "@/lib/training";
import { mathShapeKey } from "@/lib/math-shapes";

describe("daily training", () => {
  it("keeps a Reading and Writing topic in English", () => {
    const drill = buildDailyDrill([], "2026-12-12", "Inferences", 5);
    expect(new Set(drill.questions.map((q) => q.section))).toEqual(new Set(["rw"]));
    expect(drill.questions).toHaveLength(5);
  });
  it("never repeats a Math structure within one session", () => {
    for (const [focus, day] of [
      ["Auto", "2026-12-13"],
      ["Algebra", "2026-12-14"],
      ["Advanced Math", "2026-12-15"],
    ] as const) {
      const shapes = buildDailyDrill([], day, focus, 8)
        .questions.filter((q) => q.section === "math")
        .map(mathShapeKey);
      expect(new Set(shapes).size).toBe(shapes.length);
    }
  });
}, 120000);
