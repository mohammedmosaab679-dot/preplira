import { expect, it } from "vitest";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { advanceExam, createFreeExam, prepareRealisticExam } from "@/lib/exam-engine";
import { auditExamRepetition } from "@/lib/exam-repetition-audit";
import type { ExamQuestion } from "@/lib/exam-bank";
it("reduces repeated text and structures without hiding ordinary SAT skill coverage", () => {
  const report = ([4, 5] as const).map((version) => {
    const rw: ExamQuestion[][] = [],
      math: ExamQuestion[][] = [];
    for (let i = 1; i <= 20; i++) {
      let e = prepareRealisticExam(createFreeExam("full", i * 13, 0), version);
      while (e.stage < 5) {
        for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = q.answer;
        e = advanceExam(e, 0);
      }
      rw.push([...e.modules[0]!, ...e.modules[1]!]);
      math.push([...e.modules[3]!, ...e.modules[4]!]);
    }
    return { version, rw: auditExamRepetition(rw), math: auditExamRepetition(math) };
  });
  const before = report[0]!,
    after = report[1]!;
  expect(after.rw.withinPaperDuplicates).toBe(0);
  expect(after.math.withinPaperDuplicates).toBe(0);
  expect(after.rw.meanSharedQuestions).toBeLessThan(before.rw.meanSharedQuestions * 0.9);
  expect(after.rw.meanSharedStructures).toBeLessThan(before.rw.meanSharedStructures);
  expect(after.math.meanSharedStructures).toBeLessThan(before.math.meanSharedStructures);
  expect(after.rw.distinctTypeSequences).toBeGreaterThan(before.rw.distinctTypeSequences);
  expect(after.math.maxSharedStructures).toBeLessThan(before.math.maxSharedStructures);
  writeFileSync(join(tmpdir(), "preplira-v5-repetition.json"), JSON.stringify(report, null, 2));
}, 120000);
