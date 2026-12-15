import { describe, expect, it } from "vitest";
import { cleanNumericAnswer, isCorrect } from "@/lib/exam-bank";
import { getPracticeQuestion, subjectPracticeBank } from "@/lib/practice-bank";
import { PRACTICE_MATH, isMathVariant, mathVariantFamily } from "@/lib/practice-math";
import { practiceQuestionsAreSimilar } from "@/lib/practice-variety";

describe("original practice Math questions", () => {
  it("are well formed, and each key is graded correct", () => {
    expect(PRACTICE_MATH).toHaveLength(60);
    expect(new Set(PRACTICE_MATH.map((q) => q.id)).size).toBe(60);
    for (const q of PRACTICE_MATH) {
      if (q.input === "number") {
        expect(q.choices, q.id).toHaveLength(0);
        // A clean key: an integer or a short terminating decimal, as a student would type it.
        expect(cleanNumericAnswer(q.answer), q.id).toBe(q.answer);
        expect(q.answer, q.id).toMatch(/^-?\d+(\.\d{1,2})?$/);
        expect(isCorrect(q, q.answer), q.id).toBe(true);
      } else {
        expect(new Set(q.choices).size, q.id).toBe(4);
        expect(isCorrect(q, q.answer), q.id).toBe(true);
      }
    }
  });

  it("cover each Math area at every difficulty", () => {
    const cells = new Map<string, number>();
    for (const q of PRACTICE_MATH) {
      const cell = `${q.skill}/${q.difficulty}`;
      cells.set(cell, (cells.get(cell) ?? 0) + 1);
    }
    expect(cells.size).toBe(12);
    for (const [cell, count] of cells) expect(count, cell).toBeGreaterThanOrEqual(1);
  });

  it("do not repeat each other or an existing practice template", () => {
    const bank = subjectPracticeBank("math").questions;
    const mine = new Set(PRACTICE_MATH.map((q) => q.id));
    for (const [i, a] of PRACTICE_MATH.entries())
      for (const b of PRACTICE_MATH.slice(i + 1))
        expect(practiceQuestionsAreSimilar(a, b), `${a.id} ${b.id}`).toBe(false);
    for (const a of PRACTICE_MATH)
      for (const b of bank)
        if (!mine.has(b.id))
          expect(practiceQuestionsAreSimilar(a, b), `${a.id} ${b.id}`).toBe(false);
  });

  it("replace variant copies evenly, and old links still open", () => {
    const bank = subjectPracticeBank("math");
    const ids = new Set(bank.questions.map((q) => q.id));
    for (const q of PRACTICE_MATH) expect(ids.has(q.id), q.id).toBe(true);
    const variants = bank.questions.filter(isMathVariant);
    expect(variants).toHaveLength(4999 - 60);
    // Spread evenly: every template keeps most of its copies (most had 160; the smallest, 89).
    const perFamily = new Map<string, number>();
    for (const q of variants)
      perFamily.set(mathVariantFamily(q), (perFamily.get(mathVariantFamily(q)) ?? 0) + 1);
    for (const [family, n] of perFamily) expect(n, family).toBeGreaterThanOrEqual(85);
    const replaced = [...bank.byId.values()].find((q) => isMathVariant(q) && !ids.has(q.id));
    expect(getPracticeQuestion(replaced!.id)).toBe(replaced);
  });
});
