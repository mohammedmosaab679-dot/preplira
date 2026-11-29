import { expect, it } from "vitest";
import { calibrateMathDemand, reviewedReadingType, spreadQuestion } from "@/lib/exam-selection";
import { REASONING_READING } from "@/lib/reasoning-reading";
import { REASONING_MATH } from "@/lib/reasoning-math";
import { rwType } from "@/lib/realism-audit";
import {
  advanceExam,
  createFreeExam,
  prepareRealisticExam,
  examQuestions,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";

it("retains a requested difficulty even when only one candidate matches", () => {
  const hard = REASONING_READING[0]!;
  const medium = { ...hard, id: "medium", difficulty: "standard" as const };
  for (let seed = 1; seed <= 30; seed++)
    expect(spreadQuestion([hard, medium], seed, 1, 5, () => true, "advanced")).toBe(hard);
});
it("classifies an explicitly identified inference independently of the word supported", () => {
  const q = REASONING_READING[0]!;
  expect(q.prompt).toContain("supported");
  expect(reviewedReadingType(q)).toBe("inference");
  expect(rwType({ ...q, id: "realism-v5-1-13-pick-example" })).toBe("inference");
  // Saved generation retains its historical heuristic for reproducible grading.
  expect(rwType({ ...q, id: "legacy" })).toBe("evidence-text");
});
it("checks manually solved cases for the new Math reasoning families", () => {
  const r = { int: (min: number) => min, pick: <T>(items: readonly T[]) => items[0]! };
  // Absolute roots -2 and 18; excluded input 3; f(3)=30; missing frequency 4;
  // 8 values remain; tangent offset 29; tetrahedron longest edge 12;
  // inradius 4 gives circumference 8π; outer rectangle 12 by 7 gives diagonal²=193.
  const answers = [16, 6, 30, 4, 8, 29, 12, 8, 193];
  REASONING_MATH.forEach((family, index) =>
    expect(family.make(r).answer, family.id).toBe(answers[index]),
  );
});
it("does not confuse a routine supplied-function substitution with an advanced transformation", () => {
  const base = {
    ...REASONING_READING[0]!,
    section: "math" as const,
    skill: "Advanced Math",
    passage: "",
  };
  expect(
    calibrateMathDemand({
      ...base,
      prompt: "The function f(t) = 3t² − 5t + 1 is defined for all real t. What is f(2)?",
    }).difficulty,
  ).toBe("standard");
  expect(
    calibrateMathDemand({
      ...base,
      prompt:
        "A quadratic function and a line intersect twice. What is the sum of the squared x-coordinates?",
    }).difficulty,
  ).toBe("advanced");
});
it("keeps each new English task in the passage range with distinct choices", () => {
  for (const q of REASONING_READING) {
    expect(q.passage.trim().split(/\s+/).length).toBeGreaterThanOrEqual(25);
    expect(q.passage.trim().split(/\s+/).length).toBeLessThanOrEqual(150);
    expect(new Set(q.choices.map((c) => c.trim())).size).toBe(4);
    expect(q.choices[Number(q.answer)]).toBeTruthy();
  }
});
it("reconstructs a saved v4 exam after the new version ships", () => {
  let e = prepareRealisticExam(createFreeExam("full", 9, 0), 4);
  while (e.stage < 5) {
    for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = q.answer;
    e = advanceExam(e, 0);
  }
  expect(
    gradeCreditExam({
      mode: "full",
      seed: e.seed,
      adaptive: false,
      answers: e.answers,
      questionIds: examQuestions(e).map((q) => q.id),
    }).correct,
  ).toBe(98);
});
