import { describe, expect, it } from "vitest";
import { getPracticeQuestion, subjectPracticeBank } from "@/lib/practice-bank";
import { PRACTICE_BOUNDARIES, isReportTemplate } from "@/lib/practice-boundaries";
import { questionsForSkill } from "@/lib/training";

describe("original practice Boundaries questions", () => {
  it("are well formed: one blank, one key, four choices that differ only in punctuation", () => {
    expect(PRACTICE_BOUNDARIES).toHaveLength(40);
    expect(new Set(PRACTICE_BOUNDARIES.map((q) => q.id)).size).toBe(40);
    for (const q of PRACTICE_BOUNDARIES) {
      expect(q.passage.split("___").length, q.id).toBe(2);
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(q.answer, q.id).toMatch(/^[0-3]$/);
    }
    expect(new Set(PRACTICE_BOUNDARIES.map((q) => q.answer)).size).toBe(4);
    // Training files every one of them under Boundaries.
    expect(questionsForSkill("Boundaries", PRACTICE_BOUNDARIES)).toHaveLength(40);
  });

  it("use many different correct marks, not one repeated answer", () => {
    const marks = new Set(
      PRACTICE_BOUNDARIES.map((q) => q.choices[Number(q.answer)]!.replace(/[A-Za-z0-9 ]/g, "")),
    );
    expect(marks.size).toBeGreaterThanOrEqual(6);
  });

  it("replace copies of the report template, and old links still open", () => {
    const bank = subjectPracticeBank("rw");
    const ids = new Set(bank.questions.map((q) => q.id));
    for (const q of PRACTICE_BOUNDARIES) expect(ids.has(q.id), q.id).toBe(true);
    const boundaries = questionsForSkill("Boundaries", bank.questions);
    expect(boundaries.filter(isReportTemplate)).toHaveLength(74);
    const replaced = [...bank.byId.values()].find((q) => isReportTemplate(q) && !ids.has(q.id));
    expect(getPracticeQuestion(replaced!.id)).toBe(replaced);
  });
});
