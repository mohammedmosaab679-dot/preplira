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

it("preserves the audited round-7c selection while calibrating delivered difficulty", () => {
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
    // Re-pinned at Claude's fe8dd6d after verifying only source tiers and homes changed.
    // Pin unordered identities separately from presentation order across all 60 sittings.
    const selectedItems = createHash("sha256")
      .update(JSON.stringify(modules.map((m) => m.map((qs) => qs?.map((q) => q.id).sort()))))
      .digest("hex");
    expect(selectedItems).toBe(
      [
        "dd7b0cfe1bfe48b01da2febafb89daafcd09f1edbdeb6f1f98e3abbfeb32ddb3",
        "bd56df1fce77afa2650d62443e62a3e897f45cb2a20e6d7a4a64e2b9fd7db907",
      ][routeIndex],
    );
    const selection = createHash("sha256")
      .update(JSON.stringify(modules.map((m) => m.map((qs) => qs?.map((q) => q.id)))))
      .digest("hex");
    expect(selection).toBe(
      [
        "9d4222aa8943066458d83a53e6a72d3b59cb9de50cb28d06257bda8caaa83a44",
        "c44ae0ab0342a49b03a43a6f0d21e1c74f256bdf0a4269dba1528839118aba27",
      ][routeIndex],
    );
    // Round-7b wording and keys are unchanged; round-7c changes the selected rows.
    // Labels are excluded from this content-and-order fingerprint.
    expect(fingerprint).toBe(
      [
        "53865d17195375539d71cae73db30148fc315845c9c5f16ffa123de691ee0080",
        "2d7131494e330b896c08f99fe8f38203f9ae07f6600c908fbc70946a47aa2f9a",
      ][routeIndex],
    );
    expect(mix(3)[0]).toBeCloseTo(strong ? 24.54545 : 25.75758, 4);
    expect(mix(3)[2]).toBeCloseTo(22.72727, 4);
    if (strong) {
      // Exact calibration of these 30 seeds. The independent 36-sitting lock
      // still enforces its unchanged 90% English / 80% Math floors.
      expect(mix(1)[2]).toBeCloseTo(89.135802, 4);
      expect(mix(4)[2]).toBeCloseTo(79.242424, 4);
    } else {
      expect(mix(4)[1]).toBeCloseTo(50.151515, 4);
    }
    return {
      route: strong ? "hard" : "easy",
      mix: [0, 1, 3, 4].map(mix),
      // Includes IDs, order, keys, figures and wording for the round-7c selection.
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
