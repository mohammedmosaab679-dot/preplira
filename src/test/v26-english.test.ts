import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { reviewedReadingType } from "@/lib/exam-selection";
import { V26_ENGLISH } from "@/lib/v26-english";
import { V22_ENGLISH } from "@/lib/v22-english";
import { V25_ENGLISH } from "@/lib/v25-english";
import { V26_ENGLISH_HOMES } from "@/lib/v26-english-homes";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const key = (q: ExamQuestion) => q.choices[Number(q.answer)]!;
const typeOf = (q: ExamQuestion) => q.id.replace(/^v26-[a-z0-9]+-/, "").replace(/-\d+$/, "");

/** v26 rows sit at the top of each type's house range. */
const RANGE: Record<string, [number, number]> = {
  words: [74, 92],
  synthesis: [90, 125],
  "cross-text": [138, 160],
  structure: [138, 160],
  central: [138, 160],
  inference: [138, 160],
  "evidence-text": [100, 160],
};
/** v22+ shuffles key positions, so explanations must never point at a position. */
const POSITION =
  /\b(choice|option|answer) [A-D]\b|\b[A-D]\)|\b(first|second|third|fourth|last|final) (choice|option|answer)\b/i;

describe("v26 English rows", () => {
  it("are well formed and never point at a position", () => {
    expect(V26_ENGLISH.length).toBeGreaterThan(0);
    for (const q of V26_ENGLISH) {
      if (q.difficulty !== "advanced") expect(V26_ENGLISH_HOMES.has(q.id), q.id).toBe(false);
      const type = typeOf(q);
      expect(reviewedReadingType(q), q.id).toBe(type);
      const range = RANGE[type];
      expect(range, `${q.id} has a range`).toBeDefined();
      expect(words(q.passage), `${q.id} passage words`).toBeGreaterThanOrEqual(range![0]);
      expect(words(q.passage), `${q.id} passage words`).toBeLessThanOrEqual(range![1]);
      expect(q.choices, q.id).toHaveLength(4);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      expect(["0", "1", "2", "3"], q.id).toContain(q.answer);
      expect(q.explanation, q.id).not.toMatch(POSITION);
      expect(words(q.explanation), q.id).toBeGreaterThanOrEqual(40);
      const lengths = q.choices.map((c) => c.length);
      expect(
        lengths.filter((l) => l >= key(q).length).length,
        `${q.id} key is the longest`,
      ).toBeGreaterThan(1);
      if (type === "inference") expect(q.passage.trimEnd().endsWith("___"), q.id).toBe(true);
      if (type === "cross-text") expect(q.prompt, q.id).toMatch(/\(Text 2\)/);
      if (type === "synthesis") {
        const bullets = q.passage.match(/^• /gm)?.length ?? 0;
        expect(bullets, q.id).toBeGreaterThanOrEqual(4);
        expect(bullets, q.id).toBeLessThanOrEqual(5);
      }
    }
  });

  it("have unique ids, never collide with the v22 pool and open differently", () => {
    const v22 = new Set([...V22_ENGLISH, ...V25_ENGLISH].map((q) => q.id));
    expect(new Set(V26_ENGLISH.map((q) => q.id)).size).toBe(V26_ENGLISH.length);
    for (const q of V26_ENGLISH) expect(v22.has(q.id), q.id).toBe(false);
    const openings = new Set(
      V26_ENGLISH.map((q) => q.passage.replace(/^While researching[^\n]*\n/, "").slice(0, 50)),
    );
    expect(openings.size).toBe(V26_ENGLISH.length);
  });

  it("repeat none of the existing passages' wording", () => {
    const known = new Set([...V22_ENGLISH, ...V25_ENGLISH].map((q) => q.passage.slice(0, 80)));
    for (const q of V26_ENGLISH) expect(known.has(q.passage.slice(0, 80)), q.id).toBe(false);
  });
});
