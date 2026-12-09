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

it("preserves the audited round-6b selection while calibrating delivered difficulty", () => {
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
    // Claude's b04b9c8 rotation and content changes were audited before
    // round-6 delivery reviews. The difficulty overlay was unchanged. Pin IDs
    // separately so a delivery rewrite cannot conceal any selection drift.
    const selection = createHash("sha256")
      .update(JSON.stringify(modules.map((m) => m.map((qs) => qs?.map((q) => q.id)))))
      .digest("hex");
    expect(selection).toBe(
      [
        "67183630ca0eec72f72ae294593a5a6a1ffa517b29ca45474f134e4ca060a6d7",
        "aa0da59a36da063ce4d252a3976c94442a55b46b7b96673193e6471ced122253",
      ][routeIndex],
    );
    // HEAD 221b9e4 changes only the six midRows (plus their comment): verified
    // against 2648ff9, with all earlier rows identical and skills/order/key
    // positions unchanged. The easier-route content hash includes those rewrites
    // and the reviewed one-bound budget finish. A baseline audit restoring all
    // six prior delivered labels reproduces the new hard selection hash: the
    // rewrite, rather than this label review, changed that route's selection.
    expect(fingerprint).toBe(
      [
        "ecf421f742a0e69e346162edd52e7089339ac861232d5ed0fc1924b9044ea6b8",
        "33f7a170c8ea4ba6695fd3d43c13fbf1633b1c9747f7ab6ccd6ad708a4a52cac",
      ][routeIndex],
    );
    expect(mix(3)[0]).toBeCloseTo(strong ? 24.54545 : 25.75758, 4);
    expect(mix(3)[2]).toBeCloseTo(22.72727, 4);
    if (strong) {
      // Exact calibration of these 30 seeds. The independent 36-sitting lock
      // still enforces its unchanged 90% English / 80% Math floors.
      expect(mix(1)[2]).toBeCloseTo(88.765432, 4);
      expect(mix(4)[2]).toBeCloseTo(79.69697, 4);
    } else {
      expect(mix(4)[1]).toBeCloseTo(50.454545, 4);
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
