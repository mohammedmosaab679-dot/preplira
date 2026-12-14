import { describe, expect, it } from "vitest";
import { getPracticeQuestion, subjectPracticeBank } from "@/lib/practice-bank";
import { PRACTICE_CROSS_TEXT, isRepeatStudyTemplate } from "@/lib/practice-cross-text";
import { practiceQuestionsAreSimilar } from "@/lib/practice-variety";
import { questionsForSkill } from "@/lib/training";

describe("original practice Cross-Text questions", () => {
  it("are well formed: two texts, one key, four different choices", () => {
    expect(PRACTICE_CROSS_TEXT).toHaveLength(104);
    expect(new Set(PRACTICE_CROSS_TEXT.map((q) => q.id)).size).toBe(104);
    for (const q of PRACTICE_CROSS_TEXT) {
      expect(q.passage?.startsWith("Text 1\n"), q.id).toBe(true);
      expect(q.passage?.includes("\n\nText 2\n"), q.id).toBe(true);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      expect(q.answer, q.id).toMatch(/^[0-3]$/);
    }
    expect(new Set(PRACTICE_CROSS_TEXT.map((q) => q.answer)).size).toBe(4);
    // The key is the single longest choice in at most a third of the questions.
    const longest = PRACTICE_CROSS_TEXT.filter((q) => {
      const lengths = q.choices.map((c) => c.length);
      const key = lengths[Number(q.answer)]!;
      return lengths.every((l, i) => i === Number(q.answer) || l < key);
    });
    expect(longest.length).toBeLessThanOrEqual(34);
  });

  it("do not repeat each other", () => {
    for (const [i, a] of PRACTICE_CROSS_TEXT.entries())
      for (const b of PRACTICE_CROSS_TEXT.slice(i + 1))
        expect(practiceQuestionsAreSimilar(a, b), `${a.id} ${b.id}`).toBe(false);
  });

  it("replace copies of the repeat-study template, and old links still open", () => {
    const bank = subjectPracticeBank("rw");
    const ids = new Set(bank.questions.map((q) => q.id));
    for (const q of PRACTICE_CROSS_TEXT) expect(ids.has(q.id), q.id).toBe(true);
    const crossText = questionsForSkill("Cross-Text Connections", bank.questions);
    expect(crossText.filter(isRepeatStudyTemplate)).toHaveLength(69);
    const replaced = [...bank.byId.values()].find(
      (q) => isRepeatStudyTemplate(q) && !ids.has(q.id),
    );
    expect(getPracticeQuestion(replaced!.id)).toBe(replaced);
  });
});
