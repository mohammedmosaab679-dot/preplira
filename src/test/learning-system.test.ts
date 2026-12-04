import { describe, expect, it } from "vitest";
import {
  ALL_QUESTIONS,
  ALL_TESTS,
  HARD_BANK,
  PRACTICE_GROUPS,
  getPracticeGroup,
  getTest,
  questionKey,
  questionsForGroup,
} from "@/lib/question-bank";
import { LESSONS, getLesson } from "@/lib/lessons";
import { LESSON_CONTENT } from "@/lib/lesson-content";

describe("question bank quality", () => {
  it("keeps every question structurally valid with one keyed correct option", () => {
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(36);
    for (const question of ALL_QUESTIONS) {
      expect(question.options).toHaveLength(4);
      expect(question.answer).toBeGreaterThanOrEqual(0);
      expect(question.answer).toBeLessThan(4);
      question.options.forEach((option, index) => {
        expect(option.text.trim().length).toBeGreaterThan(0);
        expect(option.why.startsWith(index === question.answer ? "Correct —" : "Wrong —")).toBe(
          true,
        );
      });
    }
  });

  it("uses unique stable keys for server-verified practice awards", () => {
    const keys = ALL_QUESTIONS.map(questionKey);
    expect(new Set(keys).size).toBe(keys.length);
    expect(ALL_QUESTIONS.map(questionKey)).toEqual(keys);
  });
});

describe("learning content wiring", () => {
  it("covers eighteen topics with full teaching and valid practice destinations", () => {
    expect(LESSONS).toHaveLength(18);
    for (const lesson of LESSONS) {
      expect(getLesson(lesson.slug)).toBe(lesson);
      if (lesson.category === "Math") expect(lesson.skillSlug).toBe("math");
      else expect(getPracticeGroup(lesson.skillSlug)).not.toBeNull();
      const content = LESSON_CONTENT[lesson.slug]!;
      expect(content.sections).toHaveLength(3);
      expect(content.method).toHaveLength(4);
      expect(content.worked).toHaveLength(2);
      expect(content.checks).toHaveLength(2);
      for (const question of [
        ...content.worked.map((example) => example.problem),
        ...content.checks,
      ]) {
        expect(question.options).toHaveLength(4);
        expect(question.answer).toBeGreaterThanOrEqual(0);
        expect(question.answer).toBeLessThan(4);
        expect(new Set(question.options.map((option) => option.text)).size).toBe(4);
        question.options.forEach((option) => expect(option.why.length).toBeGreaterThan(30));
      }
    }
  });

  it("every practice group resolves to questions", () => {
    for (const group of PRACTICE_GROUPS) {
      expect(questionsForGroup(group.slug).length).toBeGreaterThan(0);
    }
  });
});

describe("competition difficulty", () => {
  it("cycles through real source mixes rather than cosmetic labels", () => {
    expect([1, 2, 3, 4].map((id) => getTest(id)?.level)).toEqual([
      "Core",
      "Mixed",
      "Hard",
      "Expert",
    ]);
  });

  it("expert tests are drawn only from the expert bank", () => {
    for (const expert of ALL_TESTS.filter((test) => test.level === "Expert")) {
      expect(expert.questions).toHaveLength(6);
      for (const question of expert.questions) expect(HARD_BANK).toContain(question);
    }
  });

  it("builds all forty deterministic tests", () => {
    expect(ALL_TESTS).toHaveLength(40);
    for (let id = 1; id <= 40; id += 1) {
      expect(getTest(id)).toEqual(getTest(id));
      expect(getTest(id)?.questions).toHaveLength(6);
    }
  });
});
