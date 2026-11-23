import { describe, expect, it } from "vitest";
import { ALL_EXAM_QUESTIONS, isCorrect } from "@/lib/exam-bank";
import {
  PRACTICE_DIFFICULTIES,
  getPracticeQuestion,
  practicePromptKey,
  practiceSkill,
  subjectPracticeBank,
} from "@/lib/practice-bank";

describe("subject practice banks", () => {
  it.each(["rw", "math"] as const)(
    "has at least 6,000 distinct, scored %s questions",
    (section) => {
      const bank = subjectPracticeBank(section);
      expect(bank.questions.length).toBeGreaterThan(6000);
      expect(new Set(bank.questions.map((q) => q.id)).size).toBe(bank.questions.length);
      expect(new Set(bank.questions.map(practicePromptKey)).size).toBe(bank.questions.length);
      for (const level of PRACTICE_DIFFICULTIES) {
        expect(bank.levels[level]).toBeGreaterThanOrEqual(section === "rw" ? 2000 : 1400);
      }
      for (const q of bank.questions) {
        expect(q.section).toBe(section);
        expect(q.prompt).toBeTruthy();
        expect(q.explanation).toBeTruthy();
        expect([q.prompt, q.passage, ...q.choices].join(" ")).not.toMatch(
          /\b(?:undefined|NaN|Infinity)\b/,
        );
        expect(q.artwork).toBeUndefined();
        expect(q.id).not.toMatch(/^local-pdf-/);
        expect(isCorrect(q, q.answer)).toBe(true);
        expect(getPracticeQuestion(q.id)).toBe(q);
      }
      expect(subjectPracticeBank(section)).toBe(bank);
    },
  );

  it("preserves old share links and provides a mix of skills and math figures", () => {
    for (const q of ALL_EXAM_QUESTIONS) expect(getPracticeQuestion(q.id)).toBe(q);
    const english = subjectPracticeBank("rw").questions;
    expect(new Set(english.map((q) => q.skill)).size).toBeGreaterThan(8);
    const math = subjectPracticeBank("math").questions;
    expect(new Set(math.map((q) => practiceSkill(q.skill)))).toEqual(
      new Set([
        "Algebra",
        "Advanced Math",
        "Geometry and Trigonometry",
        "Problem-Solving and Data Analysis",
      ]),
    );
    expect(math.filter((q) => q.figure).length).toBeGreaterThan(50);
  });
});
