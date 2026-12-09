import { expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { deliveredDifficultyV22, difficultyV22 } from "@/lib/v22-difficulty";
import { V22_LONG_ENGLISH } from "@/lib/v22-english-long";
import { V22_MATH_HARD_R5 } from "@/lib/v22-math-hard-r5";
import { mathCatalogV22 } from "@/lib/exam-realism-v2";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";

it("reviews every long English row by reasoning demand, keeping selection tiers intact", () => {
  const advanced = new Set([3, 7, 8]);
  // 3 reconciles lost terminology with retained perception and a changed livelihood;
  // 7 isolates pitch from volume; 8 combines temporal order with environmental controls.
  expect(V22_LONG_ENGLISH).toHaveLength(10);
  for (const [i, source] of V22_LONG_ENGLISH.entries()) {
    const before = JSON.stringify(source);
    expect(source.difficulty).toBe("advanced");
    expect(difficultyV22(source)).toBe(source);
    for (const stage of [0, 1]) {
      const q = { ...source, id: `realism-v22-${stage}-1-pick-${source.id}` };
      const delivered = deliveredDifficultyV22(q, stage, true);
      expect(delivered.difficulty, source.id).toBe(advanced.has(i) ? "advanced" : "standard");
      expect({ ...delivered, difficulty: q.difficulty }).toEqual(q);
      expect(deliveredDifficultyV22(delivered, stage, true)).toBe(delivered);
    }
    expect(JSON.stringify(source)).toBe(before);
  }
});

it("reviews all eight Math families without changing catalog tiers or M1 probes", () => {
  // A side ratio must be reconstructed and scaled using a perimeter, or a
  // completed square must be combined with tangency to determine a parameter.
  const advanced = new Set(["v22-cosine-complement-perimeter", "v22-circle-tangent-axis-constant"]);
  const catalog = mathCatalogV22().flat();
  expect(V22_MATH_HARD_R5).toHaveLength(8);
  for (const family of V22_MATH_HARD_R5) {
    const shape = catalog.find((s) => s.key === family.id)!;
    expect(shape, family.id).toBeDefined();
    expect([...shape.difficulties]).toEqual(["advanced"]);
    for (const seed of [1, 7, 101, 104729]) {
      const source = shape.make(seed, "advanced", false)!;
      expect(source).toBeDefined();
      expect(difficultyV22(source)).toBe(source);
      const q = { ...source, id: `realism-v22-4-1-pick-${source.id}` };
      const delivered = deliveredDifficultyV22(q, 4, true);
      expect(delivered.difficulty, family.id).toBe(
        advanced.has(family.id) ? "advanced" : "standard",
      );
      expect({ ...delivered, difficulty: q.difficulty }).toEqual(q);
      expect(deliveredDifficultyV22(delivered, 4, true)).toBe(delivered);
      const probe = { ...source, id: `realism-v22-3-1-pick-${source.id}` };
      expect(difficultyV22(probe)).toBe(probe);
      expect(deliveredDifficultyV22(probe, 3, true)).toBe(probe);
    }
  }
});

it("relabels the four short hard-M2 procedures and retains the tense item's standard label", () => {
  for (const [section, family] of [
    ["rw", "v8-language-form-53"],
    ["rw", "v8-grammar-form-47"],
    ["math", "satfam~v11-always-positive-count~123"],
    ["math", "satfam~v5-rational-excluded-solution~123"],
    ["rw", "extended-rw-butterflies"],
  ] as const) {
    const stage = section === "rw" ? 1 : 4;
    const q = {
      ...V22_LONG_ENGLISH[0]!,
      section,
      id: `realism-v22-${stage}-1-pick-${family}`,
      difficulty: "advanced" as const,
    };
    expect(deliveredDifficultyV22(q, stage, true).difficulty).toBe("standard");
    const old = { ...q, id: q.id.replace("v22", "v21") };
    expect(deliveredDifficultyV22(old, stage, true)).toBe(old);
  }
});

it("reduces the easier finish to one modeled bound and preserves its independently counted answer", () => {
  const sit = (strong: boolean) => {
    let exam = prepareRealisticExam(
      strong ? createFreshExam(1, 0) : createAdaptiveExam("full", 1, 0),
      22,
    );
    while (exam.stage < 4) {
      for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
      exam = advanceExam(exam, 0);
    }
    return exam.modules[4]!;
  };
  const easy = sit(false)[21]!;
  expect(easy.id).toContain("~v9-two-budget-bounds~");
  expect(easy.difficulty).toBe("standard");
  const m =
    /contains (\d+) boxes[\s\S]*at least (\d+) large[\s\S]*small box costs \$(\d+)[\s\S]*large box costs \$(\d+)[\s\S]*exceed \$(\d+)/.exec(
      easy.prompt,
    )!;
  expect(m).not.toBeNull();
  const [n, lo, a, b, budget] = m.slice(1).map(Number) as [number, number, number, number, number];
  const valid = Array.from({ length: n + 1 }, (_, l) => l).filter(
    (l) => l >= lo && a * (n - l) + b * l <= budget,
  );
  expect(Number(easy.answer)).toBe(valid.length);
  expect(deliveredDifficultyV22(easy, 4, false)).toBe(easy);
  // These hard-route questions retain all wording and answers, with honest labels.
  const hard = sit(true);
  expect(hard[5]!.id).toContain("~v11-always-positive-count~");
  expect(hard[5]!.difficulty).toBe("standard");
  expect(hard[14]!.id).toContain("~v5-rational-excluded-solution~");
  expect(hard[14]!.difficulty).toBe("standard");
}, 900000);
