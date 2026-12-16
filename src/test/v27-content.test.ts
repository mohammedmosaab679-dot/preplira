import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { reviewedReadingType } from "@/lib/exam-selection";
import type { FamilyRandom } from "@/lib/sat-style-math-families";
import { V22_ENGLISH } from "@/lib/v22-english";
import { V25_ENGLISH } from "@/lib/v25-english";
import { V26_ENGLISH } from "@/lib/v26-english";
import { V27_ENGLISH } from "@/lib/v27-english";
import { V27_MATH } from "@/lib/v27-math";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const key = (q: ExamQuestion) => q.choices[Number(q.answer)]!;
const typeOf = (q: ExamQuestion) => q.id.replace(/^v27-[a-z0-9]+-/, "").replace(/-\d+$/, "");
const RANGE: Record<string, [number, number]> = {
  "cross-text": [120, 160],
  inference: [120, 160],
  "evidence-text": [100, 160],
  "evidence-data": [50, 120],
};
const POSITION =
  /\b(choice|option|answer) [A-D]\b|\b[A-D]\)|\b(first|second|third|fourth|last|final) (choice|option|answer)\b/i;

/** A small seeded random source, the same shape the exam engine hands to a family. */
function seeded(seed: number): FamilyRandom {
  // mulberry32: well spread even for neighbouring seeds.
  let t = (seed * 2654435761) >>> 0;
  const next = () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 2 ** 32;
  };
  return {
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
    pick: (items) => items[Math.floor(next() * items.length)]!,
  };
}

describe("v27 English rows", () => {
  it("are well formed and never point at a position", () => {
    expect(V27_ENGLISH).toHaveLength(24);
    expect(new Set(V27_ENGLISH.map((q) => q.id)).size).toBe(24);
    for (const q of V27_ENGLISH) {
      const type = typeOf(q);
      expect(reviewedReadingType(q), q.id).toBe(type);
      const range = RANGE[type]!;
      expect(words(q.passage), `${q.id} passage words`).toBeGreaterThanOrEqual(range[0]);
      expect(words(q.passage), `${q.id} passage words`).toBeLessThanOrEqual(range[1]);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      expect(q.explanation, q.id).not.toMatch(POSITION);
      expect(words(q.explanation), q.id).toBeGreaterThanOrEqual(40);
      const lengths = q.choices.map((c) => c.length);
      expect(
        lengths.filter((l) => l >= key(q).length).length,
        `${q.id} key is the longest`,
      ).toBeGreaterThan(1);
      if (type === "inference") expect(q.passage.trimEnd().endsWith("___"), q.id).toBe(true);
      if (type === "evidence-data") expect(q.figure, q.id).toBeTruthy();
      if (type === "cross-text") expect(q.prompt, q.id).toMatch(/\(Text 2\)/);
    }
  });
  it("never collide with earlier pools", () => {
    const known = new Set(
      [...V22_ENGLISH, ...V25_ENGLISH, ...V26_ENGLISH].map((q) => q.passage.slice(0, 80)),
    );
    const ids = new Set([...V22_ENGLISH, ...V25_ENGLISH, ...V26_ENGLISH].map((q) => q.id));
    for (const q of V27_ENGLISH) {
      expect(known.has(q.passage.slice(0, 80)), q.id).toBe(false);
      expect(ids.has(q.id), q.id).toBe(false);
    }
  });
});

describe("v27 Math families", () => {
  it("solve for every seed with four distinct choices and real variety", () => {
    expect(V27_MATH).toHaveLength(10);
    expect(new Set(V27_MATH.map((f) => f.id)).size).toBe(10);
    for (const f of V27_MATH) {
      const prompts = new Set<string>();
      const answers = new Set<string>();
      for (let seed = 1; seed <= 400; seed++) {
        const q = f.make(seeded(seed));
        expect(new Set([q.answer, ...q.wrong].map(String)).size, `${f.id} seed ${seed}`).toBe(4);
        expect(q.explanation.length).toBeGreaterThan(80);
        prompts.add(q.prompt + JSON.stringify(q.figure ?? ""));
        answers.add(String(q.answer));
      }
      expect(prompts.size, `${f.id} variety`).toBeGreaterThan(10);
      expect(answers.size, `${f.id} answer variety`).toBeGreaterThanOrEqual(4);
    }
  });
});
