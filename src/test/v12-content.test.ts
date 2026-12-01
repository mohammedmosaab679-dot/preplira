import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  prepareRealisticExam,
  type ExamState,
} from "@/lib/exam-engine";
import { rwType } from "@/lib/realism-audit";
import { V12_LITERARY } from "@/lib/v12-literary";
import { V12_READING } from "@/lib/v12-reading";
import { mathWordingV12, standardWording } from "@/lib/v12-wording";

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
function sit(start: ExamState, strong = true) {
  let exam = prepareRealisticExam(start, 12);
  while (exam.stage < 5) {
    for (const q of exam.modules[exam.stage] ?? []) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return exam;
}

describe("v12 content", () => {
  it("is well formed", () => {
    expect(new Set(V12_READING.map((q) => q.id)).size).toBe(V12_READING.length);
    expect(new Set(V12_READING.map((q) => q.passage)).size).toBe(V12_READING.length);
    for (const q of V12_READING) {
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(25);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(150);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      expect(q.explanation).not.toMatch(
        /\b(first|second|third|fourth|last) (choice|option)|[Cc]hoice [A-D]\b/,
      );
      const quoted = /sentence “([^”]+)”|phrase “([^”]+)”/.exec(q.prompt);
      if (quoted) expect(q.passage, q.id).toContain(quoted[1] ?? quoted[2]);
    }
  });
  it("names the author, year and title of every literary text", () => {
    for (const q of V12_LITERARY)
      expect(q.passage, q.id).toMatch(
        /^The following text is from .+’s (1[78]\d\d|19[012]\d) (novel|poem|book|short story) /,
      );
    // Public domain in the United States: published before 1929.
    for (const q of V12_LITERARY)
      expect(Number(/’s (\d{4})/.exec(q.passage)![1])).toBeLessThan(1929);
    const poems = V12_LITERARY.filter((q) => /^.+ poem /.test(q.passage.split("\n")[0]!));
    expect(poems.length).toBeGreaterThanOrEqual(12);
    for (const q of poems) expect(q.passage.split("\n").length, q.id).toBeGreaterThan(4);
  });
  it("keeps the answer when it standardizes wording", () => {
    const q = {
      id: "x",
      section: "rw",
      skill: "Transitions",
      passage: "It rained all night. _____, the game was moved indoors for the whole team.",
      prompt: "Which transition most logically completes the text?",
      choices: ["For this reason", "In comparison", "Previously", "Instead"],
      answer: "0",
      explanation: "",
      difficulty: "standard",
      input: "choice",
    } as ExamQuestion;
    const next = standardWording(q, "transition");
    expect(next.passage).toContain("night. ___ the game");
    expect(next.choices[0]).toBe("For this reason,");
    expect(next.answer).toBe("0");
  });
  it("makes confusing Math wording clear without changing values", () => {
    const make = (prompt: string) =>
      mathWordingV12({ prompt, explanation: "", choices: [] } as unknown as ExamQuestion).prompt;
    expect(make("The roots are positive and in the ratio 3:6.")).toContain("ratio 1:2");
    expect(make("The height is 4/6 of the original height.")).toContain("2/3 of");
    expect(make("The intercepts are 8/4 units apart.")).toContain("2 units apart");
    expect(make("A car costs $12500.")).toContain("$12,500");
    expect(make("The slope is 4/6.")).toContain("4/6.");
  });
});

describe("v12 sittings", { timeout: 900000 }, () => {
  const sittings = Array.from({ length: 12 }, (_, i) => i + 1).flatMap((n) => [
    sit(createFreeExam("full", n, 0)),
    sit(createFreeExam("full", n * 53, 0)),
    sit(createAdaptiveExam("full", n * 11, 0), n % 2 === 0),
    sit(createFreshExam(n * 13, 0)),
  ]);
  it("use standard SAT stems and no retired questions", () => {
    for (const exam of sittings)
      for (const q of [...exam.modules[0]!, ...exam.modules[1]!]) {
        expect(q.id, q.id).not.toMatch(/rw-vocabulary-|public-rw-|source-.*-reading/);
        expect(q.passage, q.id).not.toMatch(/____|adapted from an original/);
        expect(q.prompt, q.id).not.toMatch(
          /Standard English conventions\?|most logical and precise word\?|^What (function|role) |^Which inference (is|about)(?!.*underlined)|best uses the notes|Which transition most/,
        );
      }
  });
  it("include literary passages in every test", () => {
    for (const exam of sittings) {
      const literary = [...exam.modules[0]!, ...exam.modules[1]!].filter((q) =>
        q.id.includes("v12-literary"),
      );
      expect(literary.length).toBeGreaterThanOrEqual(1);
      expect(literary.length).toBeLessThanOrEqual(4);
    }
    const all = sittings.flatMap((e) => [...e.modules[0]!, ...e.modules[1]!]);
    expect(
      all.filter((q) => q.id.includes("v12-literary")).length / sittings.length,
    ).toBeGreaterThanOrEqual(2);
  });
  it("keep every English domain inside the published ranges", () => {
    for (const exam of sittings) {
      const counts = [0, 0, 0, 0];
      for (const q of [...exam.modules[0]!, ...exam.modules[1]!]) {
        const t = rwType(q);
        counts[
          ["words", "structure", "cross-text"].includes(t)
            ? 0
            : ["boundaries", "form"].includes(t)
              ? 2
              : ["transition", "synthesis"].includes(t)
                ? 3
                : 1
        ]!++;
      }
      [
        [13, 15],
        [12, 14],
        [11, 15],
        [8, 12],
      ].forEach(([low, high], i) => {
        expect(counts[i]).toBeGreaterThanOrEqual(low!);
        expect(counts[i]).toBeLessThanOrEqual(high!);
      });
    }
  });
  it("have clean Math wording", () => {
    for (const exam of sittings)
      for (const q of [...exam.modules[3]!, ...exam.modules[4]!]) {
        expect(q.prompt, q.id).not.toMatch(/if B instead starts|\$\d{4,}(?![\d,])/);
        expect(q.id, q.id).not.toMatch(/affine-addition-identity|replaced-observation-spread/);
      }
  });
  it("do not depend on the order opened and grade exactly", () => {
    const ids = (n: number) => examQuestions(sit(createFreeExam("full", n, 0))).map((q) => q.id);
    const late = ids(23);
    for (let n = 700; n < 730; n++) ids(n);
    expect(ids(23)).toEqual(late);
    for (const strong of [true, false]) {
      const exam = sit(createFreshExam(31, 0), strong);
      const questions = examQuestions(exam);
      const grade = gradeCreditExam({
        mode: exam.mode!,
        seed: exam.seed,
        adaptive: exam.adaptive !== false,
        answers: exam.answers,
        questionIds: questions.map((q) => q.id),
      });
      expect(grade.correct).toBe(strong ? questions.length : 0);
    }
  });
});
