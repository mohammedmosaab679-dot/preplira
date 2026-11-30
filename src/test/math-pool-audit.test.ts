import { auditExamRepetition } from "@/lib/exam-repetition-audit";
import { it, expect } from "vitest";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  createFreeExam,
  createAdaptiveExam,
  prepareRealisticExam,
  advanceExam,
} from "@/lib/exam-engine";
import { mathShapeKey } from "@/lib/math-shapes";
import { practicePromptKey, practiceFamily } from "@/lib/practice-variety";
import type { ExamQuestion } from "@/lib/exam-bank";
export function sequenceAudit(papers: ExamQuestion[][]) {
  const seenText = new Set<string>(),
    seenShape = new Set<string>();
  return papers.map((qs) => {
    let text = 0,
      shape = 0;
    for (const q of qs) {
      const t = practicePromptKey(q),
        s = q.section === "math" ? mathShapeKey(q) : practiceFamily(q);
      if (seenText.has(t)) text++;
      if (seenShape.has(s)) shape++;
    }
    for (const q of qs) {
      seenText.add(practicePromptKey(q));
      seenShape.add(q.section === "math" ? mathShapeKey(q) : practiceFamily(q));
    }
    return { text, shape, total: qs.length };
  });
}
it("protects v8 variety, English, and coverage across a 400-sitting before/after audit", () => {
  const results = ([8, 9] as const).map((version) => {
    const paths = (
      [
        { kind: "free", count: 200, strong: true },
        { kind: "adaptive", count: 100, strong: true },
        { kind: "adaptive", count: 100, strong: false },
      ] as const
    ).map((path) => {
      const math: ExamQuestion[][] = [],
        rw: ExamQuestion[][] = [];
      let newMath = 0;
      for (let n = 1; n <= path.count; n++) {
        let e = prepareRealisticExam(
          path.kind === "free" ? createFreeExam("full", n, 0) : createAdaptiveExam("full", n, 0),
          version,
        );
        while (e.stage < 5) {
          if (path.strong) for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = q.answer;
          e = advanceExam(e, 0);
        }
        const mq = [...e.modules[3]!, ...e.modules[4]!];
        math.push(mq);
        rw.push([...e.modules[0]!, ...e.modules[1]!]);
        newMath += mq.filter((q) => q.id.includes("satfam~v9-")).length;
        if (version === 9) {
          expect(mq.filter((q) => q.input === "number")).toHaveLength(11);
          expect(new Set(mq.map(mathShapeKey)).size).toBe(44);
        }
      }
      const sequence = sequenceAudit(math),
        rseq = sequenceAudit(rw);
      const wording = new Set(math.flat().map((q) => q.prompt.replace(/\d+(?:\.\d+)?/g, "#"))).size;
      return {
        kind: path.kind,
        strong: path.strong,
        math: sequence,
        english: rseq,
        typed: math.flat().filter((q) => q.input === "number").length / math.flat().length,
        newMath,
        wording,
        comparison: auditExamRepetition(math),
        englishText: rw.map((qs) => qs.map((q) => JSON.stringify(q)).join("|")),
      };
    });
    return { version, paths };
  });
  const output = results.map((r) => ({ ...r, paths: r.paths.map(({ englishText, ...p }) => p) }));
  writeFileSync(
    join(tmpdir(), "preplira-v9-pool-comparison.json"),
    JSON.stringify(output, null, 2),
  );
  for (let p = 0; p < 3; p++) {
    const before = results[0]!.paths[p]!,
      after = results[1]!.paths[p]!;
    expect(after.englishText).toEqual(before.englishText);
    expect(after.comparison.withinPaperDuplicates).toBe(0);
    expect(after.comparison.meanSharedStructures).toBeLessThan(
      before.comparison.meanSharedStructures,
    );
    expect(after.comparison.maxSharedStructures).toBeLessThanOrEqual(
      before.comparison.maxSharedStructures,
    );
    const early = (seq: typeof after.math) => seq.slice(1, 12).reduce((s, q) => s + q.shape, 0);
    expect(early(after.math)).toBeLessThan(early(before.math));
    expect(after.wording).toBeGreaterThanOrEqual(before.wording);
    expect(after.newMath).toBeGreaterThan(100);
  }
}, 180000);
