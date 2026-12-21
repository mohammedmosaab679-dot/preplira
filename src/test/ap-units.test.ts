import { describe, expect, it } from "vitest";
import { AP_BANKS, AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { apUnitOf, apUnits, apUnitTotal, buildApUnitSet } from "@/lib/ap-units";
import { apPracticeUnits } from "@/lib/ap-unit-extra";
import { apSecondsPerQuestion } from "@/lib/ap-forms";
import { getApSubject } from "@/lib/ap-content";

/** Its context changes between units each time, so it stays in the timed exams only. */
const LEFT_OUT = ["esc-t-percent-change"];

describe("AP practice by unit", () => {
  it.each([...AP_READY_SUBJECTS])("%s: every question belongs to one listed unit", async (slug) => {
    const bank = await AP_BANKS[slug]();
    const all = [...bank.mcq, ...bank.mcqTemplates];
    const max = getApSubject(slug)!.units.length;
    const missing = all.filter((q) => {
      const unit = apUnitOf(slug, q);
      return !unit || unit > max;
    });
    expect(missing.map((q) => q.id).filter((id) => !LEFT_OUT.includes(id))).toEqual([]);
    const units = apUnits(bank);
    expect(units.reduce((n, u) => n + u.written.length + u.templates.length, 0)).toBe(
      all.length - missing.length,
    );
  });

  it.each([...AP_READY_SUBJECTS])("%s: sets cover a unit once before repeating", async (slug) => {
    for (const unit of await apPracticeUnits(slug)) {
      const total = apUnitTotal(unit);
      const source = new Map(unit.written.map((q) => [q.prompt + q.explanation, q]));
      for (const size of [5, 10, total, Infinity]) {
        const length = Math.min(size, total);
        const sets = Array.from({ length: Math.ceil(total / length) + 1 }, (_, i) =>
          buildApUnitSet(slug, unit, i, size),
        );
        for (const set of sets) {
          expect(set.length).toBe(length);
          // Within one set nothing repeats, even where a new round starts.
          expect(new Set(set.map((q) => q.id.replace(/-q\d+-/, "-") + q.prompt)).size).toBe(length);
        }
        const all = sets.flat();
        expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
        const first = all.slice(0, total).map((q) => q.prompt + q.explanation);
        for (const key of source.keys()) expect(first).toContain(key);
        for (const q of all) {
          expect(new Set(q.choices).size, q.id).toBe(q.choices.length);
          const original = source.get(q.prompt + q.explanation);
          if (original) expect(q.choices[q.answer]).toBe(original.choices[original.answer]);
        }
      }
    }
  });

  it("gives every subject a sensible time per question", () => {
    for (const slug of AP_READY_SUBJECTS) {
      expect(apSecondsPerQuestion(slug), slug).toBeGreaterThanOrEqual(40);
      expect(apSecondsPerQuestion(slug), slug).toBeLessThanOrEqual(180);
    }
  });

  it.each([...AP_READY_SUBJECTS])(
    "%s: every unit has at least 10 different questions",
    async (slug) => {
      for (const unit of await apPracticeUnits(slug)) {
        const total = unit.written.length + unit.templates.length;
        expect(total, unit.name).toBeGreaterThanOrEqual(10);
        const round = buildApUnitSet(slug, unit, 0, total);
        expect(round.length).toBe(total);
        const asked = unit.written.map(
          (q) => (q.passage?.id ?? "") + q.prompt + q.choices.join("|"),
        );
        expect(new Set(asked).size, unit.name).toBe(asked.length);
        for (const q of round) {
          expect(new Set(q.choices).size, q.id).toBe(4);
          expect(q.explanation.length, q.id).toBeGreaterThan(20);
        }
      }
    },
  );

  it("puts well-known sources in the right unit", () => {
    const at = (slug: string, id: string) => apUnitOf(slug, { id, skill: "", passage: { id } });
    expect(at("us-history", "ush-monroe-1823")).toBe(4);
    expect(at("us-history", "ush2-polk-1846")).toBe(5);
    expect(at("us-history", "ush3-chief-joseph-1877")).toBe(6);
    expect(at("us-history", "ush-fdr-1933")).toBe(7);
    expect(at("us-history", "ush-bush-2001")).toBe(9);
    expect(at("world-history", "wh-6")).toBe(1);
    expect(at("world-history", "wh-26")).toBe(5);
    expect(at("latin", "latin-aen-turnus-2")).toBe(5);
    expect(at("english-literature", "eng-lit-kiln-scene")).toBe(3);
  });
});
