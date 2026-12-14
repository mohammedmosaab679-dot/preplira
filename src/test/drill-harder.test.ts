import { describe, expect, it } from "vitest";
import { DRILL_REPLACEMENTS, createModuleTwoDrill } from "@/lib/module-two-drill";

describe("original replacements for two 750+ synthesis questions", () => {
  it("each replacement has one key and four different choices", () => {
    for (const [id, next] of Object.entries(DRILL_REPLACEMENTS)) {
      expect(new Set(next.choices).size, id).toBe(4);
      expect(next.choices[Number(next.answer)], id).toBeTruthy();
      expect(next.passage.startsWith("While researching a topic"), id).toBe(true);
      // The key is not given away by being the only longest choice.
      const words = next.choices.map((c) => c.split(" ").length);
      const key = words[Number(next.answer)]!;
      expect(
        words.filter((w, i) => i !== Number(next.answer) && w >= key).length,
        id,
      ).toBeGreaterThan(0);
    }
  });

  it("the Extreme drill delivers the replacement in place of the original", () => {
    let seen = 0;
    for (let paper = 1; paper <= 6; paper++) {
      const exam = createModuleTwoDrill("rw", paper, 0, "extreme");
      for (const q of exam.modules[exam.stage]!) {
        const next = DRILL_REPLACEMENTS[q.id.split("-pick-")[1] ?? ""];
        if (!next) continue;
        seen++;
        expect(q.passage).toBe(next.passage);
        expect(q.choices).toEqual(next.choices);
        expect(q.answer).toBe(next.answer);
      }
    }
    expect(seen).toBeGreaterThan(0);
  });
});
