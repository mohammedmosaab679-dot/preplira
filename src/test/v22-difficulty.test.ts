import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { deliveredDifficultyV22, difficultyV22 } from "@/lib/v22-difficulty";
import { V22_ENGLISH } from "@/lib/v22-english";
import { V22_MATH_HARD } from "@/lib/v22-math-hard";
import { mathCatalogV22 } from "@/lib/exam-realism-v2";

describe("v22 difficulty review", () => {
  it("reviews all 176 new English rows with the round-7c rotation tiers", () => {
    // Claude aligned twelve long2 source tiers with the round-7b delivery verdicts.
    // The remaining delivery judgments are checked in the round-7 test.
    const reviewed = V22_ENGLISH.filter((q) => !/^v22-(hard2?|literary)-/.test(q.id));
    const original = JSON.stringify(reviewed);
    const delivered = reviewed.map(difficultyV22);
    expect(delivered).toHaveLength(176);
    expect(delivered.filter((q) => q.difficulty === "advanced")).toHaveLength(74);
    expect(delivered.filter((q) => q.difficulty === "foundation")).toHaveLength(5);
    const aligned = [
      ...Array.from({ length: 7 }, (_, i) => `v22-long2-words-${i}`),
      "v22-long2-synthesis-8",
      "v22-long2-synthesis-10",
      "v22-long2-central-16",
      "v22-long2-cross-text-21",
      "v22-long2-evidence-text-22",
    ];
    for (const id of aligned) {
      const source = reviewed.find((q) => q.id === id)!;
      expect(source.difficulty, id).toBe("standard");
      for (const stage of [0, 1])
        for (const hard of [false, true]) {
          const q = { ...source, id: `realism-v22-${stage}-1-pick-${id}` };
          expect(deliveredDifficultyV22(q, stage, hard).difficulty, id).toBe("standard");
        }
    }
    expect(delivered.find((q) => q.id === "v22-sec-form-21")?.difficulty).toBe("advanced");
    expect(delivered.find((q) => q.id === "v22-sec2-form-1")?.difficulty).toBe("standard");
    expect(JSON.stringify(reviewed)).toBe(original);
    for (let i = 0; i < delivered.length; i++) {
      expect({ ...delivered[i], difficulty: reviewed[i]!.difficulty }).toEqual(reviewed[i]);
    }
  });

  it("reviews the rewritten supply without retaining the round 1 deferral", () => {
    // Source rotation tiers stay intact; round 2 demand judgments are v22 overrides.
    const groups = [
      [/^v22-hard-/, 36, 14],
      [/^v22-hard2-/, 64, 25],
      [/^v22-literary-/, 32, 12],
    ] as const;
    for (const [prefix, count, advanced] of groups) {
      const rows = V22_ENGLISH.filter((q) => prefix.test(q.id));
      const delivered = rows.map(difficultyV22);
      expect(rows).toHaveLength(count);
      expect(delivered.filter((q) => q.difficulty === "advanced")).toHaveLength(advanced);
      expect(delivered.filter((q) => q.difficulty === "standard")).toHaveLength(count - advanced);
      for (let i = 0; i < rows.length; i++) {
        expect({ ...delivered[i], difficulty: rows[i]!.difficulty }).toEqual(rows[i]);
      }
    }
    // One modifier attachment is standard; population substitution requires a causal inference.
    expect(V22_ENGLISH.find((q) => q.id === "v22-hard2-form-28")?.difficulty).toBe("standard");
    expect(V22_ENGLISH.find((q) => q.id === "v22-hard-words-33")?.difficulty).toBe("advanced");
    // The absent child rules out removal, then fewer discards imply the potter's changed judgment.
    expect(V22_ENGLISH.find((q) => q.id === "v22-literary-inference-24")?.difficulty).toBe(
      "advanced",
    );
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

  it("keeps all 14 new Math families selectable while reviewing their delivered demand", () => {
    const source = V22_ENGLISH[0]!;
    const catalog = mathCatalogV22().flat();
    expect(V22_MATH_HARD).toHaveLength(14);
    for (const family of V22_MATH_HARD) {
      const shape = catalog.find((s) => s.key === family.id)!;
      expect(shape, family.id).toBeDefined();
      expect([...shape.difficulties], family.id).toEqual(["advanced"]);
      const made = shape.make(101, "advanced", false)!;
      expect(made, family.id).toBeDefined();
      expect(made.difficulty).toBe("advanced");
      expect(difficultyV22(made)).toBe(made);
      const delivered = difficultyV22({ ...made, id: `realism-v22-4-1-pick-${made.id}` });
      expect(delivered.difficulty).toBe(
        family.id === "v22-compound-percent-region" ? "standard" : "advanced",
      );
      expect({ ...delivered, id: made.id, difficulty: made.difficulty }).toEqual(made);
    }
    for (const family of [
      "module-two-square-circle-equation",
      "module-two-similar-angle-labels",
      "v5-offset-exponential",
      "v6-tiered-budget",
    ]) {
      // Legacy prompt-keyed shapes do not use the delivery id as their catalog key.
      const shape = catalog.find((s) => s.make(101, "standard", false)?.id.includes(family));
      expect(shape, family).toBeDefined();
      expect(shape!.difficulties.has("standard"), family).toBe(true);
      const q = {
        ...source,
        section: "math" as const,
        id: `satfam~${family}~101`,
        difficulty: "standard" as const,
      };
      expect(difficultyV22(q)).toBe(q);
      const delivered = difficultyV22({ ...q, id: `realism-v22-3-1-pick-${q.id}` });
      expect(delivered.difficulty).toBe("advanced");
      expect(difficultyV22(delivered)).toBe(delivered);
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
  it.each([1, 7, 30])(
    "calibrates the easier Math M2 (seed=%s)",
    (seed) => {
      const module = sitting(false, seed).slice(-22);
      expect(module).toHaveLength(22);
      expect(module.every((q) => q.section === "math")).toBe(true);
      expect(module.filter((q) => q.difficulty === "foundation")).toHaveLength(11);
      expect(module.filter((q) => q.difficulty === "standard")).toHaveLength(seed === 1 ? 11 : 10);
      expect(module.filter((q) => q.difficulty === "advanced")).toHaveLength(seed === 1 ? 0 : 1);
    },
    900000,
  );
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
