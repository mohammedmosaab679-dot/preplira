import { describe, expect, it } from "vitest";
import {
  ACT_FORM_COUNTS,
  actFormsForSeries,
  actForm,
  actRandom,
  type ActDraft,
  type ActWrittenSet,
} from "@/lib/act-forms";
import { ACT_MATH_A } from "@/lib/act-math-a";
import { ACT_MATH_B } from "@/lib/act-math-b";
import { ACT_MATH_C } from "@/lib/act-math-c";
import { ACT_MATH_E } from "@/lib/act-math-e";
import { ACT_MATH_F } from "@/lib/act-math-f";
import { ACT_MATH_G } from "@/lib/act-math-g";
import { ACT_SCIENCE_A } from "@/lib/act-science-a";
import { ACT_SCIENCE_B } from "@/lib/act-science-b";
import { ACT_SCIENCE_C } from "@/lib/act-science-c";
import { ACT_ENGLISH_A } from "@/lib/act-english-a";
import { ACT_ENGLISH_B } from "@/lib/act-english-b";
import { ACT_ENGLISH_C } from "@/lib/act-english-c";
import { ACT_ENGLISH_D } from "@/lib/act-english-d";
import { ACT_READING_LITERARY } from "@/lib/act-reading-literary";
import { ACT_READING_SOCIAL } from "@/lib/act-reading-social";
import { ACT_READING_HUMANITIES } from "@/lib/act-reading-humanities";
import { ACT_READING_NATURAL } from "@/lib/act-reading-natural";
import { ACT_MATH_FAMILIES } from "@/lib/act-math-families";
import { ACT_SCIENCE_GENERATORS } from "@/lib/act-science-generators";
import { ACT_ENGLISH_POOL } from "@/lib/act-english-pool";
import { ACT_READING_POOL } from "@/lib/act-reading-pool";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
// Positions must not be named in explanations, because the engine shuffles Math and Science choices.
const POSITION =
  /\b(choice|option|answer) [A-DF-J]\b|\b[A-DF-J]\) |\b(first|second|third|fourth|last) (choice|option)/i;

function checkDraft(d: ActDraft, where: string) {
  const all = [d.answer, ...d.wrong];
  expect(
    all.every((c) => typeof c === "string" && c.trim().length > 0),
    `${where} empty choice`,
  ).toBe(true);
  expect(
    new Set(all.map((c) => c.trim())).size,
    `${where} repeated choice: ${all.join(" | ")}`,
  ).toBe(4);
  expect(d.prompt.length, `${where} prompt`).toBeGreaterThan(15);
  expect(words(d.explanation), `${where} explanation`).toBeGreaterThanOrEqual(12);
  expect(POSITION.test(d.explanation), `${where} names a position`).toBe(false);
  expect(
    /NaN|undefined|Infinity|\[object/.test(all.join(" ") + d.prompt),
    `${where} broken value`,
  ).toBe(false);
}

describe.each([
  ["A", ACT_MATH_A],
  ["B", ACT_MATH_B],
  ["C", ACT_MATH_C],
  ["E", ACT_MATH_E],
  ["F", ACT_MATH_F],
  ["G", ACT_MATH_G],
])("ACT Math part %s", (_, families) => {
  it.skipIf(families.length === 0)("every template works for 300 seeds and varies", () => {
    for (const f of families) {
      const prompts = new Set<string>();
      for (let s = 1; s <= 300; s++) {
        const d = f.make(actRandom(s * 7919 + 13));
        checkDraft(d, `${f.id} seed ${s}`);
        prompts.add(d.prompt);
      }
      expect(prompts.size, `${f.id} variety`).toBeGreaterThanOrEqual(12);
    }
  });
});

describe.each([
  ["A", ACT_SCIENCE_A],
  ["B", ACT_SCIENCE_B],
  ["C", ACT_SCIENCE_C],
])("ACT Science part %s", (_, gens) => {
  it.skipIf(gens.length === 0)(
    "every generator gives a passage and 7 sound questions for 200 seeds",
    () => {
      for (const g of gens) {
        for (let s = 1; s <= 200; s++) {
          const { passage, questions } = g.make(actRandom(s * 104729 + 7));
          expect(questions.length, `${g.id} count`).toBeGreaterThanOrEqual(7);
          expect(
            (passage.tables?.length ?? 0) +
              (passage.table ? 1 : 0) +
              (passage.paragraphs?.length ?? 0),
            `${g.id} passage`,
          ).toBeGreaterThan(0);
          questions.forEach((q, i) => checkDraft(q, `${g.id} seed ${s} q${i}`));
        }
      }
    },
  );
});

function checkSets(sets: ActWrittenSet[], size: number, english: boolean) {
  const ids = new Set<string>();
  for (const set of sets) {
    expect(ids.has(set.id), `${set.id} repeated id`).toBe(false);
    ids.add(set.id);
    expect(set.questions.length, `${set.id} size`).toBe(size);
    const text = (set.passage.paragraphs ?? []).join("\n");
    const plain = text.replace(/\[\[\d+\|([^\]]+)\]\]/g, "$1");
    if (english) expect(words(plain), `${set.id} length`).toBeGreaterThanOrEqual(280);
    else expect(words(plain), `${set.id} length`).toBeGreaterThanOrEqual(600);
    set.questions.forEach((q, i) => {
      const where = `${set.id} q${i + 1}`;
      expect(q.choices.length, where).toBe(4);
      expect(new Set(q.choices).size, `${where} repeated choice`).toBe(4);
      expect(q.answer >= 0 && q.answer < 4, `${where} key`).toBe(true);
      expect(words(q.explanation), `${where} explanation`).toBeGreaterThanOrEqual(12);
      if (english && q.ref) {
        expect(q.ref, `${where} ref order`).toBe(i + 1);
        expect(text.includes(`[[${q.ref}|`), `${where} underline ${q.ref} missing`).toBe(true);
        expect(q.choices[0], `${where} NO CHANGE first`).toBe("NO CHANGE");
      }
      if (!english) expect(q.prompt.length, where).toBeGreaterThan(10);
    });
  }
}

