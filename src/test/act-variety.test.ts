import { describe, it, expect } from "vitest";
import { actForm, ACT_FORMS_PER_SERIES, actRandom } from "@/lib/act-forms";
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
it("checks 12-form windows across both complete series", { timeout: 180000 }, () => {
  const other = new Map<number, Set<string>>();
  for (const s of [1, 2] as const) {
    const history = new Map<string, number>();
    const families = new Map<string, number>();
    const math = new Map(ACT_MATH_FAMILIES.map((f) => [f.id, f.level]));
    // ACT-native and shared (SAT-style, at most a third of each band) families; v27 is unreleased.
    expect(math.size).toBeGreaterThanOrEqual(680);
    const sampled = new Set<string>();
    for (let n = 1; n <= ACT_FORMS_PER_SERIES; n++) {
      const { sections } = actForm(s, n);
      const written = new Set<string>();
      let repeated = 0;
      for (const [i, q] of sections.math.entries()) {
        const id = q.id.split("-ma-")[1]!;
        if (math.get(id) !== (i < 15 ? 1 : i < 33 ? 2 : 3))
          throw Error("Unexpected math level " + id);
        if (sampled.has(id)) repeated++;
        sampled.add(id);
        if (!q.choices[q.answer]?.trim() || new Set(q.choices).size !== 4 || !q.explanation.trim())
          throw Error(q.id);
        if (
          q.passage?.table &&
          q.passage.table.rows.some((row) => row.length !== q.passage!.table!.headers.length)
        )
          throw Error("Incomplete table " + q.id);
      }
      // No Math template returns in the first six tests; later tests reuse templates with new numbers.
      if (n <= 6) expect(repeated, `math families reused by test ${n}`).toBe(0);
      for (const [section, qs] of Object.entries(sections)) {
        const here = new Set<string>();
        for (const q of qs) {
          const k = key(q);
          if (here.has(k) || n - (history.get(k) ?? -12) < 12)
            throw Error(`ACT ${s}/${n} ${section}: repeated ${q.id} from ${history.get(k)}`);
          here.add(k);
          history.set(k, n);
          if (section === "english" || section === "reading") written.add(k);
        }
        if (section === "math" || section === "science") {
          const ids = new Set(qs.map((q) => (q.passage?.id ?? q.id).replace(/^act\d-f\d+-/, "")));
          for (const id of ids) {
            if (n - (families.get(id) ?? -12) < (section === "math" ? 2 : 12))
              throw Error("Early template repeat " + id);
            families.set(id, n);
          }
        }
      }
      if (s === 1) other.set(n, written);
      else if ([...written].some((k) => other.get(n)!.has(k)))
        throw Error("Written overlap across series at " + n);
    }
  }
});
