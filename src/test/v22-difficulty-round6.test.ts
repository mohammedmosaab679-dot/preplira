import { expect, it } from "vitest";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { deliveredDifficultyV22, difficultyV22 } from "@/lib/v22-difficulty";
import { V22_MID_ENGLISH } from "@/lib/v22-english-long";
import { mathCatalogV22 } from "@/lib/exam-realism-v2";

it("re-reviews all six rewritten mid-length rows without changing source tiers or keys", () => {
  const keys = ["Thus,", "Even so,", "Accordingly,", "incomplete", "fragmentary", "practical"];
  expect(V22_MID_ENGLISH).toHaveLength(keys.length);
  const standard = new Set(["v22-mid-transition-1", "v22-mid-words-4"]);
  // The limitation/finding contrast and trimmed record remain local decisions;
  // the other four now require reconciling chronology, evidence or scope.
  for (const source of V22_MID_ENGLISH) {
    const before = JSON.stringify(source);
    expect(new Set(source.choices).size).toBe(4);
    expect(source.difficulty).toBe("advanced");
    expect(difficultyV22(source)).toBe(source);
    for (const stage of [0, 1])
      for (const hard of [false, true]) {
        const q = { ...source, id: `realism-v22-${stage}-1-pick-${source.id}` };
        const delivered = deliveredDifficultyV22(q, stage, hard);
        expect(delivered).toEqual({
          ...q,
          difficulty: standard.has(source.id) ? "standard" : "advanced",
        });
        expect(deliveredDifficultyV22(delivered, stage, hard)).toBe(delivered);
        const old = { ...q, id: q.id.replace("v22", "v21") };
        expect(deliveredDifficultyV22(old, stage, hard)).toBe(old);
      }
    expect(JSON.stringify(source)).toBe(before);
  }
});

// Independent reading confirms the three repaired keys and the other three.
it.each(["Thus,", "Even so,", "Accordingly,", "incomplete", "fragmentary", "practical"])(
  "requires the mid-length row's supported key: %s",
  (key) => {
    const source = V22_MID_ENGLISH.find((q) => q.choices.includes(key))!;
    expect(source).toBeDefined();
    expect(source.choices[Number(source.answer)]).toBe(key);
  },
);

it("keeps general-form circle area standard: complete both squares and use the resulting r²", () => {
  const shape = mathCatalogV22()
    .flat()
    .find((s) => s.key === "v22-circle-general-form-area")!;
  expect(shape).toBeDefined();
  expect([...shape.difficulties]).toEqual(["advanced"]);
  for (const seed of [1, 7, 101, 104729]) {
    const source = shape.make(seed, "advanced", false)!;
    expect(source).toBeDefined();
    const q = { ...source, id: `realism-v22-4-1-pick-${source.id}` };
    expect(deliveredDifficultyV22(q, 4, true)).toEqual({ ...q, difficulty: "standard" });
    expect(deliveredDifficultyV22(q, 3, true)).toBe(q);
  }
});

it("rejudges the seed contrast, ticket system, inverse/forward composition and easier opening", () => {
  const sit = (hard: boolean, seed = 1) => {
    let exam = prepareRealisticExam(
      hard ? createFreshExam(seed, 0) : createAdaptiveExam("full", seed, 0),
      22,
    );
    while (exam.stage < 4) {
      for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = hard ? q.answer : "x";
      exam = advanceExam(exam, 0);
    }
    return exam.modules;
  };
  const hard = sit(true);
  // Claude's round-7c source-tier/home change moves this M2 item from sitting 4 to 16.
  const seed = sit(true, 16)[1]!.find((q) => q.id.includes("reviewed-rw-seed-vault"))!;
  expect(seed.id).toContain("reviewed-rw-seed-vault");
  expect(seed.passage).toContain("single collection");
  expect(seed.choices[Number(seed.answer)]).toBe("differentiate");
  expect(seed.difficulty).toBe("standard");
  const tickets = hard[4]![9]!;
  expect(tickets.id).toContain("~v11-quotient-and-remainder~");
  expect(tickets.difficulty).toBe("standard");
  expect(Number(tickets.choices[Number(tickets.answer)])).toBe(15);
  // This sitting takes the g(t) fallback. Recover f(t), undo f, then evaluate
  // g at the recovered input: advanced remains earned, without changing M1 mix.
  const composition = hard[3]![21]!;
  expect(composition.id).toContain("~v13-order-of-functions~");
  expect(composition.prompt).toContain("what is the value of g(t)?");
  expect(composition.choices[Number(composition.answer)]).toBe("16");
  expect(composition.difficulty).toBe("advanced");
  // Three direct opening tasks, then a standard task before the fourth foundation.
  const easy = sit(false)[4]!;
  expect(easy.slice(0, 4).map((q) => q.difficulty)).toEqual([
    "foundation",
    "foundation",
    "foundation",
    "standard",
  ]);
  expect(easy.filter((q) => q.difficulty === "foundation")).toHaveLength(11);
}, 900000);
