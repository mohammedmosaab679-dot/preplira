import { describe, it, expect } from "vitest";
import { actForm, actFormsForSeries, actCatalogCapacity, actRandom } from "@/lib/act-forms";
import { ACT_MATH_FAMILIES } from "@/lib/act-math-families";
import { ACT_MATH_EXTRA } from "@/lib/act-math-extra";
import { ACT_STUDIES } from "@/lib/act-science-studies";
import { ACT_SCIENCE_EXTRA } from "@/lib/act-science-extra";
import { ACT_ENGLISH_POOL } from "@/lib/act-english-pool";
import { ACT_READING_POOL } from "@/lib/act-reading-pool";
import type { TrackQuestion } from "@/lib/track-questions";

function key(q: TrackQuestion) {
  // Ignore IDs, numbered underlines and option positions. Include data and context:
  // a generic reading stem, by itself, is not a question.
  const p = q.passage;
  return JSON.stringify([
    p?.paragraphs?.map((x) => x.replace(/\[\[\d+\|([^\]]+)\]\]/g, "$1")),
    p?.table,
    p?.tables,
    q.prompt,
    q.ref ? q.choices.slice(1).sort() : undefined,
  ]);
}
describe("ACT bank quality", () => {
  it("checks every written passage and the references used in the test player", () => {
    for (const [sets, count, min] of [
      [ACT_ENGLISH_POOL, 10, 280],
      [ACT_READING_POOL, 9, 600],
    ] as const) {
      for (const set of sets) {
        const text = set.passage.paragraphs!.join(" ");
        expect(
          text.replace(/\[\[\d+\|([^\]]+)\]\]/g, "$1").split(/\s+/).length,
          set.id,
        ).toBeGreaterThanOrEqual(min);
        expect(set.questions.length, set.id).toBe(count);
        for (const [i, q] of set.questions.entries()) {
          expect(q.choices[q.answer]?.trim(), q.id).toBeTruthy();
          expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
          expect(q.explanation.trim().split(/\s+/).length, q.id).toBeGreaterThanOrEqual(12);
          if (q.ref) {
            expect(q.ref, q.id).toBe(i + 1);
            expect(text.split("[[" + q.ref + "|").length, q.id).toBe(2);
            expect(q.choices[0], q.id).toBe("NO CHANGE");
          } else expect(q.prompt.trim(), q.id).toBeTruthy();
        }
      }
    }
  });
  it("checks the added generators over 300 seeds", () => {
    for (const f of [...ACT_MATH_EXTRA, ...ACT_SCIENCE_EXTRA, ...ACT_STUDIES]) {
      const variants = new Set<string>();
      for (let seed = 1; seed <= 300; seed++) {
        const item = f.make(actRandom(7919 * seed + 13));
        const qs = "questions" in item ? item.questions : [item];
        if ("questions" in item) expect(qs.length).toBeGreaterThanOrEqual(7);
        variants.add(JSON.stringify("questions" in item ? item.passage : item.prompt));
        for (const q of qs) {
          expect(new Set([q.answer, ...q.wrong]).size, f.id).toBe(4);
          expect(q.explanation.split(/\s+/).length, f.id).toBeGreaterThanOrEqual(12);
          expect(q.prompt, f.id).not.toMatch(/NaN|undefined|Infinity/);
        }
      }
      expect(variants.size, f.id).toBeGreaterThanOrEqual(12);
    }
  });
});
it("uses the full bank capacity without repeating content across either series", () => {
  const seenQuestions = new Set<string>();
  const seenFamilies = new Set<string>();
  const math = new Map(ACT_MATH_FAMILIES.map((f) => [f.id, f.level]));
  expect(math.size).toBeGreaterThanOrEqual(680);
  expect(actFormsForSeries(1) + actFormsForSeries(2)).toBe(actCatalogCapacity());
  for (const series of [1, 2] as const) {
    for (let n = 1; n <= actFormsForSeries(series); n++) {
      const { sections } = actForm(series, n);
      for (const [i, q] of sections.math.entries()) {
        const id = q.id.split("-ma-")[1]!;
        expect(math.get(id), id).toBe(i < 15 ? 1 : i < 33 ? 2 : 3);
        expect(q.choices[q.answer]?.trim(), q.id).toBeTruthy();
        expect(new Set(q.choices).size, q.id).toBe(4);
        expect(q.explanation.trim(), q.id).toBeTruthy();
        if (q.passage?.table)
          expect(
            q.passage.table.rows.every((row) => row.length === q.passage!.table!.headers.length),
            q.id,
          ).toBe(true);
      }
      for (const [section, qs] of Object.entries(sections)) {
        const families = new Set<string>();
        for (const q of qs) {
          const k = key(q);
          expect(seenQuestions.has(k), q.id).toBe(false);
          seenQuestions.add(k);
          const source =
            section === "math" ? q.id.split("-ma-")[1]! : q.passage!.id.replace(/^act\d-f\d+-/, "");
          families.add(section + ":" + source);
        }
        expect(families.size, section).toBe(
          ({ math: 45, english: 5, reading: 4, science: 6 } as Record<string, number>)[section],
        );
        for (const id of families) {
          expect(seenFamilies.has(id), id).toBe(false);
          seenFamilies.add(id);
        }
      }
    }
  }
});
