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

it("preserves the audited round-5 selection while calibrating delivered difficulty", () => {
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
    // HEAD's new supply, repeat guards and key-position fix were audited before
    // round-5 delivery reviews. Existing source labels did not change. Pin IDs
    // separately so a delivery rewrite cannot conceal any selection drift.
    const selection = createHash("sha256")
      .update(JSON.stringify(modules.map((m) => m.map((qs) => qs?.map((q) => q.id)))))
      .digest("hex");
    expect(selection).toBe(
      [
        "a9c4609ba2b8fb0b9d610ec346adac8a22158cb6c3085746931eb93ae3b8affd",
        "eddb78df916fe349a80cfd2ad92e9024fed11b08f027ee29102ba948ba18e1e1",
      ][routeIndex],
    );
    // The easier route includes the reviewed one-bound budget finish; the hard
    // fingerprint is exactly HEAD's pre-review fingerprint with labels omitted.
    expect(fingerprint).toBe(
      [
        "8092eab738b5009add311ccd6ef3f4e41061d1120809d376ed8844eca3b7abbb",
        "056baa83a0bdd63a2f58bfcfe00dfc82153be79d1af3c80000de98566eaf9706",
      ][routeIndex],
    );
    expect(mix(3)[0]).toBeCloseTo(strong ? 24.54545 : 25.75758, 4);
    expect(mix(3)[2]).toBeCloseTo(22.72727, 4);
    if (strong) {
      // Exact calibration of these 30 seeds. The independent 36-sitting lock
      // still enforces its unchanged 90% English / 80% Math floors.
      expect(mix(1)[2]).toBeCloseTo(89.382716, 4);
      expect(mix(4)[2]).toBeCloseTo(80.151515, 4);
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
