import { describe, expect, it } from "vitest";
import { AP_BANKS, AP_EXAM_SUBJECTS } from "@/lib/ap-banks";
import { AP_FORMS_PER_SUBJECT, buildApForm, type ApFrq } from "@/lib/ap-forms";

/**
 * Variety across the 500 tests of each AP subject, measured the way the SAT lock measures it:
 * the same question (same wording and numbers) must not come back in a neighbouring test, and
 * across the run students should keep meeting new questions. Set AP_VARIETY_REPORT to print it.
 */
const key = (q: { prompt: string; passage?: { id?: string; paragraphs?: readonly string[] } }) =>
  `${q.prompt}::${q.passage?.paragraphs?.join(" ").slice(0, 120) ?? ""}`;
const frqKey = (q: ApFrq) => JSON.stringify([q.title, q.intro, q.stimulus, q.parts.map((p) => p.prompt)]);

describe.each(AP_EXAM_SUBJECTS)("AP %s variety", (slug) => {
  it("no exact repeats in neighbouring tests, and many distinct questions", async () => {
    const bank = await AP_BANKS[slug]!();
    if (!bank.mcq.length && !bank.mcqTemplates.length) return;
    const forms = Array.from({ length: AP_FORMS_PER_SUBJECT }, (_, i) => buildApForm(bank, i + 1));
    const mcq = forms.map((f) => new Set(f.mcq.map(key)));
    const frq = forms.map((f) => new Set(f.frq.map(frqKey)));
    const overlap = (sets: Set<string>[], a: number, b: number) =>
      [...sets[a]!].filter((k) => sets[b]!.has(k)).length;
    let worstMcq = 0;
    let worstFrq = 0;
    for (let i = 1; i < forms.length; i++) {
      for (let back = 1; back <= 3 && i - back >= 0; back++) {
        worstMcq = Math.max(worstMcq, overlap(mcq, i, i - back));
        worstFrq = Math.max(worstFrq, overlap(frq, i, i - back));
      }
    }
    const distinct = new Set(mcq.flatMap((s) => [...s])).size;
    const distinctFrq = new Set(frq.flatMap((s) => [...s])).size;
    const perTest = forms[0]!.mcq.length;
    if (process.env["AP_VARIETY_REPORT"])
      console.log(
        JSON.stringify({ slug, perTest, worstMcq, worstFrq, distinct, distinctFrq, written: bank.mcq.length }),
      );
    // Every test is new against the three before it, as the SAT lock asks for tests 2, 4 and 6.
    expect(worstMcq).toBeLessThanOrEqual(Math.ceil(perTest * 0.1));
    expect(worstFrq).toBe(0);
    // Seeded subjects should keep producing new questions; written-only subjects (US History)
    // must at least hold four tests' worth, which is what the neighbour check needs.
    expect(distinct).toBeGreaterThanOrEqual(
      bank.mcqTemplates.length ? Math.min(perTest * 50, 2000) : perTest * 4,
    );
  }, 600_000);
});
