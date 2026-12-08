import { writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import { advanceExam, createAdaptiveExam, prepareRealisticExam } from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";

it("measures v22 round 2 on both routes", () => {
  const routes = [false, true].map((strong) => {
    const modules: ExamQuestion[][][] = [];
    for (let seed = 1; seed <= 30; seed++) {
      let exam = prepareRealisticExam(createAdaptiveExam("full", seed, 0), 22);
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
      return Object.fromEntries(
        ["foundation", "standard", "advanced"].map((d) => [
          d,
          {
            count: qs.filter((q) => q.difficulty === d).length,
            share: (100 * qs.filter((q) => q.difficulty === d).length) / qs.length,
          },
        ]),
      );
    };
    const m1 = modules.flatMap((m) => m[3]!);
    const families = new Map<string, ExamQuestion>();
    for (const q of m1) {
      const family = /satfam~([^~]+)~/.exec(q.id)?.[1] ?? q.id.split("-pick-").at(-1)!;
      if (!families.has(family)) families.set(family, q);
    }
    expect(m1).toHaveLength(660);
    expect(m1.some((q) => /satfam~v22-/.test(q.id))).toBe(false);
    const promoted = m1.filter((q) =>
      /(?:satfam~)?(?:module-two-square-circle-equation|module-two-similar-angle-labels|v5-offset-exponential|v6-tiered-budget)(?:~|-\d)/.test(
        q.id,
      ),
    );
    // Promotions consume hard slots rather than adding hidden demand to standard slots.
    expect(promoted.every((q) => q.difficulty === "advanced")).toBe(true);
    for (const sitting of modules) {
      expect(sitting[3]!.filter((q) => q.difficulty === "advanced")).toHaveLength(5);
    }
    return {
      route: strong ? "hard" : "easy",
      m1: mix(3),
      m2: mix(4),
      englishM1: mix(0),
      englishM2: mix(1),
      englishFingerprint: createHash("sha256")
        .update(JSON.stringify(modules.map((m) => [m[0], m[1]])))
        .digest("hex"),
      samples: [...families].map(([family, q]) => ({
        family,
        difficulty: q.difficulty,
        prompt: q.prompt,
        explanation: q.explanation,
      })),
    };
  });
  expect(routes[0]!.m1).toEqual(routes[1]!.m1);
  if (process.env["ROUND2_REPORT"])
    writeFileSync(process.env["ROUND2_REPORT"], JSON.stringify(routes, null, 2));
}, 900000);
