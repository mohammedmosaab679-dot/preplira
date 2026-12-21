import { describe, expect, it } from "vitest";
import { AP_BANKS, AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { apUnitOf, apUnits, apUnitSetCount, buildApUnitSet } from "@/lib/ap-units";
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
    for (const unit of apUnits(await AP_BANKS[slug]())) {
      const count = apUnitSetCount(slug, unit);
      const round = Array.from({ length: count }, (_, i) => buildApUnitSet(slug, unit, i));
      const ids = round.flat().map((q) => q.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.length).toBe(unit.written.length + unit.templates.length);
      const source = new Map(unit.written.map((q) => [q.prompt + q.explanation, q]));
      const home = new Map<string, number>();
      round.forEach((set, at) => {
        for (const q of set) {
          expect(new Set(q.choices).size, q.id).toBe(q.choices.length);
          const original = source.get(q.prompt + q.explanation);
          if (original) expect(q.choices[q.answer]).toBe(original.choices[original.answer]);
          if (q.passage && original) {
            expect(home.get(q.passage.id) ?? at, q.id).toBe(at);
            home.set(q.passage.id, at);
          }
        }
      });
      const again = buildApUnitSet(slug, unit, count);
      expect(again.length).toBe(round[0]!.length);
    }
  });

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
