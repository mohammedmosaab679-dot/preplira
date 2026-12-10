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

it("preserves the audited round-7 selection while calibrating delivered difficulty", () => {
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
    // Captured directly at Claude's 575d10c before this review. Pin unordered
    // identities separately: only the easier Math M2 presentation is reordered.
    // All 60 sittings retain exactly the same selected items in every module.
    const selectedItems = createHash("sha256")
      .update(JSON.stringify(modules.map((m) => m.map((qs) => qs?.map((q) => q.id).sort()))))
      .digest("hex");
    expect(selectedItems).toBe(
      [
        "7ac9d37487b3e8e1d855f2605b968540277d467dc46cd91c773c3d495270566f",
        "fc1becee006395fce8a24979e5a8add756bfa639edd238b7b18be6ff16c79c52",
      ][routeIndex],
    );
    const selection = createHash("sha256")
      .update(JSON.stringify(modules.map((m) => m.map((qs) => qs?.map((q) => q.id)))))
      .digest("hex");
    expect(selection).toBe(
      [
        "f7c2372fa1e09e3fa8f141b8155f77b49d99baa51ef36fdd375d8706f64430bc",
        "817c719d29764f76825e1cd42d73bc2a62129fb38aaec51d82c5ba72b4e1b386",
      ][routeIndex],
    );
    // Content includes Claude's 6315346 round-7b rewrites, independently reviewed
    // against its parent. Labels are excluded; IDs, order and key slots stayed fixed.
    expect(fingerprint).toBe(
      [
        "5c4bfe63eb61dc7fd833731c2b8eef9bddc415796cd83f6e8adcc5b8b065ef1e",
        "bde30eca6b5577dc8af66ab2cdf05db404ec37662665a33aa373c8ca842e4098",
      ][routeIndex],
    );
    expect(mix(3)[0]).toBeCloseTo(strong ? 24.54545 : 25.75758, 4);
    expect(mix(3)[2]).toBeCloseTo(22.72727, 4);
    if (strong) {
      // Exact calibration of these 30 seeds. The independent 36-sitting lock
      // still enforces its unchanged 90% English / 80% Math floors.
      expect(mix(1)[2]).toBeCloseTo(85.061728, 4);
      expect(mix(4)[2]).toBeCloseTo(79.242424, 4);
    } else {
      expect(mix(4)[1]).toBeCloseTo(50.151515, 4);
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
