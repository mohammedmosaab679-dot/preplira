import { describe, expect, it, vi } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { sameTestRepeat } from "@/lib/exam-distinct";
import { testedConcept } from "@/lib/exam-realism-v8";

// Sittings built without the v22 fixes, so each fix can be compared with the item it replaces.
vi.mock("@/lib/v22-english", async (original) => ({
  ...(await original<typeof import("@/lib/v22-english")>()),
  englishFixV22: (q: ExamQuestion) => q,
}));

function english(strong: boolean): ExamQuestion[] {
  let exam = prepareRealisticExam(
    strong ? createFreshExam(1, 0) : createAdaptiveExam("full", 1, 0),
    22,
  );
  const items: ExamQuestion[] = [];
  for (let guard = 0; exam.stage < 2 && guard < 4; guard++) {
    const module = exam.modules[exam.stage] ?? [];
    items.push(...module);
    for (const q of module) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return items;
}

/**
 * Module 2 selection compares candidates with the delivered (fixed) Module 1. A fix must therefore
 * leave its passage recognizable as the same passage, or the unfixed copy could be picked again in
 * Module 2, and must keep the tested concept, which caps how often a rule recurs in one test.
 */
describe("v22 English fixes keep their passage recognizable", { timeout: 300000 }, () => {
  it("every fix in the rating sittings stays the same passage and concept", async () => {
    const real = await vi.importActual<typeof import("@/lib/v22-english")>("@/lib/v22-english");
    let fixedCount = 0;
    for (const q of [...english(true), ...english(false)]) {
      const fixed = real.englishFixV22(q);
      if (fixed === q) continue;
      fixedCount++;
      const id = q.id.split("-pick-").at(-1)!;
      // Round 6: the Curitiba fix applies only in Module 2, which no later English selection
      // reads, and exists to change the text a student sees in the paired fresh/adaptive test.
      const moduleTwoOnly = id === "sat-style-rw-boundaries-10-0-foundation";
      if (!moduleTwoOnly) expect(sameTestRepeat(q, { ...fixed }), id).toBe(true);
      else expect(q.id.startsWith("realism-v22-1-"), id).toBe(true);
      // The clay list now tests semicolons between list items, which is what it asks.
      if (id !== "v8-grammar-boundaries-4") expect(testedConcept(fixed), id).toBe(testedConcept(q));
    }
    // 15 in round 5; the round 6 rows reshuffle these two sittings, which then exercised 14 fixes,
    // and the round 7 rows (and their cycle homes) reshuffle them again to 11.
    expect(fixedCount).toBeGreaterThanOrEqual(11);
  });
});
