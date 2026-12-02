import { describe, expect, it } from "vitest";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import { familyShape } from "@/lib/math-shapes";
import { V17_MATH } from "@/lib/v17-math";
import { V17_READING_DISTRACTORS } from "@/lib/v17-reading";

function sit(start: ExamState, strong = true, version: 16 | 17 = 17) {
  let exam = prepareRealisticExam(start, version);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return exam;
}
const words = (s: string) => s.trim().split(/\s+/).length;

describe("v17 Math families", () => {
  it.each(V17_MATH.map((f) => [f.id, f] as const))("%s is long, clean and checked", (_, f) => {
    let made = 0;
    for (let seed = 1; seed <= 200; seed++) {
      const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
      const q = shape.make(seed * 31, f.difficulty, false);
      if (!q) continue;
      made++;
      expect(words(q.prompt), q.prompt).toBeGreaterThanOrEqual(28);
      expect(new Set(q.choices).size, q.prompt).toBe(4);
      expect(q.prompt + q.choices.join(" ") + q.explanation).not.toMatch(
        /NaN|undefined|Infinity|\d\.\d{3}/,
      );
    }
    expect(made).toBeGreaterThan(100);
  });
});

describe("v17 sittings", { timeout: 900000 }, () => {
  it("use the new problems, preserve v16 English except reviewed v17 distractors and grade exactly", () => {
    let used = 0;
    for (let n = 1; n <= 12; n++)
      for (const start of [createFreeExam("full", n, 0), createAdaptiveExam("full", n * 3, 0)]) {
        const next = sit(start);
        used += [...next.modules[3]!, ...next.modules[4]!].filter((q) =>
          q.id.includes("v17-"),
        ).length;
        const before = sit(start, true, 16);
        for (const stage of [0, 1]) {
          // Preserve the full source question and selection order; only named wrong slots may change.
          const sourceId = (id: string) => id.split("-pick-").at(-1)!;
          expect(next.modules[stage]!.map((q) => ({ ...q, id: sourceId(q.id) }))).toEqual(
            before.modules[stage]!.map((q) => {
              const wrong = V17_READING_DISTRACTORS[sourceId(q.id)];
              let index = 0;
              return {
                ...q,
                id: sourceId(q.id),
                choices: wrong
                  ? q.choices.map((choice, i) =>
                      i === Number(q.answer) ? choice : wrong[index++]!,
                    )
                  : q.choices,
              };
            }),
          );
        }
      }
    expect(used).toBeGreaterThan(6);
    for (const strong of [true, false]) {
      const exam = sit(createFreshExam(43, 0), strong);
      const questions = examQuestions(exam);
      const grade = gradeCreditExam({
        mode: exam.mode!,
        seed: exam.seed,
        adaptive: exam.adaptive !== false,
        answers: exam.answers,
        questionIds: questions.map((q) => q.id),
      });
      expect(grade.correct).toBe(strong ? questions.length : 0);
    }
  });
});
