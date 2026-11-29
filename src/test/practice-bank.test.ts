import { describe, expect, it } from "vitest";
import { ALL_EXAM_QUESTIONS, isCorrect } from "@/lib/exam-bank";
import {
  PRACTICE_DIFFICULTIES,
  getPracticeQuestion,
  practicePromptKey,
  practiceSkill,
  sameSkillQuestion,
  subjectPracticeBank,
} from "@/lib/practice-bank";

import {
  isPracticeVariant,
  practiceFamily,
  practiceQuestionsAreSimilar,
  repeatedVocabularyKey,
  rotatePracticeQuestions,
} from "@/lib/practice-variety";

describe("subject practice banks", () => {
  it("offers a fresh question of the same normalized skill and difficulty", () => {
    const first = subjectPracticeBank("math").questions[0]!;
    const second = sameSkillQuestion(first, [], [])!;
    const third = sameSkillQuestion(first, [second], [second])!;
    expect(second.section).toBe(first.section);
    expect(practiceSkill(second.skill)).toBe(practiceSkill(first.skill));
    expect(second.difficulty).toBe(first.difficulty);
    expect(new Set([first, second, third].map(practicePromptKey)).size).toBe(3);
  });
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

  it.each(["rw", "math"] as const)(
    "separates similar templates in the %s bank and filtered practice",
    (section) => {
      const questions = subjectPracticeBank(section).questions;
      const filters = [
        questions,
        ...PRACTICE_DIFFICULTIES.map((level) => questions.filter((q) => q.difficulty === level)),
        questions.filter(
          (q) =>
            q.difficulty === "advanced" &&
            practiceSkill(q.skill) ===
              (section === "math" ? "Geometry and Trigonometry" : "Words in Context"),
        ),
      ];
      for (const filtered of filters) {
        const rotated = rotatePracticeQuestions(filtered);
        expect(rotated).toHaveLength(filtered.length);
        expect(new Set(rotated.slice(0, 18).map(practiceFamily)).size).toBeGreaterThanOrEqual(9);
        const adjacent = (items: typeof questions) =>
          items
            .slice(0, Math.min(359, items.length - 1))
            .filter((q, index) => practiceQuestionsAreSimilar(q, items[index + 1]!)).length;
        expect(adjacent(rotated)).toBeLessThanOrEqual(adjacent(filtered));
        expect(adjacent(rotated.slice(0, 18))).toBe(0);
        if (filtered === questions) expect(adjacent(rotated)).toBe(0);
      }
      expect(questions.some(isPracticeVariant)).toBe(true);
      expect(questions.some((q) => !isPracticeVariant(q))).toBe(true);
    },
  );

  it("keeps one copy of recycled vocabulary clues and still resolves prior question IDs", () => {
    const { questions, byId } = subjectPracticeBank("rw");
    const keys = questions.map(repeatedVocabularyKey).filter(Boolean);
    expect(keys.length).toBeGreaterThan(0);
    expect(new Set(keys).size).toBe(keys.length);
    const shown = new Set(questions.map((q) => q.id));
    const archived = [...byId.values()].filter((q) => !shown.has(q.id));
    expect(archived.length).toBeGreaterThan(500);
    expect(getPracticeQuestion(archived[0]!.id)).toBe(archived[0]);
  });
  it("deduplicates the text and separates variants of the same Math family", () => {
    const qs = subjectPracticeBank("math").questions;
    const machine = qs.filter((q) => q.id.startsWith("variant-math-solve-"));
    const others = qs.filter(
      (q) => q.id.startsWith("variant-math-") && practiceFamily(q) !== practiceFamily(machine[0]!),
    );
    const clone = { ...machine[0]!, id: "clone", prompt: machine[0]!.prompt.toUpperCase() };
    const rotated = rotatePracticeQuestions([
      machine[0]!,
      clone,
      machine[1]!,
      others[0]!,
      machine[2]!,
    ]);
    expect(rotated.map((q) => q.id)).toEqual([
      machine[0]!.id,
      others[0]!.id,
      machine[1]!.id,
      machine[2]!.id,
    ]);
  });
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
