import { expect, it } from "vitest";
import { mkdirSync, writeFileSync } from "node:fs";
import type { ExamQuestion } from "@/lib/exam-bank";
import { advanceExam, createAdaptiveExam, createFreshExam, prepareRealisticExam } from "@/lib/exam-engine";
import { mathShapeKey } from "@/lib/math-shapes";
// Looser "same structure" test than the lock: keeps math symbols, masks numbers and names.
const sig = (q: ExamQuestion) => new Set(q.prompt.toLowerCase().replace(/\d[\d,.]*/g, "#")
  .replace(/\b[a-z]\b(?=\()/g, "F").match(/[a-z]{3,}|F\(|[²³√|π≤≥<>]|#/g) ?? []);
const sim = (a: Set<string>, b: Set<string>) => { let s = 0; for (const w of a) if (b.has(w)) s++; return s / (a.size + b.size - s || 1); };
for (const version of [20, 21] as const) it(`v${version} concepts`, () => {
  const pairs = new Map<string, { n: number; a: string; b: string }>();
  let sittings = 0;
  for (let n = 1; n <= 40; n++) for (const [make, strong] of [[createFreshExam, true], [(k: number) => createAdaptiveExam("full", k, 0), false]] as const) {
    let exam = prepareRealisticExam((make as (k: number, t?: number) => ReturnType<typeof createFreshExam>)(n, 0), version);
    const qs: ExamQuestion[] = [];
    while (exam.stage < 5) { const m = exam.modules[exam.stage] ?? []; if (exam.stage >= 3) qs.push(...m);
      for (const q of m) exam.answers[q.id] = (exam.stage === 3 && !strong) ? "x" : q.answer; exam = advanceExam(exam, 0); }
    sittings++;
    qs.forEach((q, i) => qs.slice(0, i).forEach(o => {
      if (sim(sig(q), sig(o)) < 0.5) return;
      const ka = mathShapeKey(o), kb = mathShapeKey(q); if (ka === kb) return;
      const key = [ka, kb].sort().join("  <>  ");
      const e = pairs.get(key) ?? { n: 0, a: o.prompt.replace(/\n/g, " / "), b: q.prompt.replace(/\n/g, " / ") }; e.n++; pairs.set(key, e);
    }));
  }
  const list = [...pairs].sort((x, y) => y[1].n - x[1].n);
  const total = list.reduce((s, [, e]) => s + e.n, 0);
  if (version === 21) expect(total / sittings).toBeLessThan(0.5);
  mkdirSync("reports", { recursive: true });
  writeFileSync(`reports/v${version}-concept-results.md`, `# Same-structure pairs inside one sitting (Math M1+M2)\n${sittings} sittings, ${total} pairs, ${(total / sittings).toFixed(2)} per sitting\n\n` +
    list.map(([k, e]) => `- ${e.n}x ${k}\n  - ${e.a}\n  - ${e.b}`).join("\n"));
}, 900000);
