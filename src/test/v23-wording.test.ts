import { describe, expect, it } from "vitest";
import { advanceExam, createFreeExam, prepareRealisticExam, type ExamState } from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";

function math(start: ExamState, version: 22 | 23, strong: boolean): ExamQuestion[] {
  let exam = prepareRealisticExam(start, version);
  const found: ExamQuestion[] = [];
  while (exam.stage < 5) {
    const module = exam.modules[exam.stage] ?? [];
    if (exam.stage > 2) found.push(...module);
    for (const q of module) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return found;
}

const composition = /\b[fg]\([fg]\(/;
const sineCosine = /sin.*= cos/s;

describe("v23 composition and sine-cosine wording", () => {
  it("rewords only the prompt, and every such question gets the new wording", { timeout: 600000 }, () => {
    let reworded = 0;
    const missed = new Set<string>();
    for (let n = 1; n <= 60; n++)
      for (const strong of [true, false]) {
        const before = math(createFreeExam("full", n, 0), 22, strong);
        const after = math(createFreeExam("full", n, 0), 23, strong);
        expect(after.map((q) => ({ ...q, prompt: "" }))).toEqual(before.map((q) => ({ ...q, prompt: "" })));
        after.forEach((q, i) => {
          const old = before[i]!.prompt;
          if (!composition.test(old) && !sineCosine.test(old)) {
            expect(q.prompt).toBe(old);
            return;
          }
          if (q.prompt === old) missed.add(old);
          else reworded++;
          expect(q.prompt).not.toMatch(/^Let |\|r − s\||for every x|undefined/);
        });
      }
    expect([...missed]).toEqual([]);
    expect(reworded).toBeGreaterThan(50);
  });
});
