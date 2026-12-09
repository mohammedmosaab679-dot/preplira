import { writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";
import { deliveredDifficultyV22, difficultyV22 } from "@/lib/v22-difficulty";

it("preserves v22 round 4 selection while calibrating delivered difficulty", () => {
  const routes = [false, true].map((strong, routeIndex) => {
    const modules: ExamQuestion[][][] = [];
    for (let seed = 1; seed <= 30; seed++) {
      let exam = prepareRealisticExam(
        strong ? createFreshExam(seed, 0) : createAdaptiveExam("full", seed, 0),
        22,
      );
      const sitting: ExamQuestion[][] = [];
      while (exam.stage < 5) {
        const qs = exam.modules[exam.stage] ?? [];
        sitting[exam.stage] = qs;
        for (const q of qs) exam.answers[q.id] = strong ? q.answer : "x";
        exam = advanceExam(exam, 0);
      }
      modules.push(sitting);
    }
    const mix = (stage: number) => {
      const qs = modules.flatMap((m) => m[stage]!);
      return ["foundation", "standard", "advanced"].map(
        (d) => (100 * qs.filter((q) => q.difficulty === d).length) / qs.length,
      );
    };
    expect(modules).toHaveLength(30);
    for (const m of modules) {
      expect(m[3]!.filter((q) => q.difficulty === "advanced")).toHaveLength(5);
      expect(m[4]).toHaveLength(22);
    }
    const fingerprint = createHash("sha256")
      .update(
        JSON.stringify(
          modules.map((m) => m.map((qs) => qs?.map(({ difficulty: _difficulty, ...q }) => q))),
        ),
      )
      .digest("hex");
    // Captured before the round-4 overlay, across both original rating routes.
    expect(fingerprint).toBe(
      [
        "aba626ee5a710f0ee5b7d5ddb34758eb1adadfc9f6e3a86d8f5668dc6afc2f21",
        "394dca919b95c7a741a202585c68647a78c0304a8ef92532c0110dc0c8852dc0",
      ][routeIndex],
    );
    expect(mix(3)[0]).toBeCloseTo(strong ? 24.54545 : 25.75758, 4);
    expect(mix(3)[2]).toBeCloseTo(22.72727, 4);
    if (strong) {
      expect(mix(1)[2]).toBeGreaterThanOrEqual(90);
      expect(mix(1)[2]).toBeLessThanOrEqual(96);
      expect(mix(4)[2]).toBeGreaterThanOrEqual(80);
      expect(mix(4)[2]).toBeLessThanOrEqual(88);
    } else {
      expect(mix(4)[1]).toBeCloseTo(49.69697, 4);
    }
    return {
      route: strong ? "hard" : "easy",
      mix: [0, 1, 3, 4].map(mix),
      // Includes IDs, order, keys, figures and wording; only labels may change.
      fingerprint,
      modules,
    };
  });
  if (process.env["ROUND4_REPORT"])
    writeFileSync(process.env["ROUND4_REPORT"], JSON.stringify(routes, null, 2));
}, 900000);

it("keeps round-4 labels out of catalog probes, older versions and other modules", () => {
  const q = {
    id: "realism-v22-3-2-pick-satfam~literal-solve~123",
    section: "math",
    difficulty: "standard",
  } as ExamQuestion;
  expect(difficultyV22(q)).toBe(q);
  expect(deliveredDifficultyV22(q, 4, true)).toBe(q);
  expect(deliveredDifficultyV22({ ...q, id: q.id.replace("v22", "v21") }, 3, true).difficulty).toBe(
    "standard",
  );
  const before = JSON.stringify(q);
  const delivered = deliveredDifficultyV22(q, 3, true);
  expect(delivered).toEqual({ ...q, difficulty: "foundation" });
  expect(deliveredDifficultyV22(delivered, 3, true)).toBe(delivered);
  expect(JSON.stringify(q)).toBe(before);
  for (const family of [
    "v10-quadratic-inequality-count",
    "v10-break-even-between",
    "v13-order-of-functions",
  ]) {
    const item = {
      ...q,
      id: `realism-v22-4-16-pick-satfam~${family}~123`,
      difficulty: "advanced" as const,
    };
    expect(deliveredDifficultyV22(item, 4, true)).toEqual({ ...item, difficulty: "standard" });
    expect(deliveredDifficultyV22(item, 3, true)).toBe(item);
  }
});
