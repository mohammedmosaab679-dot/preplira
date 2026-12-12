import { describe, expect, it } from "vitest";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
import { getLesson } from "@/lib/lessons";
import { isMathSkillName, lessonSlugForSkill } from "@/lib/training";

const MATH_LESSONS = new Set([
  "linear-systems",
  "nonlinear-functions",
  "percent-statistics",
  "circles",
]);

describe("lesson suggested for a skill", () => {
  it("sends Inferences to the inference lesson, not to Math", () => {
    expect(lessonSlugForSkill("Inferences")).toBe("main-idea-inference");
    expect(isMathSkillName("Inferences")).toBe(false);
  });

  it("gives every skill a real lesson from its own subject", () => {
    const names = [
      ...new Set(ALL_EXAM_QUESTIONS.map((q) => `${q.section}|${q.skill}`)),
      "rw|Inferences",
      "rw|Boundaries",
      "rw|Command of Evidence",
      "rw|Text Structure and Purpose",
      "rw|Form, Structure, and Sense",
      "math|Linear equations",
      "math|Nonlinear functions",
    ];
    for (const name of names) {
      const [section, skill] = name.split("|") as [string, string];
      const slug = lessonSlugForSkill(skill);
      expect(slug, skill).toBeDefined();
      expect(getLesson(slug!), skill).toBeDefined();
      expect(MATH_LESSONS.has(slug!), skill).toBe(section === "math");
    }
  });
});
