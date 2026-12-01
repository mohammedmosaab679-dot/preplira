import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  advanceExam,
  createAdaptiveExam,
  createAdaptiveSectionExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";
import type { ExamQuestion } from "@/lib/exam-bank";

// Deliberately separate from the picker's own comparison: consecutive five-word runs after
// removing capitalized words and digits, so swapped names and numbers cannot hide a repeat.
// Stock SAT phrasing that unrelated problems share.
const STOCK =
  /the function \w is defined by|what is the value of|the equation|has two real solutions|what is the (sum|product) of/gi;
const runs = (q: ExamQuestion) => {
  const words = (q.section === "rw" ? q.passage : q.prompt)
    .replace(STOCK, " ")
    .replace(/\p{Lu}[\p{L}’']*/gu, " ")
    .replace(/[^\p{Ll}\s]/gu, " ")
    .split(/\s+/)
    // Single letters are variables, not wording.
    .filter((word) => word.length > 1);
  return new Set(words.slice(0, -4).map((_, i) => words.slice(i, i + 5).join(" ")));
};
const alike = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const run of a) if (b.has(run)) shared++;
  return shared / Math.max(1, Math.min(a.size, b.size));
};

function sit(start: ExamState, strong: boolean, version: 6 | 12 = 12) {
  let exam = prepareRealisticExam(start, version);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return exam;
}
const starts: [string, ExamState, boolean][] = Array.from({ length: 12 }, (_, i) => i + 1).flatMap(
  (n) => [
    [`free ${n * 51}`, createFreeExam("full", n * 51, 0), true],
    [`adaptive strong ${n * 16}`, createAdaptiveExam("full", n * 16, 0), true],
    [`adaptive weak ${n * 15}`, createAdaptiveExam("full", n * 15, 0), false],
    [`new ${n * 16}`, createFreshExam(n * 16, 0), true],
    [`english ${n * 8}`, createAdaptiveSectionExam("rw", n * 8, 0), false],
    [`math ${n * 8}`, createAdaptiveSectionExam("math", n * 8, 0), true],
  ],
);

describe("Same-test repeats", { timeout: 900000 }, () => {
  const sittings = starts.map(([name, start, strong]) => ({ name, exam: sit(start, strong) }));

  function repeats(exams: { name: string; exam: ExamState }[]) {
    const found: string[] = [];
    for (const { name, exam } of exams) {
      const questions = examQuestions(exam).map((q) => ({ q, r: runs(q) }));
      questions.forEach(({ q, r }, i) =>
        questions.slice(0, i).forEach((other) => {
          // Very short texts have too few runs to compare this way.
          if (q.section !== other.q.section || Math.min(r.size, other.r.size) < 6) return;
          if (alike(r, other.r) >= 0.5)
            found.push(
              `${name} [${q.skill}] ${(q.passage || q.prompt).slice(0, 110)} <> ${(other.q.passage || other.q.prompt).slice(0, 110)}`,
            );
        }),
      );
    }
    return found;
  }

  it("never shows a passage or problem twice in one test under new names or numbers", () => {
    expect(repeats(sittings).slice(0, 8)).toEqual([]);
  });

  it("uses a check that does catch the repeats v6 had", () => {
    const old = starts
      .slice(0, 12)
      .map(([name, start, strong]) => ({ name, exam: sit(start, strong, 6) }));
    const found = repeats(old);
    if (process.env["REPEAT_REPORT"])
      writeFileSync(process.env["REPEAT_REPORT"], `v6: ${found.length} in ${old.length} tests`);
    expect(found.length).toBeGreaterThan(20);
  });

  it("still builds full modules whose credits verify", () => {
    for (const { exam } of sittings) {
      for (const [stage, size] of [
        [0, 27],
        [1, 27],
        [3, 22],
        [4, 22],
      ] as const)
        if (exam.modules[stage]?.length) expect(exam.modules[stage]).toHaveLength(size);
      const questions = examQuestions(exam);
      const right = questions.filter((q) => exam.answers[q.id] === q.answer).length;
      const grade = gradeCreditExam({
        mode: exam.mode!,
        seed: exam.seed,
        adaptive: exam.adaptive !== false,
        answers: exam.answers,
        questionIds: questions.map((q) => q.id),
      });
      expect(grade.correct).toBe(right);
      expect(questions.every((q) => q.id.startsWith("realism-v12-"))).toBe(true);
    }
  });
});
