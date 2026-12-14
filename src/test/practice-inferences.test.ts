import { describe, expect, it } from "vitest";
import { getPracticeQuestion, subjectPracticeBank } from "@/lib/practice-bank";
import { PRACTICE_INFERENCES, isWeeklyChecksTemplate } from "@/lib/practice-inferences";
import { practiceQuestionsAreSimilar } from "@/lib/practice-variety";
import { questionsForSkill } from "@/lib/training";

describe("original practice Inferences questions", () => {
  it("are well formed: one key, four different choices, a blank to complete", () => {
    expect(PRACTICE_INFERENCES).toHaveLength(30);
    expect(new Set(PRACTICE_INFERENCES.map((q) => q.id)).size).toBe(30);
    for (const q of PRACTICE_INFERENCES) {
      expect(q.passage?.trim().endsWith("___"), q.id).toBe(true);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      expect(q.answer, q.id).toMatch(/^[0-3]$/);
      expect(q.explanation.length, q.id).toBeGreaterThan(40);
    }
    // The key sits in every position, so its place gives nothing away.
    const places = new Set(PRACTICE_INFERENCES.map((q) => q.answer));
    expect(places.size).toBe(4);
  });

  it("do not repeat each other", () => {
    for (const [i, a] of PRACTICE_INFERENCES.entries())
      for (const b of PRACTICE_INFERENCES.slice(i + 1))
        expect(practiceQuestionsAreSimilar(a, b), `${a.id} ${b.id}`).toBe(false);
  });

  it("replace copies of the weekly-checks template in practice, and old links still open", () => {
    const bank = subjectPracticeBank("rw");
    const ids = new Set(bank.questions.map((q) => q.id));
    for (const q of PRACTICE_INFERENCES) expect(ids.has(q.id), q.id).toBe(true);
    const inferences = questionsForSkill("Inferences", bank.questions);
    expect(inferences.filter(isWeeklyChecksTemplate)).toHaveLength(101);
    const replaced = [...bank.byId.values()].find(
      (q) => isWeeklyChecksTemplate(q) && !ids.has(q.id),
    );
    expect(replaced).toBeDefined();
    expect(getPracticeQuestion(replaced!.id)).toBe(replaced);
    expect(getPracticeQuestion(PRACTICE_INFERENCES[0]!.id)).toBe(PRACTICE_INFERENCES[0]);
  });
});
