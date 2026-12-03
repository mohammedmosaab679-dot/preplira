import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  FORECAST_SECOND_EDITION_SEED,
  createDatedPracticeExam,
  datedExamFromSeed,
} from "@/lib/dated-practice-exam";
import { gradeCreditExam } from "@/lib/exam-credits";
import { prepareRealisticExam } from "@/lib/exam-engine";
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
  const built = createDatedPracticeExam("december-2026", 0);
  // What a student receives: the start screen runs the realism pass, which must leave it unchanged.
  const exam = prepareRealisticExam(built);
  const READING = new Set(["structure", "cross-text", "central", "evidence-text", "evidence-data", "inference"]);

  it("keeps the first edition regenerating exactly", () => {
    expect(fingerprint(datedExamFromSeed("full", 1_501_000_006, true)!)).toBe("2e1d644a60fde73dc4276167");
    expect(fingerprint(datedExamFromSeed("full", 1_501_000_006, false)!)).toBe("0a45c3cc27dac0bb6829ea71");
  });

  it("delivers the built form unchanged and regenerates it from its seed", () => {
    expect(exam.seed).toBe(FORECAST_SECOND_EDITION_SEED);
    expect(exam.datedForm).toBe("december-2026");
    expect(exam.realistic).toBe(18);
    expect(fingerprint(exam)).toBe(fingerprint(built));
    expect(fingerprint(datedExamFromSeed("full", exam.seed, true)!)).toBe(fingerprint(exam));
    expect(fingerprint(createDatedPracticeExam("december-2026", 987_654))).toBe(fingerprint(exam));
  });

  it("grades a perfect delivered attempt as fully correct", () => {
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

  it("has 98 distinct, explained questions with typed Math answers and no artwork", () => {
    const questions = [0, 1, 3, 4].flatMap((stage) => exam.modules[stage]!);
    expect([0, 1, 3, 4].map((stage) => exam.modules[stage]!.length)).toEqual([27, 27, 22, 22]);
    expect(new Set(questions.map((q) => q.id)).size).toBe(98);
    expect(new Set(questions.map((q) => q.passage.trim() + "\0" + q.prompt.trim())).size).toBe(98);
    expect(questions.every((q) => !q.artwork && q.explanation.trim())).toBe(true);
    expect(exam.modules[4]!.filter((q) => q.input === "number").length).toBeGreaterThanOrEqual(4);
  });

  it("keeps every Reading and Writing passage within the official 25 to 150 words", () => {
    for (const q of [...exam.modules[0]!, ...exam.modules[1]!]) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(25);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
    }
  });

  it("leaves out the water-depth model that is negative at the start", () => {
    const math = [...exam.modules[3]!, ...exam.modules[4]!];
    expect(math.some((q) => /maximum-time/.test(mathShapeKey(q)))).toBe(false);
  });

  it("builds hard Reading and Writing reading from the hardest reported types, long and in official order", () => {
    const reading = exam.modules[1]!.filter((q) => READING.has(reviewedReadingType(q)));
    expect(reading.map((q) => reviewedReadingType(q))).toEqual([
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
    expect(reading.filter((q) => words(q.passage) < 130).map((q) => reviewedReadingType(q))).toEqual([
      "evidence-data",
      "evidence-data",
    ]);
    expect(exam.modules[1]!.filter((q) => q.difficulty === "advanced").length).toBeGreaterThanOrEqual(24);
  });

  it("never repeats a Math structure and keeps hard Math lighter than the regular hard module", () => {
    const math = [...exam.modules[3]!, ...exam.modules[4]!];
    expect(new Set(math.map(mathShapeKey)).size).toBe(math.length);
    const hard = exam.modules[4]!;
    const share = hard.filter((q) => q.difficulty === "advanced").length / hard.length;
    expect(share).toBeGreaterThanOrEqual(0.65);
    expect(share).toBeLessThan(0.8);
    expect(hard.some((q) => mathShapeKey(q) === "v18-double-root-parameter-range")).toBe(true);
  });
});
