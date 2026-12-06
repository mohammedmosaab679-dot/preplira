import { expect, it } from "vitest";
import { mkdirSync, writeFileSync } from "node:fs";
import type { ExamQuestion } from "@/lib/exam-bank";
import { advanceExam, createFreeExam, createFreshExam, prepareRealisticExam } from "@/lib/exam-engine";
import { mathShapeKey } from "@/lib/math-shapes";

// Same four 12-test runs and Math measures as the variety lock. Compare with
// v20 directly: passing the older broad ceilings alone is insufficient for v21.
const bag = (q: ExamQuestion) => new Set(q.prompt
  .replace(/\p{Lu}\p{Ll}+ \p{Lu}\p{Ll}+/gu, " ").toLowerCase()
  .replace(/[−-]?\d[\d,.]*/g, " # ").replace(/[^\p{Ll}#\s]/gu, " ")
  .split(/\s+/).filter(word => word.length > 2 || word === "#"));
function alike(a: Set<string>, b: Set<string>) {
  if (Math.min(a.size, b.size) < 0.75 * Math.max(a.size, b.size)) return false;
  let shared = 0;
  for (const word of a) if (b.has(word)) shared++;
  return shared / (a.size + b.size - shared || 1) >= 0.75;
}
function measure(version: 20 | 21) {
  const runs = [
    (n: number) => createFreeExam("full", n, 0),
    (n: number) => createFreeExam("full", n + 200, 0),
    (n: number) => createFreeExam("full", n + 451, 0),
    (n: number) => createFreshExam(n, 0),
  ].map(make => {
    const keys = new Set<string>(), texts = new Set<string>();
    const bags: Set<string>[] = [], structure: number[] = [], exact: number[] = [];
    let within = 0;
    for (let n = 1; n <= 12; n++) {
      let exam = prepareRealisticExam(make(n), version);
      const qs: ExamQuestion[] = [];
      while (exam.stage < 5) {
        const module = exam.modules[exam.stage] ?? [];
        if (exam.stage >= 3) qs.push(...module);
        for (const q of module) exam.answers[q.id] = q.answer;
        exam = advanceExam(exam, 0);
      }
      const own = qs.map(q => ({ words: bag(q), key: mathShapeKey(q), text: q.passage + q.prompt }));
      structure.push(100 * own.filter(q => keys.has(q.key) || bags.some(other => alike(q.words, other))).length / own.length);
      exact.push(100 * own.filter(q => texts.has(q.text)).length / own.length);
      own.forEach((q, i) => { if (own.slice(0, i).some(other => alike(q.words, other.words))) within++; });
      own.forEach(q => { keys.add(q.key); texts.add(q.text); bags.push(q.words); });
    }
    return { structure, exact, within, distinct: keys.size };
  });
  const avg = (values: number[]) => Math.round(10 * values.reduce((a, b) => a + b, 0) / values.length) / 10;
  return {
    test2: avg(runs.map(r => r.structure[1]!)), test4: avg(runs.map(r => r.structure[3]!)),
    test6: avg(runs.map(r => r.structure[5]!)), test12: avg(runs.map(r => r.structure[11]!)),
    exactTest6: avg(runs.map(r => r.exact[5]!)), withinOneTest: runs.reduce((sum, r) => sum + r.within, 0),
    distinct: avg(runs.map(r => r.distinct)),
  };
}
it("v21 keeps within-sitting and 12-test Math repeats no worse than v20", () => {
  const v20 = measure(20), v21 = measure(21);
  mkdirSync("reports", { recursive: true });
  writeFileSync("reports/v21-repeat-comparison.json", JSON.stringify({ v20, v21 }, null, 2));
  expect(v21.withinOneTest).toBeLessThanOrEqual(v20.withinOneTest);
  expect(v21.test12).toBeLessThanOrEqual(v20.test12);
}, 900000);
