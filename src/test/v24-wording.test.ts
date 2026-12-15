import { describe, expect, it } from "vitest";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";

type Version = Parameters<typeof prepareRealisticExam>[1];

function sit(start: ExamState, version: Version, strong: boolean) {
  let exam = prepareRealisticExam(start, version);
  const out: ExamQuestion[] = [];
  while (exam.stage < 5) {
    const module = exam.modules[exam.stage] ?? [];
    out.push(...module);
    for (const q of module) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return out;
}

describe("v24 exam wording", { timeout: 900000 }, () => {
  it("is still available as a version", () => {
    expect(prepareRealisticExam(createFreeExam("full", 1, 0), 24).realistic).toBe(24);
  });

  it("applies the practice fixes by choice text and changes nothing else", () => {
    const changed = new Set<string>();
    for (const n of [3, 58, 102, 127, 135])
      for (const make of [
        () => createFreeExam("full", n, 0),
        () => createAdaptiveExam("full", n, 0),
        () => createFreshExam(n, 0),
      ])
        for (const strong of [true, false]) {
          const before = sit(make(), 23, strong);
          const after = sit(make(), 24, strong);
          expect(after.map((q) => q.id)).toEqual(before.map((q) => q.id));
          after.forEach((q, i) => {
            const old = before[i]!;
            expect(q.answer).toBe(old.answer);
            expect(q.choices[Number(q.answer)]).toBe(old.choices[Number(old.answer)]);
            if (JSON.stringify(q) === JSON.stringify(old)) return;
            changed.add(q.id.split("-pick-").at(-1)!);
            expect(q.section).toBe("rw");
            expect(new Set(q.choices).size).toBe(4);
            expect([q.prompt, q.passage]).toEqual([old.prompt, old.passage]);
          });
        }
    expect([...changed]).toEqual(["extended-rw-long-paired-market-ledgers"]);
  });

  it("gives the market-ledgers question Codex's wrong answers in the exam's own order", () => {
    const q = [102, 135]
      .flatMap((n) => [
        createFreeExam("full", n, 0),
        createAdaptiveExam("full", n, 0),
        createFreshExam(n, 0),
      ])
      .flatMap((start) => [...sit(start, 24, true), ...sit(start, 24, false)])
      .find((x) => x.id.endsWith("-pick-extended-rw-long-paired-market-ledgers"));
    expect(q).toBeDefined();
    if (!q) return;
    expect(q.choices[Number(q.answer)]).toMatch(/treats the additional records as evidence/);
    expect(q.choices.some((c) => /cheaper shipping as the result of more dealers/.test(c))).toBe(
      true,
    );
    expect(q.choices.some((c) => /traces the earlier system to the cost of shipping/.test(c))).toBe(
      false,
    );
  });
});
