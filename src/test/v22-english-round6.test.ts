import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import {
  advanceExam,
  createAdaptiveExam,
  createFreshExam,
  prepareRealisticExam,
} from "@/lib/exam-engine";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V22_MID_ENGLISH } from "@/lib/v22-english-long";
import { V22_ENGLISH, englishFixV22 } from "@/lib/v22-english";
import { V12_READING } from "@/lib/v12-reading";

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

/** A shared item as selection delivers it: renamed, and with the key moved to `at`. */
function delivered(q: ExamQuestion, stage: number, at: number): ExamQuestion {
  const choices = q.choices.filter((_, i) => i !== Number(q.answer));
  choices.splice(at, 0, key(q));
  return { ...q, id: `realism-v22-${stage}-0-pick-${q.id}`, choices, answer: String(at) };
}

/** A minimal shared item with its key first. */
function item(id: string, passage: string, choices: string[]): ExamQuestion {
  return {
    id,
    section: "rw",
    skill: "Words in Context",
    passage,
    prompt: "p",
    choices,
    answer: "0",
    explanation: "",
    difficulty: "advanced",
    input: "choice",
  } as ExamQuestion;
}

function shared(pool: readonly unknown[], id: string): ExamQuestion {
  const q = (pool as ExamQuestion[]).find((item) => item.id === id);
  expect(q, id).toBeDefined();
  return q!;
}

