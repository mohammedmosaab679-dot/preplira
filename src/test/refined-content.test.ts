import { expect, it } from "vitest";
import { REFINED_MATH_FAMILIES } from "@/lib/refined-math-families";
import { REFINED_READING, refineReadingCandidate } from "@/lib/refined-reading";
import { satStyleReading } from "@/lib/sat-style-reading";
import {
  advanceExam,
  createFreeExam,
  prepareRealisticExam,
  examQuestions,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";

it("checks worked reference cases for each new Math family", () => {
  const r = { int: (min: number) => min, pick: <T>(items: readonly T[]) => items[0]! };
  // Independently worked cases: g(0)=2; solution (8,2); intersections 1 and 7;
  // exponential roots 1 and 2; 12 observations below 16; equal-weight rate 45%;
  // half-chord 6 and distance 8 give area 48; similar heights 4 and 6.
  const expected = [2, 10, 50, 3, 12, 45, 48, 4];
  REFINED_MATH_FAMILIES.forEach((family, index) => {
    const draft = family.make(r);
    expect(draft.answer, family.id).toBe(expected[index]);
    expect(draft.explanation).not.toContain("undefined");
  });
});
it("keeps reviewed English choices distinct and answer keys valid", () => {
  for (const q of REFINED_READING) {
    expect(q.passage.trim().split(/\s+/).length).toBeGreaterThanOrEqual(25);
    expect(q.passage.trim().split(/\s+/).length).toBeLessThanOrEqual(150);
    expect(new Set(q.choices.map((c) => c.trim())).size).toBe(4);
    expect(q.choices[Number(q.answer)]).toBeTruthy();
  }
});
it("removes the competing valid semicolon without changing the saved-version item", () => {
  const original = Array.from({ length: 14 }, (_, i) => satStyleReading("boundaries", i, 0)).find(
    (q) => q?.passage.includes("Her conclusion is surprisingly"),
  )!;
  const revised = refineReadingCandidate(original);
  expect(original.choices).toContain("simple;");
  expect(revised.choices).not.toContain("simple;");
  expect(revised.choices[Number(revised.answer)]).toBe("simple:");
});
it("retains server grading for a saved v3 session", () => {
  let exam = prepareRealisticExam(createFreeExam("full", 21, 0), 3);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = q.answer;
    exam = advanceExam(exam, 0);
  }
  expect(
    gradeCreditExam({
      mode: "full",
      seed: exam.seed,
      adaptive: false,
      answers: exam.answers,
      questionIds: examQuestions(exam).map((q) => q.id),
    }).correct,
  ).toBe(98);
});
