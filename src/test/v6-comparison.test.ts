import { expect, it } from "vitest";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { advanceExam, createFreeExam, prepareRealisticExam } from "@/lib/exam-engine";
import { auditExamRepetition } from "@/lib/exam-repetition-audit";
import type { ExamQuestion } from "@/lib/exam-bank";
it("checks v6 variety and actual graph-choice availability across complete sittings", () => {
  const report = ([5, 6] as const).map((version) => {
    const rw: ExamQuestion[][] = [],
      math: ExamQuestion[][] = [];
    for (let i = 1; i <= 40; i++) {
      let e = prepareRealisticExam(createFreeExam("full", i * 13, 0), version);
      while (e.stage < 5) {
        for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = q.answer;
        e = advanceExam(e, 0);
      }
      rw.push([...e.modules[0]!, ...e.modules[1]!]);
      math.push([...e.modules[3]!, ...e.modules[4]!]);
    }
    return {
      version,
      rw: auditExamRepetition(rw),
      math: auditExamRepetition(math),
      graphChoices: math.flat().filter((q) => q.choiceFigures?.length).length,
      newEnglish: rw.flat().filter((q) => q.id.includes("reasoning-rw-v6")).length,
      longChoices: rw.flat().filter((q) => q.choices.some((c) => c.split(/\s+/).length > 30))
        .length,
      unnecessaryShift: math.flat().filter((q) => q.prompt.includes("are opposites after")).length,
    };
  });
  writeFileSync(join(tmpdir(), "preplira-v6-comparison.json"), JSON.stringify(report, null, 2));
  const before = report[0]!,
    after = report[1]!;
  expect(after.rw.withinPaperDuplicates).toBe(0);
  expect(after.math.withinPaperDuplicates).toBe(0);
  expect(after.graphChoices).toBeGreaterThan(0);
  expect(after.newEnglish).toBeGreaterThan(0);
  expect(after.longChoices).toBeGreaterThan(before.longChoices);
  expect(after.math.meanSharedStructures).toBeLessThan(before.math.meanSharedStructures);
  expect(after.unnecessaryShift).toBe(0);
}, 120000);
