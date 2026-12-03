import { describe, expect, it } from "vitest";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V18_SUBTLE_ENGLISH } from "@/lib/v18-subtle-english";
import { V18_EVIDENCE } from "@/lib/v18-evidence";
import { mathDemandV18, V18_MATH_STANDARD } from "@/lib/v18-math-review";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("v18 round 9 English: wrong choices that never contradict the passage", () => {
  it("pins the reviewed labels and keys by full ID", () => {
    expect(V18_SUBTLE_ENGLISH.map((q) => [q.id, q.difficulty, q.answer])).toEqual([
      ["v18-subtle-inference-0", "standard", "1"],
      ["v18-subtle-evidence-text-1", "standard", "0"],
      ["v18-subtle-synthesis-2", "standard", "3"],
      ["v18-subtle-cross-text-3", "standard", "2"],
      ["v18-subtle-structure-4", "standard", "1"],
    ]);
  });
  it("keeps the drug-comparison key and conditional-rate demand after the neutral addition", () => {
    const q = V18_EVIDENCE.find((item) => item.id === "v18-evidence-data-hard-evidence-data-0")!;
    expect(q.difficulty).toBe("advanced");
    expect(q.passage).toContain("at admission");
    expect(q.choices[Number(q.answer)]).toBe(
      "Drug B was given mostly to severe cases, and within each kind of case the two drugs had the same rate of recovery.",
    );
    if (q.figure?.kind !== "table") throw new Error("Expected the treatment table");
    const rates = q.figure.rows.map((row) =>
      row.values.slice(0, 2).map((cell) => {
        const [recovered, total] = String(cell).split(" of ").map(Number);
        return recovered! / total!;
      }),
    );
    expect(rates).toEqual([
      [0.9, 0.3],
      [0.9, 0.3],
    ]);
  });
  it("has long passages and no answer given away by length", () => {
    expect(V18_SUBTLE_ENGLISH).toHaveLength(5);
    for (const q of V18_SUBTLE_ENGLISH) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(85);
      const correct = q.choices[Number(q.answer)]!;
      for (const choice of q.choices)
        expect(correct.length, q.id).toBeLessThanOrEqual(1.08 * choice.length);
    }
    expect(new Set(V18_SUBTLE_ENGLISH.map((q) => reviewedReadingType(q)))).toEqual(
      new Set(["inference", "evidence-text", "synthesis", "cross-text", "structure"]),
    );
  });

  it("puts the closest trap beside the key: they share most of their opening words", () => {
    const opening = (s: string) => s.split(" ").slice(0, 6).join(" ");
    for (const q of V18_SUBTLE_ENGLISH.filter((q) =>
      ["inference", "synthesis"].includes(reviewedReadingType(q)),
    )) {
      const correct = q.choices[Number(q.answer)]!;
      expect(
        q.choices.filter((c) => c !== correct && opening(c) === opening(correct)).length,
        q.id,
      ).toBeGreaterThanOrEqual(1);
    }
  });
});

describe("v18 round 9 Math budget and inherited demand", () => {
  it("demotes every numeric variant in both modules without mutating shared questions", () => {
    const families = [
      "multi-complementary-trig",
      "v6-chord-radius",
      "v10-least-integer-fractions",
      "v11-intercept-ratio",
    ];
    for (const family of families) {
      expect(V18_MATH_STANDARD).toContain(family);
      for (const variant of [0, 1, 37, 599]) {
        const original: ExamQuestion = {
          id: `math-pick-${family}-${variant}`,
          section: "math",
          skill: "Algebra",
          passage: "",
          prompt: "Unchanged question",
          choices: ["1", "2", "3", "4"],
          answer: "0",
          explanation: "Unchanged explanation",
          input: "choice",
          difficulty: "advanced",
        };
        for (const moduleTwo of [false, true])
          expect(mathDemandV18(original, moduleTwo)).toEqual({
            ...original,
            difficulty: "standard",
          });
        expect(original.difficulty).toBe("advanced");
      }
    }
  });

  it("keeps the revised hard-module budget inside 80–88 percent", { timeout: 120000 }, () => {
    const selected: ExamQuestion[] = [];
    for (let n = 1; n <= 12; n++) {
      for (const start of [
        createFreeExam("full", n * 47, 0),
        createAdaptiveExam("full", n * 16, 0),
        createFreshExam(n * 16, 0),
      ]) {
        let exam = prepareRealisticExam(start, 18);
        while (exam.stage < 5) {
          const questions = exam.modules[exam.stage] ?? [];
          if (exam.stage === 4) selected.push(...questions);
          for (const q of questions) exam.answers[q.id] = q.answer;
          exam = advanceExam(exam, 0);
        }
      }
    }
    expect(selected).toHaveLength(36 * 22);
    const share =
      (100 * selected.filter((q) => q.difficulty === "advanced").length) / selected.length;
    expect(share).toBeGreaterThanOrEqual(80);
    expect(share).toBeLessThanOrEqual(88);
    // Pins the intended two extra requested slots, rather than merely a passing range.
    expect(share).toBeCloseTo(81.06060606060606, 9);
  });
});
