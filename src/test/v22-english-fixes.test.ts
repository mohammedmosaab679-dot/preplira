import { describe, it, expect } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";

/** English modules of one v22 sitting; the weaker student misses every Module 1 item. */
function english(strong: boolean, n = 1): ExamQuestion[] {
  let exam = prepareRealisticExam(
    strong ? createFreshExam(n, 0) : createAdaptiveExam("full", n, 0),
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

// Round 5 added rows, so the fixed items now spread over the first sittings of each route.
const hardSittings = Array.from({ length: 30 }, (_, i) => english(true, i + 1));
const easierSittings = Array.from({ length: 30 }, (_, i) => english(false, i + 1));
const hard = hardSittings.flat();
const easier = easierSittings.flat();
const find = (items: ExamQuestion[], id: string) => {
  const q =
    items.find((item) => base(item) === id) ??
    [...hard, ...easier].find((item) => base(item) === id);
  expect(q, id).toBeDefined();
  return q!;
};

describe("v22 round-2 English fixes reach real sittings", { timeout: 300000 }, () => {
  it("1. one sitting no longer repeats the lottery-group or town-clock idea", () => {
    for (const items of [...hardSittings, ...easierSittings]) {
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
      // shell-replicas: no longer delivered in 100 hard sittings; see v22-english-round5.test.ts.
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
      "unfriendly",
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

  // Key text at every delivered position: src/test/v22-english-round5.test.ts.
  it("every fixed item keeps four distinct choices", () => {
    const expected: [ExamQuestion[], string][] = [
      [hard, "extended-rw-long-statistical-museum"],
      [easier, "v8-grammar-boundaries-25"],
      [easier, "extended-rw-map"],
      [hard, "extended-rw-long-terraces"],
      [hard, "extended-rw-long-copies"],
      [easier, "v10-language-words-67"],
      [easier, "v10-language-words-66"],
      [hard, "reviewed-rw-telescope-time"],
      [hard, "v8-grammar-boundaries-19"],
      [hard, "v8-grammar-boundaries-4"],
      [hard, "extended-rw-butterflies"],
      [hard, "rw-q-0c92713a"],
      [hard, "v8-grammar-transition-56"],
    ];
    for (const [items, id] of expected) {
      const q = find(items, id);
      expect(new Set(q.choices).size, id).toBe(4);
      // The map item keeps its own explanation; only its stem changed.
      if (id !== "extended-rw-map")
        expect(q.explanation.split(/\s+/).length, id).toBeGreaterThanOrEqual(15);
    }
  });
});
