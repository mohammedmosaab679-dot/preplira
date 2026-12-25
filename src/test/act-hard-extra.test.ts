import { describe, expect, it } from "vitest";
import { actForm, actFormsForSeries } from "@/lib/act-forms";
import { ACT_HARD_EXTRA } from "@/lib/act-hard-extra";
import { actPracticePool } from "@/lib/act-practice";

const areas = ["reading", "english", "biology"] as const;

describe("hard ACT questions for the bank and practice", () => {
  it.each(areas)("%s: four different choices, one key, and no giveaway by length", (area) => {
    const questions = ACT_HARD_EXTRA[area]!;
    const places = [0, 0, 0, 0];
    let longest = 0;
    for (const q of questions) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
      places[q.answer]! += 1;
      const lengths = q.choices.map((c) => c.length);
      const max = Math.max(...lengths);
      if (lengths[q.answer] === max && lengths.filter((l) => l === max).length === 1) longest++;
    }
    expect(longest / questions.length).toBeLessThanOrEqual(0.3);
    for (const n of places) expect(n / questions.length).toBeGreaterThanOrEqual(0.1);
  });

  it("marks every underlined portion in its passage", () => {
    for (const q of ACT_HARD_EXTRA.english!) {
      if (!q.ref) continue;
      expect(q.passage!.paragraphs!.join("\n"), q.id).toContain(`[[${q.ref}|`);
    }
  });

  it("is in the practice pool once and never in a timed test", () => {
    for (const area of areas) {
      const ids = new Set(ACT_HARD_EXTRA[area]!.map((q) => q.id));
      expect(actPracticePool(area).filter((q) => ids.has(q.id)).length).toBe(ids.size);
    }
    for (const series of [1, 2] as const)
      for (let form = 1; form <= Math.min(12, actFormsForSeries(series)); form++) {
        const { sections } = actForm(series, form);
        for (const q of [...sections.english, ...sections.reading])
          expect(q.passage?.title ?? "", q.id).not.toMatch(
            /Tolland|Calder|Dial Tone|Moon’s Hours|Splices/,
          );
      }
  });
});
