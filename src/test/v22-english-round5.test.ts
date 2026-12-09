import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V22_LONG_ENGLISH } from "@/lib/v22-english-long";
import { designIdeaV22 } from "@/lib/v22-english-ideas";
import { englishFixV22 } from "@/lib/v22-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const base = (q: ExamQuestion) => q.id.split("-pick-").at(-1)!;
const key = (q: ExamQuestion) => q.choices[Number(q.answer)]!;

/** Both English modules of one v22 sitting; the weaker student misses every Module 1 item. */
function english(n: number, strong: boolean): ExamQuestion[][] {
  let exam = prepareRealisticExam(
    strong ? createFreshExam(n, 0) : createAdaptiveExam("full", n, 0),
    22,
  );
  const modules: ExamQuestion[][] = [];
  for (let guard = 0; exam.stage < 2 && guard < 4; guard++) {
    const module = exam.modules[exam.stage] ?? [];
    modules.push(module);
    for (const q of module) exam.answers[q.id] = strong ? q.answer : "x";
    exam = advanceExam(exam, 0);
  }
  return modules;
}
const hard = Array.from({ length: 30 }, (_, i) => english(i + 1, true));
const easier = Array.from({ length: 30 }, (_, i) => english(i + 1, false));

describe("v22 round 5 English", { timeout: 600000 }, () => {
  it("new long rows are long, well formed and of the intended type", () => {
    expect(V22_LONG_ENGLISH.length).toBeGreaterThanOrEqual(8);
    const hedge = /\b(although|though|probably|appears?|seems?|suggests?|likely|may)\b/i;
    for (const q of V22_LONG_ENGLISH) {
      const type = q.id.replace(/^v22-long-/, "").replace(/-\d+$/, "");
      expect(reviewedReadingType(q), q.id).toBe(type);
      // Words in Context keeps the house limit of 90 words; every other row is 110-150 words.
      const [min, max] = type === "words" ? [75, 90] : [110, 150];
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(min);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(max);
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(q.difficulty, q.id).toBe("advanced");
      expect(designIdeaV22(q), q.id).toBeUndefined();
      expect(words(q.explanation), q.id).toBeGreaterThanOrEqual(40);
      // The key is never the one longest choice, and hedging does not single it out.
      const lengths = q.choices.map((c) => c.length);
      expect(lengths.filter((l) => l >= lengths[Number(q.answer)]!).length, q.id).toBeGreaterThan(
        1,
      );
      const hedged = q.choices.filter((c) => hedge.test(c)).length;
      expect([0, 4], q.id).toContain(hedged);
    }
  });

  it("every new long row reaches a real sitting", () => {
    const delivered = new Set(hard.flat(2).concat(easier.flat(2)).map(base));
    for (const q of V22_LONG_ENGLISH) expect(delivered.has(q.id), q.id).toBe(true);
  });

  it("hard-route passages repeat across a 12-test window less than 2% of the time", () => {
    const last = new Map<string, number>();
    let repeats = 0;
    let total = 0;
    hard.forEach((modules, i) => {
      for (const q of modules.flat()) {
        const k = base(q);
        total++;
        if (last.has(k) && i - last.get(k)! < 12) repeats++;
        last.set(k, i);
      }
    });
    expect(repeats / total).toBeLessThan(0.02);
  });

  it("a sitting tests each study-design idea at most once", () => {
    for (const modules of [...hard, ...easier]) {
      const ideas = modules.flat().map(designIdeaV22).filter(Boolean);
      expect(new Set(ideas).size).toBe(ideas.length);
    }
  });

  it("rewritten items keep their new key wherever selection put it", () => {
    const keys: Record<string, RegExp> = {
      "extended-rw-long-statistical-museum": /^Among visitors who gave the same rating/,
      "extended-rw-long-terraces": /^The east-facing terraces' greater age/,
      "extended-rw-long-shell-replicas": /^They likely show one way/,
      "extended-rw-long-copies": /^Unlike the proposal/,
      "reviewed-rw-telescope-time": /^feasible$/,
      "v8-grammar-boundaries-19": /^engines,$/,
      "v8-grammar-boundaries-4": /^riverbank;$/,
      "extended-rw-butterflies": /^had counted$/,
      "v8-grammar-transition-56": /^Ironically,$/,
      "v10-language-words-66": /^faded$/,
      "v10-language-words-67": /^shy$/,
      "v14-language-words-52": /^curious$/,
      "reviewed-rw-migration-notes": /^With no comparison bay/,
    };
    let checked = 0;
    for (const q of [...hard, ...easier].flat(2)) {
      const expected = keys[base(q)];
      if (!expected) continue;
      checked++;
      expect(key(q), base(q)).toMatch(expected);
      expect(new Set(q.choices).size, base(q)).toBe(4);
    }
    expect(checked).toBeGreaterThanOrEqual(20);
  });

  it("long reading rows have short, concrete choices", () => {
    for (const id of ["extended-rw-long-terraces", "extended-rw-long-copies"]) {
      const q = hard.flat(2).find((item) => base(item) === id);
      expect(q, id).toBeDefined();
      for (const choice of q!.choices) expect(words(choice), id).toBeLessThanOrEqual(22);
    }
  });

  it("a rewrite puts the new key wherever selection put the old one", () => {
    // The shell-replicas row is no longer delivered in the first 100 hard sittings, so its
    // rewrite is checked on the item as selection hands it over, at each answer position.
    const oldKey =
      "They show that a proposed manufacturing method is plausible and guide further tests, although a matching edge alone cannot identify the actual ancient method.";
    for (let position = 0; position < 4; position++) {
      const wrong = ["one", "two", "three"];
      const choices = [...wrong];
      choices.splice(position, 0, oldKey);
      const q = englishFixV22({
        id: "realism-v22-0-4-pick-extended-rw-long-shell-replicas",
        section: "rw",
        skill: "Text Structure and Purpose",
        passage:
          "To explain differences among ancient shell ornaments, an archaeologist manufactures copies.",
        prompt: "Which choice best describes the argument the text makes about the replicas?",
        choices,
        answer: String(position),
        explanation: "",
        difficulty: "advanced",
        input: "choice",
      });
      expect(key(q)).toMatch(/^They likely show one way/);
      expect(new Set(q.choices).size).toBe(4);
      for (const choice of q.choices) expect(words(choice)).toBeLessThanOrEqual(22);
    }
  });
});