describe("ACT English and Reading sets", () => {
  for (const [name, sets] of [
    ["A", ACT_ENGLISH_A],
    ["B", ACT_ENGLISH_B],
    ["C", ACT_ENGLISH_C],
    ["D", ACT_ENGLISH_D],
  ] as const)
    it.skipIf(sets.length === 0)(
      `English ${name}: 10 questions per passage, underlines in order`,
      () => checkSets(sets, 10, true),
    );
  for (const [name, sets] of [
    ["literary", ACT_READING_LITERARY],
    ["social", ACT_READING_SOCIAL],
    ["humanities", ACT_READING_HUMANITIES],
    ["natural", ACT_READING_NATURAL],
  ] as const)
    it.skipIf(sets.length === 0)(`Reading ${name}: 9 questions per passage, right category`, () => {
      checkSets(sets, 9, false);
      for (const set of sets) expect(set.category, set.id).toBe(name);
    });
  it("ids are unique across all sets", () => {
    const all = [...ACT_ENGLISH_POOL, ...ACT_READING_POOL].map((s) => s.id);
    expect(new Set(all).size).toBe(all.length);
  });
});

const ready =
  ACT_MATH_FAMILIES.filter((f) => f.level === 1).length >= 15 &&
  ACT_MATH_FAMILIES.filter((f) => f.level === 2).length >= 18 &&
  ACT_MATH_FAMILIES.filter((f) => f.level === 3).length >= 12 &&
  ACT_SCIENCE_GENERATORS.length >= 6 &&
  ACT_ENGLISH_POOL.length >= 5 &&
  ["literary", "social", "humanities", "natural"].every((c) =>
    ACT_READING_POOL.some((s) => s.category === c),
  );

describe("ACT forms", { timeout: 600000 }, () => {
  it.skipIf(!ready)("all available forms of both series build at full length", () => {
    for (const series of [1, 2] as const)
      for (let n = 1; n <= actFormsForSeries(series); n++) {
        const form = actForm(series, n);
        for (const [section, count] of Object.entries(ACT_FORM_COUNTS))
          expect(
            form.sections[section as keyof typeof ACT_FORM_COUNTS].length,
            `ACT ${series} form ${n} ${section}`,
          ).toBe(count);
        const ids = Object.values(form.sections)
          .flat()
          .map((q) => q.id);
        expect(new Set(ids).size, `ACT ${series} form ${n} ids`).toBe(ids.length);
      }
  });
  it.skipIf(!ready)("forms are the same every time they are built", () => {
    const a = JSON.stringify(actForm(2, 1));
    expect(JSON.stringify(actForm(2, 1))).toBe(a);
  });
});
