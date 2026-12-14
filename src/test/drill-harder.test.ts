import { describe, expect, it } from "vitest";
import { DRILL_HARDER, createModuleTwoDrill } from "@/lib/module-two-drill";

const delivered = (paper: number, level: "hard" | "extreme") => {
  const exam = createModuleTwoDrill("rw", paper, 0, level);
  return exam.modules[exam.stage]!;
};

describe("harder wrong answers for two 750+ synthesis questions", () => {
  it("every rewrite keeps the key and gives four different choices", () => {
    for (const [id, rewrite] of Object.entries(DRILL_HARDER)) {
      expect(new Set([rewrite.key, ...rewrite.wrong]).size, id).toBe(4);
    }
  });

  it("the Extreme drill delivers the harder version with the same key", () => {
    let seen = 0;
    for (let paper = 1; paper <= 6; paper++) {
      for (const q of delivered(paper, "extreme")) {
        const id = q.id.split("-pick-")[1] ?? "";
        const rewrite = DRILL_HARDER[id];
        if (!rewrite) continue;
        seen++;
        expect(q.choices[Number(q.answer)]).toBe(rewrite.key);
        expect(q.choices.filter((c) => rewrite.wrong.includes(c))).toHaveLength(3);
      }
    }
    expect(seen).toBeGreaterThan(0);
  });
});
