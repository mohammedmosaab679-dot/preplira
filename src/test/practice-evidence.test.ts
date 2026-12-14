import { describe, expect, it } from "vitest";
import { getPracticeQuestion, subjectPracticeBank } from "@/lib/practice-bank";
import { PRACTICE_EVIDENCE, isVisitsTemplate } from "@/lib/practice-evidence";
import { practiceQuestionsAreSimilar } from "@/lib/practice-variety";
import { questionsForSkill } from "@/lib/training";

describe("original practice Command of Evidence questions", () => {
  it("are well formed: a table, one key, four different choices", () => {
    expect(PRACTICE_EVIDENCE).toHaveLength(40);
    expect(new Set(PRACTICE_EVIDENCE.map((q) => q.id)).size).toBe(40);
    for (const q of PRACTICE_EVIDENCE) {
      expect(q.figure?.kind, q.id).toBe("table");
      if (q.figure?.kind === "table")
        for (const row of q.figure.rows)
          expect(row.values.length + 1, q.id).toBe(q.figure.columns.length);
      expect(new Set(q.choices.map((c) => c.trim())).size, q.id).toBe(4);
      expect(q.answer, q.id).toMatch(/^[0-3]$/);
    }
    expect(new Set(PRACTICE_EVIDENCE.map((q) => q.answer)).size).toBe(4);
    // The key is the single longest choice in at most a third of the questions.
    const longest = PRACTICE_EVIDENCE.filter((q) => {
      const lengths = q.choices.map((c) => c.length);
      const key = lengths[Number(q.answer)]!;
      return lengths.every((l, i) => i === Number(q.answer) || l < key);
    });
    expect(longest.map((q) => q.id).length).toBeLessThanOrEqual(13);
  });

  it("do not repeat each other", () => {
    for (const [i, a] of PRACTICE_EVIDENCE.entries())
      for (const b of PRACTICE_EVIDENCE.slice(i + 1))
        expect(practiceQuestionsAreSimilar(a, b), `${a.id} ${b.id}`).toBe(false);
  });

  it("replace copies of the visits template, and old links still open", () => {
    const bank = subjectPracticeBank("rw");
    const ids = new Set(bank.questions.map((q) => q.id));
    for (const q of PRACTICE_EVIDENCE) expect(ids.has(q.id), q.id).toBe(true);
    const evidence = questionsForSkill("Command of Evidence", bank.questions);
    expect(evidence.filter(isVisitsTemplate)).toHaveLength(220);
    const replaced = [...bank.byId.values()].find((q) => isVisitsTemplate(q) && !ids.has(q.id));
    expect(getPracticeQuestion(replaced!.id)).toBe(replaced);
  });
});
