import { expect, it } from "vitest";
import { ADAPTIVE_HARD_CUTOFFS, isCorrect } from "@/lib/exam-bank";
import { advanceExam, createAdaptiveSectionExam, examQuestions } from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";
import { practiceSectionScore } from "@/lib/practice-score";

it.each(["rw", "math"] as const)("builds 100 distinct scored adaptive %s sections", (mode) => {
  const firstStage = mode === "rw" ? 0 : 3;
  const perModule = ADAPTIVE_HARD_CUTOFFS[mode].total;
  const cutoff = ADAPTIVE_HARD_CUTOFFS[mode].correct;
  const layouts = new Set<string>();
  const completedForms: Set<string>[] = [];
  for (let paper = 1; paper <= 100; paper++) {
    const exam = createAdaptiveSectionExam(mode, paper, 0);
    const first = exam.modules[firstStage]!;
    expect(first).toHaveLength(perModule);
    layouts.add(first.map((q) => q.passage + "|" + q.prompt).join("\n"));
    const route = (correct: number) =>
      advanceExam(
        {
          ...exam,
          answers: Object.fromEntries(first.slice(0, correct).map((q) => [q.id, q.answer])),
        },
        0,
      );
    const below = route(cutoff - 1);
    const above = route(cutoff);
    const low = below.modules[firstStage + 1]!;
    const high = above.modules[firstStage + 1]!;
    expect(low.map((q) => q.id)).not.toEqual(high.map((q) => q.id));
    expect(high.filter((q) => q.difficulty === "advanced").length).toBeGreaterThan(
      low.filter((q) => q.difficulty === "advanced").length,
    );
    const formPaths = [];
    for (const branch of [below, above]) {
      const all = examQuestions(branch);
      expect(all).toHaveLength(perModule * 2);
      expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
      const texts = new Set(
        all.map((q) => (q.passage + "\0" + q.prompt).normalize("NFC").trim().replace(/\s+/g, " ")),
      );
      expect(texts.size).toBe(all.length);
      expect(
        completedForms.some((previous) => [...texts].filter((key) => previous.has(key)).length > 2),
      ).toBe(false);
      formPaths.push(texts);
      expect(all.every((q) => q.section === mode && isCorrect(q, q.answer))).toBe(true);
      expect(advanceExam(branch, 0).stage).toBe(5);
      if (paper === 1 || paper === 100) {
        const score = gradeCreditExam({
          mode,
          seed: exam.seed,
          adaptive: true,
          answers: branch.answers,
          questionIds: all.map((q) => q.id),
        });
        expect(score.correct).toBe(branch === above ? cutoff : cutoff - 1);
        expect(score.total).toBe(perModule * 2);
        expect(practiceSectionScore(score.correct, score.total)).toBeLessThanOrEqual(800);
      }
    }
    completedForms.push(...formPaths);
  }
  expect(layouts.size).toBe(100);
});
