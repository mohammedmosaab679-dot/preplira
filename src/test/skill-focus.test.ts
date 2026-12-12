import { describe, expect, it } from "vitest";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
import { practiceWording } from "@/lib/practice-wording";
import { subjectPracticeBank } from "@/lib/practice-bank";
import { buildDailyDrill, OFFICIAL_RW_SKILLS } from "@/lib/training";

describe("practice keeps the chosen skill", { timeout: 300000 }, () => {
  const pool = subjectPracticeBank("rw").questions;

  it("Inferences gives inference questions, not general Standard English", () => {
    const drill = buildDailyDrill([], "2026-12-13", "Inferences", 8, pool);
    expect(drill.skill).toBe("Inferences");
    const inference = drill.questions.filter((q) => q.skill === "Inferences");
    expect(inference.length).toBeGreaterThanOrEqual(6);
    expect(drill.questions.every((q) => q.section === "rw")).toBe(true);
  });

  it("every official English skill fills most of its session with that skill", () => {
    for (const skill of OFFICIAL_RW_SKILLS) {
      const drill = buildDailyDrill([], "2026-12-13", skill, 8, pool);
      const grammar = skill === "Boundaries" || skill === "Form, Structure, and Sense";
      const on = drill.questions.filter((q) =>
        grammar ? /^Standard English/.test(q.skill) : q.skill === skill,
      ).length;
      expect(on, skill).toBeGreaterThanOrEqual(5);
    }
  });
});

describe("agreement explanations", () => {
  it("place the wrong comma after the verb, where the choices put it", () => {
    const q = ALL_EXAM_QUESTIONS.find((x) => x.id === "rw-agreement-12")!;
    const fixed = practiceWording(q);
    expect(fixed.passage).toMatch(/___ across the valley at dusk\.$/);
    expect(fixed.explanation).toMatch(/comma comes right after the verb/);
    expect(fixed.explanation).toMatch(/across the valley at dusk/);
    expect(fixed.explanation).not.toMatch(/between a subject and its verb/);
  });
});

describe("literary inference explanations", { timeout: 300000 }, () => {
  it("name the evidence instead of saying the details support the reading", () => {
    const generic = "The details of the text support this reading.";
    const pool = subjectPracticeBank("rw").questions;
    const before = pool.filter((q) => q.explanation === generic);
    const left = pool.map(practiceWording).filter((q) => q.explanation === generic);
    expect(left.map((q) => q.choices[Number(q.answer)])).toEqual([]);
    const lighthouse = pool
      .map(practiceWording)
      .find((q) => /lighthouse stairs/.test(q.passage) && /inferred/.test(q.prompt));
    expect(lighthouse?.explanation).toMatch(/promise to the sea/);
    expect(before).toEqual([]);
  });
});

describe("one reasoning template per session", { timeout: 900000 }, () => {
  it("never repeats a generated template, even with a new topic and numbers", () => {
    const pool = subjectPracticeBank("rw").questions;
    for (const focus of ["Auto", ...OFFICIAL_RW_SKILLS])
      for (let d = 1; d <= 10; d++)
        for (const count of [5, 8, 12]) {
          const day = `2026-12-${String(d).padStart(2, "0")}`;
          const qs = buildDailyDrill([], day, focus, count, focus === "Auto" ? [] : pool).questions;
          expect(qs, `${focus} ${day}`).toHaveLength(count);
          const answers = qs
            .map((q) => (q.choices[Number(q.answer)] ?? "").toLowerCase().replace(/\d+/g, "#"))
            .filter((a) => a.split(" ").length >= 4);
          expect(new Set(answers).size, `${focus} ${day} ${count}`).toBe(answers.length);
          const weekly = qs.filter((q) => /not limited to a single week/.test(q.choices.join(" ")));
          expect(weekly.length, `${focus} ${day}`).toBeLessThanOrEqual(1);
        }
  });
});