describe("v22 round 6 English", { timeout: 600000 }, () => {
  it("the parallel-infinitive item has one grammatical answer", () => {
    const q = V22_ENGLISH.find((item) => item.id === "v22-sec-form-20")!;
    expect(key(q)).toBe("to note");
    expect(q.choices).not.toContain("also note");
    expect(q.choices).toContain("to noting");
  });

  it("the Orsay passage keeps one name and one set of pronouns", () => {
    const source = shared(V12_READING, "v12-reading-words-1");
    for (const at of [0, 3]) {
      const q = englishFixV22(delivered(source, 1, at));
      expect(q.passage).toContain("Count Orsay");
      expect(q.passage).not.toMatch(/\b(she|her|hers|herself)\b/i);
      expect(q.answer).toBe(String(at));
      expect(key(q)).toBe("expedience");
      expect(words(q.explanation)).toBeGreaterThanOrEqual(40);
    }
  });

  it("the seed-vault item gives consolidate a real pull", () => {
    // As the v21 evidence delivers it (reviewed-reading-expansion.ts, blank normalized).
    const source = item(
      "reviewed-rw-seed-vault",
      "The recovered samples looked identical under a microscope. Yet one batch germinated readily after a cool night, whereas the other needed several weeks of cold. That requirement helped the botanist ___ the two batches even though their seeds looked alike.",
      ["differentiate", "consolidate", "propagate", "reconstruct"],
    );
    const q = englishFixV22(delivered(source, 1, 2));
    expect(q.passage).toMatch(/single collection/);
    expect(q.passage).toMatch(/same faded label/);
    expect(key(q)).toBe("differentiate");
    expect(q.answer).toBe("2");
    expect(q.explanation).toMatch(/Consolidate/);
  });

  it("the plover distractors misread a note instead of inventing one", () => {
    // The choices as v17 delivers them (v17-reading.ts), before the v22 swap.
    const q = englishFixV22({
      id: "realism-v22-1-0-pick-reviewed-rw-migration-notes",
      section: "rw",
      skill: "Rhetorical Synthesis",
      passage: "notes",
      prompt: "p",
      choices: [
        "With no comparison bay, the study could not isolate the local lighting change from other changes that happened at the same time.",
        "With no comparison bay, the higher counts after the lighting change establish that lighting alone altered the plovers’ flights.",
        "Because counts were higher only from midnight to 2 a.m., the study establishes that lighting had no effect at other times.",
        "The study counted flights before and after the lighting change, so other simultaneous changes were already controlled for.",
      ],
      answer: "0",
      explanation: "",
      difficulty: "standard",
      input: "choice",
    } as ExamQuestion);
    expect(key(q)).toMatch(/^With no comparison bay/);
    expect(q.choices.join(" ")).not.toMatch(/too few nights|draws gray plovers/);
    expect(q.choices.some((c) => /logged only after/.test(c))).toBe(true);
    expect(q.choices.some((c) => /other bays/.test(c))).toBe(true);
    // The key is the shortest choice, and the explanation names choices by content.
    expect(Math.min(...q.choices.map((c) => c.length))).toBe(key(q).length);
    expect(q.explanation).not.toMatch(/\b(first|second|third|fourth)\b/i);
  });

  it("no v22 English explanation names a choice by its position", () => {
    const position =
      /\b(first|second|third|fourth) (choice|alternative|option)\b|\bthe (second|third|fourth),/i;
    for (const q of V22_ENGLISH) expect(q.explanation, q.id).not.toMatch(position);
  });

  it("Module 2 delivers a different Curitiba sentence that tests the same rule", () => {
    // As delivered from sat-style-reading.ts.
    const source = item(
      "sat-style-rw-boundaries-10-0-foundation",
      "When the city of Curitiba, Brazil, introduced express bus lanes in the ___ planners also designed raised boarding tubes so that passengers could pay their fares before the bus arrived.",
      ["1970s,", "1970s;", "1970s.", "1970s:"],
    );
    const first = englishFixV22(delivered(source, 0, 1));
    expect(first.passage).toContain("Curitiba");
    const second = englishFixV22(delivered(source, 1, 3));
    expect(second.passage).not.toContain("Curitiba");
    expect(second.answer).toBe("3");
    expect(key(second)).toBe("spring,");
    expect(new Set(second.choices).size).toBe(4);
    expect(second.passage.split("___")).toHaveLength(2);
  });

  const hard = Array.from({ length: 12 }, (_, i) => english(i + 1, true));
  const easier = Array.from({ length: 12 }, (_, i) => english(i + 1, false));

  it("the fresh and adaptive tests of one number never share the Curitiba text", () => {
    let pairs = 0;
    for (let i = 0; i < 12; i++) {
      const a = new Set(hard[i]!.flat().map((q) => q.passage));
      const b = easier[i]!.flat().filter((q) => a.has(q.passage));
      if (b.length) pairs++;
      expect(
        b.some((q) => q.passage.includes("Curitiba")),
        `test ${i + 1}`,
      ).toBe(false);
    }
    console.log(`fresh/adaptive pairs sharing an English passage: ${pairs}/12`);
  });

  // Round 7: rows 2, 3 and 5 had shipped with a distractor in the key slot.
  it.each([
    ["v22-mid-transition-0", "Thus,", ["Nevertheless,", "Similarly,", "For instance,"]],
    ["v22-mid-transition-1", "Even so,", ["In fact,", "Consequently,", "Likewise,"]],
    ["v22-mid-transition-2", "Accordingly,", ["Nonetheless,", "By comparison,", "Granted,"]],
    ["v22-mid-words-3", "incomplete", ["outdated", "inaccurate", "careless"]],
    ["v22-mid-words-4", "fragmentary", ["intact", "indecipherable", "decorative"]],
    ["v22-mid-words-5", "practical", ["symbolic", "defensive", "accidental"]],
  ])("%s keys the supported answer %s", (id, key, wrong) => {
    const q = V22_MID_ENGLISH.find((item) => item.id === id)!;
    expect(q).toBeDefined();
    expect(q.choices[Number(q.answer)]).toBe(key);
    expect(q.choices.filter((c) => c !== key).sort()).toEqual([...wrong].sort());
    // The explanation names every wrong choice, and no colon gloss defines a word key.
    for (const w of wrong)
      expect(q.explanation.toLowerCase()).toContain(w.replace(",", "").toLowerCase());
    if (id.includes("words")) expect(q.passage).not.toMatch(/___:/);
  });

  it("new mid-length rows are well formed, advanced proposals and reach a sitting", () => {
    expect(V22_MID_ENGLISH).toHaveLength(6);
    const more = Array.from({ length: 30 }, (_, i) => english(i + 13, true));
    const seen = new Set(hard.concat(easier, more).flat(2).map(base));
    for (const q of V22_MID_ENGLISH) {
      const type = q.id.replace(/^v22-mid-/, "").replace(/-\d+$/, "");
      expect(reviewedReadingType(q), q.id).toBe(type);
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(60);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(90);
      expect(q.passage.split("___"), q.id).toHaveLength(2);
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(q.difficulty, q.id).toBe("advanced");
      expect(words(q.explanation), q.id).toBeGreaterThanOrEqual(40);
      const lengths = q.choices.map((c) => c.length);
      expect(lengths.filter((l) => l >= lengths[Number(q.answer)]!).length, q.id).toBeGreaterThan(
        1,
      );
      expect(seen.has(q.id), `${q.id} never delivered`).toBe(true);
    }
  });
});
