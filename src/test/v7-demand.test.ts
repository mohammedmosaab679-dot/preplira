import { writeFileSync } from "node:fs";
import { expect, it } from "vitest";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const mean = (values: number[]) => values.reduce((s, v) => s + v, 0) / values.length;

function measure(version: 6 | 7 | 8) {
  const modules: Record<number, ExamQuestion[]> = { 0: [], 1: [], 3: [], 4: [] };
  const starts: ExamState[] = Array.from({ length: 12 }, (_, i) => i + 1).flatMap((n) => [
    createFreeExam("full", n * 47, 0),
    createAdaptiveExam("full", n * 16, 0),
    createFreshExam(n * 16, 0),
  ]);
  for (const start of starts) {
    let exam = prepareRealisticExam(start, version);
    while (exam.stage < 5) {
      for (const q of exam.modules[exam.stage] ?? []) {
        exam.answers[q.id] = q.answer;
        modules[exam.stage]!.push(q);
      }
      exam = advanceExam(exam, 0);
    }
  }
  const advanced = (stage: number) =>
    (100 * modules[stage]!.filter((q) => q.difficulty === "advanced").length) /
    modules[stage]!.length;
  const passage = (stage: number) => mean(modules[stage]!.map((q) => words(q.passage)));
  const choice = (stage: number) =>
    mean(modules[stage]!.flatMap((q) => q.choices.map((c) => words(c))));
  return {
    rw1: advanced(0),
    rw2: advanced(1),
    math1: advanced(3),
    math2: advanced(4),
    passage1: passage(0),
    passage2: passage(1),
    choice2: choice(1),
    mathPrompt1: mean(modules[3]!.map((q) => words(q.prompt))),
    mathPrompt2: mean(modules[4]!.map((q) => words(q.prompt))),
    steps2: mean(
      modules[4]!.map((q) => (q.explanation.match(/[=⇒→]|so |then |gives/g) ?? []).length),
    ),
  };
}

it("keeps v7 at least as demanding as v6", { timeout: 900000 }, () => {
  const v6 = measure(6);
  const v7 = measure(7);
  if (process.env["DEMAND_REPORT"])
    writeFileSync(process.env["DEMAND_REPORT"], JSON.stringify({ v6, v7 }, null, 1));
  // The hard modules return to at least v3's level.
  expect(v7.rw2).toBeGreaterThanOrEqual(80);
  expect(v7.math2).toBeGreaterThanOrEqual(78);
  // One point or 2% of tolerance for sampling; demand may rise but not fall.
  for (const key of ["rw2", "math2"] as const)
    expect(v7[key], key).toBeGreaterThanOrEqual(v6[key] - 1);
  for (const key of [
    "passage1",
    "passage2",
    "choice2",
    "mathPrompt1",
    "mathPrompt2",
    "steps2",
  ] as const)
    expect(v7[key], key).toBeGreaterThanOrEqual(v6[key] * 0.98);
});

it("keeps v8 at least as demanding as v7", { timeout: 900000 }, () => {
  const v7 = measure(7);
  const v8 = measure(8);
  if (process.env["DEMAND_REPORT"])
    writeFileSync(process.env["DEMAND_REPORT"] + ".v8", JSON.stringify({ v7, v8 }, null, 1));
  for (const key of ["rw1", "rw2", "math1", "math2"] as const)
    expect(v8[key], key).toBeGreaterThanOrEqual(v7[key] - 1);
  for (const key of [
    "passage1",
    "passage2",
    "choice2",
    "mathPrompt1",
    "mathPrompt2",
    "steps2",
  ] as const)
    expect(v8[key], key).toBeGreaterThanOrEqual(v7[key] * 0.98);
});
