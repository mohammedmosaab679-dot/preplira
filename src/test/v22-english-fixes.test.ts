import { describe, it, expect } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";

/** English modules of one v22 sitting; the weaker student misses every Module 1 item. */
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
const base = (q: ExamQuestion) => q.id.split("-pick-").at(-1)!;
const key = (q: ExamQuestion) => q.choices[Number(q.answer)];

// The v22 rating's two full sittings hold every item fixed in round 2.
const hard = english(true);
const easier = english(false);
const find = (items: ExamQuestion[], id: string) => {
  const q = items.find((item) => base(item) === id);
  expect(q, id).toBeDefined();
  return q!;
};

describe("v22 round-2 English fixes reach real sittings", { timeout: 300000 }, () => {
  it("1. one sitting no longer repeats the lottery-group or town-clock idea", () => {
    for (const items of [hard, easier]) {
      const lotteryGroups = items.filter(
        (q) =>
          /lottery/i.test(q.passage) &&
          /kept every|preserve the groups|counting all/i.test(
            `${q.passage} ${q.choices.join(" ")}`,
          ),
      );
      expect(lotteryGroups.length).toBeLessThanOrEqual(1);
      const townClocks = items.filter(
        (q) => /\bclock\b/i.test(q.passage) && /\b(town|square)\b/i.test(q.passage),
      );
      expect(townClocks.length).toBeLessThanOrEqual(1);
    }
    expect(find(hard, "extended-rw-long-statistical-museum").passage).not.toMatch(/lottery/);
    expect(find(easier, "v8-grammar-boundaries-25").passage).toMatch(/weather vane/);
  });

  it("2. Central Ideas items use College Board stems", () => {
    expect(find(easier, "extended-rw-map").prompt).toMatch(/^Based on the text, which choice/);
    expect(find(hard, "extended-rw-long-terraces").prompt).toBe(
      "Which choice best states the main idea of the text?",
    );
  });

  it("3. long reading rows qualify every choice, and foundation words fit half the sentence", () => {
    const hedge = /\b(although|though|while|probably|appears?|seems?|likely)\b/i;
    for (const [items, id] of [
      [hard, "extended-rw-long-shell-replicas"],
      [hard, "extended-rw-long-terraces"],
      [hard, "extended-rw-long-copies"],
    ] as const) {
      const q = find(items, id);
      for (const choice of q.choices) expect(choice, id).toMatch(hedge);
      const lengths = q.choices.map((c) => c.split(/\s+/).length);
      expect(Math.max(...lengths) - Math.min(...lengths), id).toBeLessThanOrEqual(6);
    }
    expect(find(easier, "v10-language-words-67").choices).toEqual([
      "outgoing",
      "lonely",
      "different",
      "shy",
    ]);
    expect(find(easier, "v10-language-words-66").choices).not.toContain("arrived");
  });

  it("4. one-step advanced rows now carry more context", () => {
    const minimum: Record<string, number> = {
      "reviewed-rw-telescope-time": 40,
      "v8-grammar-boundaries-19": 45,
      "v8-grammar-boundaries-4": 35,
      "extended-rw-butterflies": 70,
      "rw-q-0c92713a": 45,
      "v8-grammar-transition-56": 55,
    };
    for (const [id, words] of Object.entries(minimum)) {
      const q = find(hard, id);
      expect(q.passage.split(/\s+/).length, id).toBeGreaterThanOrEqual(words);
      expect(q.passage.split("___").length - 1, id).toBe(1);
    }
    expect(key(find(hard, "v8-grammar-boundaries-4"))).toBe("riverbank;");
    expect(find(hard, "extended-rw-butterflies").choices).toContain("has counted");
  });

  it("every fixed item keeps four distinct choices and its key position", () => {
    const expected: [ExamQuestion[], string, string][] = [
      [hard, "extended-rw-long-statistical-museum", "3"],
      [easier, "v8-grammar-boundaries-25", "3"],
      [easier, "extended-rw-map", "2"],
      [hard, "extended-rw-long-terraces", "3"],
      [hard, "extended-rw-long-shell-replicas", "3"],
      [hard, "extended-rw-long-copies", "2"],
      [easier, "v10-language-words-67", "3"],
      [easier, "v10-language-words-66", "2"],
      [hard, "reviewed-rw-telescope-time", "1"],
      [hard, "v8-grammar-boundaries-19", "3"],
      [hard, "v8-grammar-boundaries-4", "2"],
      [hard, "extended-rw-butterflies", "1"],
      [hard, "rw-q-0c92713a", "0"],
      [hard, "v8-grammar-transition-56", "0"],
    ];
    for (const [items, id, answer] of expected) {
      const q = find(items, id);
      expect(q.answer, id).toBe(answer);
      expect(new Set(q.choices).size, id).toBe(4);
      // The map item keeps its own explanation; only its stem changed.
      if (id !== "extended-rw-map")
        expect(q.explanation.split(/\s+/).length, id).toBeGreaterThanOrEqual(15);
    }
  });
});
