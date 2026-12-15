import { describe, expect, it } from "vitest";
import { getPracticeQuestion, subjectPracticeBank } from "@/lib/practice-bank";
import { PRACTICE_TRANSITIONS, isWeekStudyTemplate } from "@/lib/practice-transitions";
import { questionsForSkill } from "@/lib/training";

describe("original practice Transitions questions", () => {
  it("are well formed: one blank, one key, four different choices", () => {
    expect(PRACTICE_TRANSITIONS).toHaveLength(120);
    expect(new Set(PRACTICE_TRANSITIONS.map((q) => q.id)).size).toBe(120);
    for (const q of PRACTICE_TRANSITIONS) {
      expect(q.passage?.split("___").length, q.id).toBe(2);
      expect(new Set(q.choices.map((c) => c.toLowerCase())).size, q.id).toBe(4);
      // Mid-sentence blanks take lowercase choices; sentence-start blanks take capitals.
      const midSentence = /[a-z0-9,;] ___/.test(q.passage ?? "");
      for (const c of q.choices)
        expect(c[0] === c[0]!.toLowerCase(), `${q.id} ${c}`).toBe(midSentence);
    }
  });

  it("use many different correct transitions", () => {
    const keys = new Set(
      PRACTICE_TRANSITIONS.map((q) => q.choices[Number(q.answer)]!.toLowerCase()),
    );
    expect(keys.size).toBeGreaterThanOrEqual(65);
  });

  it("replace copies of the week-study template, and old links still open", () => {
    const bank = subjectPracticeBank("rw");
    const ids = new Set(bank.questions.map((q) => q.id));
    for (const q of PRACTICE_TRANSITIONS) expect(ids.has(q.id), q.id).toBe(true);
    const transitions = questionsForSkill("Transitions", bank.questions);
    expect(transitions.filter(isWeekStudyTemplate)).toHaveLength(491);
    const replaced = [...bank.byId.values()].find((q) => isWeekStudyTemplate(q) && !ids.has(q.id));
    expect(getPracticeQuestion(replaced!.id)).toBe(replaced);
  });
});
