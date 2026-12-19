import { describe, expect, it } from "vitest";
import { AP_FORMS_PER_SUBJECT, apPlan, apRandom, buildApForm, type ApBank } from "@/lib/ap-forms";
import { AP_BANKS, AP_EXAM_SUBJECTS } from "@/lib/ap-banks";

const POSITION =
  /\b(?:choice|option|answer) [A-D]\b|\bthe (?:first|second|third|fourth|last) (?:choice|option)\b/i;
const words = (s: string) => s.trim().split(/\s+/).length;

describe.each(AP_EXAM_SUBJECTS)("AP %s", (slug) => {
  let bank: ApBank;
  it("loads its bank", async () => {
    bank = await AP_BANKS[slug]();
    expect(bank.slug).toBe(slug);
  });

  it("written multiple choice is sound", () => {
    let longest = 0;
    for (const q of bank.mcq) {
      expect(q.choices.length, q.id).toBe(4);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      expect(q.answer >= 0 && q.answer < 4, q.id).toBe(true);
      expect(words(q.explanation), q.id).toBeGreaterThanOrEqual(12);
      expect(q.explanation, q.id).not.toMatch(POSITION);
      const l = q.choices.map((c) => c.trim().length);
      if (l[q.answer] === Math.max(...l) && l.filter((x) => x === l[q.answer]).length === 1)
        longest++;
    }
    if (bank.mcq.length >= 20)
      expect(longest / bank.mcq.length, "key is the longest choice").toBeLessThanOrEqual(0.3);
    expect(new Set(bank.mcq.map((q) => q.id)).size).toBe(bank.mcq.length);
  });

  it("templates work for 200 seeds and vary", () => {
    for (const t of bank.mcqTemplates) {
      const prompts = new Set<string>();
      for (let i = 1; i <= 200; i++) {
        let d;
        try {
          d = t.make(apRandom(i * 7919 + 3));
        } catch {
          continue;
        }
        expect(new Set([d.answer, ...d.wrong].map((c) => c.trim())).size, t.id).toBe(4);
        expect(words(d.explanation), t.id).toBeGreaterThanOrEqual(12);
        expect(d.explanation, t.id).not.toMatch(POSITION);
        expect(d.prompt + d.answer + d.wrong.join(""), t.id).not.toMatch(/NaN|undefined|Infinity/);
        prompts.add(d.prompt + JSON.stringify(d.passage ?? ""));
      }
      expect(prompts.size, `${t.id} variety`).toBeGreaterThanOrEqual(10);
    }
  });

  it("free-response questions have scoring guidelines and samples", () => {
    const all = [
      ...bank.frq,
      ...bank.frqTemplates.flatMap((t) =>
        [1, 2, 3, 4, 5].map((i) => ({ ...t.make(apRandom(i * 104729)), id: t.id })),
      ),
    ];
    for (const q of all) {
      expect(q.parts.length, q.id).toBeGreaterThanOrEqual(1);
      const points = q.parts.reduce((s, p) => s + p.guide.length, 0);
      expect(points, q.id).toBeGreaterThanOrEqual(3);
      expect(points, q.id).toBeLessThanOrEqual(15);
      for (const p of q.parts) {
        expect(p.prompt.trim(), q.id).toBeTruthy();
        expect(p.guide.length, q.id).toBeGreaterThanOrEqual(1);
        expect(words(p.sample), q.id).toBeGreaterThanOrEqual(8);
        expect(JSON.stringify(p), q.id).not.toMatch(/NaN|undefined|Infinity/);
      }
    }
  });

  it("every test builds at full length", () => {
    const ready =
      bank.mcq.length + bank.mcqTemplates.length > 0 &&
      bank.frq.length + bank.frqTemplates.length > 0;
    if (!ready) return;
    const plan = apPlan(slug);
    for (let n = 1; n <= AP_FORMS_PER_SUBJECT; n++) {
      const form = buildApForm(bank, n);
      expect(form.mcq.length, `${slug} ${n}`).toBe(plan.mcq.count);
      expect(form.frq.length, `${slug} ${n}`).toBe(plan.frq.count);
      expect(new Set(form.mcq.map((q) => q.id)).size).toBe(form.mcq.length);
      expect(
        new Set(form.mcq.map((q) => q.prompt + q.choices.join())).size,
        `${slug} ${n} repeats`,
      ).toBe(form.mcq.length);
    }
  });
});
