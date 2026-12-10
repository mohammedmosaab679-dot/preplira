import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { advanceExam, createFreshExam, prepareRealisticExam } from "@/lib/exam-engine";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V22_LONG2_ENGLISH } from "@/lib/v22-english-long2";
import { V22_ENGLISH } from "@/lib/v22-english";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const key = (q: ExamQuestion) => q.choices[Number(q.answer)]!;
const base = (q: ExamQuestion) => q.id.split("-pick-").at(-1)!;
const typeOf = (q: ExamQuestion) => q.id.replace(/^v22-long2-/, "").replace(/-\d+$/, "");

/** Each type's house range (v22-english.test.ts); long reading types sit at its top. */
const RANGE: Record<string, [number, number]> = {
  words: [74, 90],
  synthesis: [95, 120],
  "cross-text": [140, 150],
  structure: [135, 150],
  central: [135, 150],
  inference: [135, 150],
  "evidence-text": [135, 150],
};
/** v22 shuffles key positions, so explanations must never point at a position. */
const POSITION =
  /\b(choice|option|answer) [A-D]\b|\b[A-D]\)|\b(first|second|third|fourth|last|final) (choice|option|answer)\b/i;

/** Both English modules of one v22 sitting on the hard route. */
function hardSitting(n: number): ExamQuestion[] {
  let exam = prepareRealisticExam(createFreshExam(n, 0), 22);
  const first = exam.modules[0] ?? [];
  for (const q of first) exam.answers[q.id] = q.answer;
  exam = advanceExam(exam, 0);
  return [...first, ...(exam.modules[1] ?? [])];
}

describe("v22 round 7 long English rows", () => {
  it("are well formed, sit at the top of their house range and never point at a position", () => {
    expect(V22_LONG2_ENGLISH.length).toBeGreaterThanOrEqual(24);
    for (const q of V22_LONG2_ENGLISH) {
      const type = typeOf(q);
      expect(reviewedReadingType(q), q.id).toBe(type);
      const [min, max] = RANGE[type]!;
      expect(words(q.passage), q.id).toBeGreaterThanOrEqual(min);
      expect(words(q.passage), q.id).toBeLessThanOrEqual(max);
      expect(q.choices, q.id).toHaveLength(4);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      expect(["0", "1", "2", "3"], q.id).toContain(q.answer);
      expect(q.explanation, q.id).not.toMatch(POSITION);
      expect(words(q.explanation), q.id).toBeGreaterThanOrEqual(40);
      // The key is never the one longest choice.
      const lengths = q.choices.map((c) => c.length);
      expect(lengths.filter((l) => l >= key(q).length).length, q.id).toBeGreaterThan(1);
      if (type === "words") {
        expect(q.passage.split("___"), q.id).toHaveLength(2);
        expect(q.passage, q.id).not.toMatch(/___:/);
      }
      if (type === "inference") expect(q.passage.trimEnd().endsWith("___"), q.id).toBe(true);
      if (type === "cross-text") expect(q.prompt, q.id).toMatch(/Text 2/);
      if (type === "synthesis") {
        expect(q.passage.match(/^• /gm)?.length ?? 0, q.id).toBeGreaterThanOrEqual(4);
        expect(q.passage.match(/^• /gm)?.length ?? 0, q.id).toBeLessThanOrEqual(5);
      }
      // Quantitative evidence is prose with numbers, never a described table or graph.
      if (type === "evidence-text") expect(q.prompt, q.id).not.toMatch(/table|graph|chart/i);
    }
  });

  it("enter the v22 pool unchanged and with distinct openings", () => {
    const ids = new Set(V22_ENGLISH.map((q) => q.id));
    for (const q of V22_LONG2_ENGLISH) expect(ids.has(q.id), q.id).toBe(true);
    const openings = new Set(
      V22_LONG2_ENGLISH.map((q) =>
        q.passage.replace(/^While researching[^\n]*\n/, "").slice(0, 60),
      ),
    );
    expect(openings.size).toBe(V22_LONG2_ENGLISH.length);
  });

  it.each([
    ["v22-long2-words-0", "perfunctory"],
    ["v22-long2-words-4", "pedestrian"],
    ["v22-long2-words-6", "disinterested"],
    ["v22-long2-synthesis-7", "Where otters had returned"],
    ["v22-long2-synthesis-10", "so one stem could serve both"],
    ["v22-long2-structure-12", "unexpected sign of care"],
    ["v22-long2-central-14", "usual correction for dust"],
    ["v22-long2-central-15", "emptied in stages"],
    ["v22-long2-inference-17", "fewer young corals than the dark reefs do"],
    ["v22-long2-inference-18", "replacing older ones"],
    ["v22-long2-inference-19", "recut before that print was made"],
    ["v22-long2-cross-text-20", "change in the lake"],
    ["v22-long2-evidence-text-22", "Father could never say that"],
    ["v22-long2-evidence-text-24", "about as much as the 5 percent rise"],
    ["v22-long2-evidence-text-25", "versus 68 percent"],
    ["v22-long2-words-1", "studied"],
    ["v22-long2-words-2", "arrest"],
    ["v22-long2-words-3", "indulgent"],
    ["v22-long2-words-5", "sanction"],
    ["v22-long2-synthesis-8", "broke off big blocks"],
    ["v22-long2-synthesis-9", "to fill a festival hall"],
    ["v22-long2-central-16", "whether a street lets heat escape"],
    ["v22-long2-cross-text-21", "disputing that this ensures"],
    ["v22-long2-evidence-text-23", "In a cooler valley"],
  ])("%s keys the supported answer", (id, text) => {
    const q = V22_LONG2_ENGLISH.find((item) => item.id === id)!;
    expect(q, id).toBeDefined();
    expect(key(q)).toContain(text);
    expect(
      q.choices.filter((c) => c.includes(text)),
      id,
    ).toHaveLength(1);
  });

  it("each reaches at least four of 60 hard-route sittings", { timeout: 900000 }, () => {
    const seen = new Map<string, number>();
    for (let n = 1; n <= 60; n++)
      for (const q of hardSitting(n)) seen.set(base(q), (seen.get(base(q)) ?? 0) + 1);
    // Rows judged standard in review have no home: they rotate naturally.
    for (const q of V22_LONG2_ENGLISH.filter((item) => item.difficulty === "advanced"))
      expect(seen.get(q.id) ?? 0, q.id).toBeGreaterThanOrEqual(4);
  });
});
