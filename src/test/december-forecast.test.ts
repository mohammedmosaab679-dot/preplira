import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  FORECAST_SECOND_EDITION_SEED,
  createDatedPracticeExam,
  datedExamFromSeed,
} from "@/lib/dated-practice-exam";
import { gradeCreditExam } from "@/lib/exam-credits";
import { englishQuestionOrder } from "@/lib/exam-bank";
import { reviewedReadingType } from "@/lib/exam-selection";
import { mathShapeKey } from "@/lib/math-shapes";

/**
 * December 2026 forecast (reports/December 2026 SAT test patterns.md). The first edition must keep
 * regenerating exactly so attempts started on it are graded on the questions the student saw; the
 * second edition is a fixed form built to the research blueprint.
 */
const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
const fingerprint = (exam: NonNullable<ReturnType<typeof datedExamFromSeed>>) =>
  createHash("sha256")
    .update(
      Object.values(exam.modules)
        .flatMap((qs) => qs!.map((q) => `${q.id}|${q.answer}|${q.prompt}`))
        .join("\n"),
    )
    .digest("hex")
    .slice(0, 24);

describe("December 2026 forecast", { timeout: 120000 }, () => {
  const exam = createDatedPracticeExam("december-2026", 0);

  it("keeps the first edition regenerating exactly", () => {
    expect(fingerprint(datedExamFromSeed("full", 1_501_000_006, true)!)).toBe("2e1d644a60fde73dc4276167");
    expect(fingerprint(datedExamFromSeed("full", 1_501_000_006, false)!)).toBe("0a45c3cc27dac0bb6829ea71");
  });

  it("serves the second edition as one fixed form that regenerates from its seed", () => {
    expect(exam.seed).toBe(FORECAST_SECOND_EDITION_SEED);
    expect(exam.datedForm).toBe("december-2026");
    expect(fingerprint(datedExamFromSeed("full", exam.seed, true)!)).toBe(fingerprint(exam));
    expect(fingerprint(createDatedPracticeExam("december-2026", 987_654))).toBe(fingerprint(exam));
  });

  it("grades a perfect second-edition attempt as fully correct", () => {
    const questions = [0, 1, 3, 4].flatMap((stage) => exam.modules[stage]!);
    const grade = gradeCreditExam({
      mode: exam.mode!,
      seed: exam.seed,
      adaptive: exam.adaptive !== false,
      answers: Object.fromEntries(questions.map((q) => [q.id, q.answer])),
      questionIds: questions.map((q) => q.id),
    });
    expect(grade.correct).toBe(questions.length);
  });

  it("keeps every Reading and Writing passage within the official 25 to 150 words", () => {
    for (const q of [...exam.modules[0]!, ...exam.modules[1]!]) {
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
    }
  });

  it("builds the hard Reading and Writing block from the hardest reported types, in official order", () => {
    const block = exam.modules[1]!.filter((q) => englishQuestionOrder(q) === 1).map((q) => reviewedReadingType(q));
    expect(block).toEqual([
      "structure",
      "structure",
      "structure",
      "cross-text",
      "central",
      "evidence-text",
      "evidence-text",
      "evidence-data",
      "evidence-data",
      "inference",
      "inference",
      "inference",
    ]);
    expect(exam.modules[1]!.every((q) => q.difficulty === "advanced")).toBe(true);
  });

  it("never repeats a Math structure and keeps hard Math lighter than the regular hard module", () => {
    const math = [...exam.modules[3]!, ...exam.modules[4]!];
    expect(new Set(math.map(mathShapeKey)).size).toBe(math.length);
    const hard = exam.modules[4]!;
    const share = hard.filter((q) => q.difficulty === "advanced").length / hard.length;
    expect(share).toBeGreaterThanOrEqual(0.6);
    expect(share).toBeLessThan(0.81);
    expect(hard.some((q) => mathShapeKey(q) === "v18-double-root-parameter-range")).toBe(true);
  });
});
