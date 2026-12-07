import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { difficultyV22 } from "@/lib/v22-difficulty";
import { V22_ENGLISH } from "@/lib/v22-english";

describe("v22 difficulty review", () => {
  it("reviews all 134 new English rows without changing the rotation tiers", () => {
    // The hard, hard2 and literary groups came after this review; Codex reviews them next.
    const reviewed = V22_ENGLISH.filter((q) => !/^v22-(hard2?|literary)-/.test(q.id));
    const original = JSON.stringify(reviewed);
    const delivered = reviewed.map(difficultyV22);
    expect(delivered).toHaveLength(134);
    expect(delivered.filter((q) => q.difficulty === "advanced")).toHaveLength(45);
    expect(delivered.filter((q) => q.difficulty === "foundation")).toHaveLength(5);
    expect(delivered.find((q) => q.id === "v22-sec-form-21")?.difficulty).toBe("advanced");
    expect(delivered.find((q) => q.id === "v22-sec2-form-1")?.difficulty).toBe("standard");
    expect(JSON.stringify(reviewed)).toBe(original);
    for (let i = 0; i < delivered.length; i++) {
      expect({ ...delivered[i], difficulty: reviewed[i]!.difficulty }).toEqual(reviewed[i]);
    }
  });

  it("matches complete source ids and generated families and is idempotent", () => {
    const source = V22_ENGLISH[0]!;
    const samples: [
      string,
      ExamQuestion["difficulty"],
      ExamQuestion["difficulty"],
      "rw" | "math",
    ][] = [
      ["realism-v22-1-1-pick-v8-language-words-7", "advanced", "standard", "rw"],
      [
        "realism-v22-4-1-pick-satfam~multi-parabola-intercepts~3344",
        "advanced",
        "standard",
        "math",
      ],
      ["reviewed-math-source-repeat-growth-ratio-5", "advanced", "standard", "math"],
      ["satfam~one-box-volume~3344", "standard", "foundation", "math"],
      ["module-two-quadratic-translation-7", "standard", "advanced", "math"],
      ["unreviewed-v8-language-words-7", "advanced", "advanced", "rw"],
      ["v8-language-words-70", "advanced", "advanced", "rw"],
      ["satfam~multi-parabola-intercepts-extra~3344", "advanced", "advanced", "math"],
    ];
    for (const [id, from, to, section] of samples) {
      const q = Object.freeze({ ...source, id, section, difficulty: from });
      const result = difficultyV22(q);
      expect(result).toEqual({ ...q, difficulty: to });
      expect(difficultyV22(result)).toBe(result);
      expect(q.difficulty).toBe(from);
    }
  });

  // Selection reads the reviewed labels (exam-realism-v2/v8), so a sitting regenerates
  // exactly and no delivered label changes on a second review pass.
  const sitting = (strong: boolean, seed: number) => {
    let exam = prepareRealisticExam(
      strong ? createFreshExam(seed, 0) : createAdaptiveExam("full", seed, 0),
      22,
    );
    const questions: ExamQuestion[] = [];
    while (exam.stage < 5) {
      const qs = exam.modules[exam.stage] ?? [];
      questions.push(...qs);
      for (const q of qs) exam.answers[q.id] = strong ? q.answer : "x";
      exam = advanceExam(exam, 0);
    }
    return questions;
  };
  it.each([
    [true, 1],
    [true, 24],
    [false, 7],
  ] as const)(
    "regenerates the sitting under reviewed labels (strong=%s, seed=%s)",
    (strong, seed) => {
      const first = sitting(strong, seed);
      const hash = (qs: ExamQuestion[]) =>
        createHash("sha256").update(JSON.stringify(qs)).digest("hex");
      expect(hash(sitting(strong, seed))).toBe(hash(first));
      for (const q of first) expect(difficultyV22(q).difficulty).toBe(q.difficulty);
    },
    900000,
  );
});
