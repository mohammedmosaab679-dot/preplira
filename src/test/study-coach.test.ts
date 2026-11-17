import { beforeEach, describe, expect, it, vi } from "vitest";
import { weeklyBrief, trapProfile, pacingBudget, confidenceChange } from "@/lib/study-coach";
import { CONTEXT_WORDS, nextWordReview, wordSession } from "@/lib/vocabulary";
import { makeBackup, mergeBackup, parseBackup } from "@/lib/progress-backup";
import {
  parseCohortCSV,
  practiceOutlook,
  schoolInsights,
  safeCSVCell,
} from "@/lib/school-insights";
import { recordAttempt, readHistory, type StudyAttempt } from "@/lib/study-history";
const now = Date.parse("2026-10-15T12:00:00Z");
const item = {
  skill: "Standard English",
  question: "Choose a verb",
  picked: "were",
  correct: "was",
  ok: false,
  confidence: "sure" as const,
  questionId: "rw-agreement-0",
};
const attempt: StudyAttempt = {
  id: "a",
  at: new Date(now - 1000).toISOString(),
  source: "Practice",
  items: [item],
};
beforeEach(() => localStorage.clear());
describe("Evidence-based study coaching", () => {
  it("separates confident mistakes, correct guesses, and unknown confidence", () => {
    const { confidence: _confidence, ...untracked } = item;
    const brief = weeklyBrief(
      [{ ...attempt, items: [item, { ...item, ok: true, confidence: "unsure" }, untracked] }],
      now,
    );
    expect(brief.confidentMistakes).toHaveLength(1);
    expect(brief.correctGuesses).toHaveLength(1);
    expect(brief.comparable).toBe(false);
    expect(brief.ids).toEqual(["rw-agreement-0"]);
  });
  it("does not make a weekly trend from sparse, future, or invalid dates", () => {
    const brief = weeklyBrief(
      [
        attempt,
        { ...attempt, id: "future", at: new Date(now + 1000).toISOString() },
        { ...attempt, id: "bad", at: "bad" },
      ],
      now,
    );
    expect(brief.items).toHaveLength(1);
    expect(brief.previousAccuracy).toBeNull();
    expect(brief.comparable).toBe(false);
  });
  it("finds recurring tagged mistakes without inventing additional ones", () => {
    expect(
      trapProfile([{ ...attempt, items: [item, item, { ...item, ok: true }] }])[0],
    ).toMatchObject({ id: "agreement", count: 2, confident: 2 });
    expect(
      trapProfile([
        { ...attempt, items: [{ ...item, questionId: "unrecognized", question: "unknown" }] },
      ]),
    ).toEqual([]);
  });
  it("starts pacing near section averages, reduces transparently, and caps pressure", () => {
    expect(pacingBudget("math", 0, 0)).toBe(95);
    expect(pacingBudget("rw", 3, 3)).toBe(69);
    expect(pacingBudget("math", 6, 5)).toBe(91);
    expect(pacingBudget("math", 6, 3)).toBe(95);
    expect(pacingBudget("math", 100, 100)).toBe(83);
    expect(confidenceChange(false, 5)).toBe(-5);
  });
});
describe("Word recall", () => {
  it("has over 1,000 distinct words, each with one correct meaning and explained alternatives", () => {
    expect(CONTEXT_WORDS.length).toBeGreaterThan(1000);
    expect(new Set(CONTEXT_WORDS.map((w) => w.id)).size).toBe(CONTEXT_WORDS.length);
    expect(
      CONTEXT_WORDS.every(
        (w) =>
          w.choices.length === 4 &&
          w.choices[w.answer]!.text === w.meaning &&
          w.choices.every((c) => c.why.trim().length > 0),
      ),
    ).toBe(true);
  });
  it("does not manufacture retention levels through immediate repetition", () => {
    const first = nextWordReview(undefined, true, true, now),
      repeat = nextWordReview(first, true, true, now + 1000),
      tomorrow = nextWordReview(first, true, true, now + 86400000);
    expect(first.level).toBe(1);
    expect(repeat.level).toBe(1);
    expect(tomorrow.level).toBe(2);
    expect(nextWordReview(tomorrow, false, false, now).dueAt).toBe(
      new Date(now + 600000).toISOString(),
    );
  });
  it("keeps new words and due words in distinct queues", () => {
    const record = nextWordReview(undefined, true, true, now);
    expect(
      wordSession({ corroborate: record }, "new", now).some((w) => w.id === "corroborate"),
    ).toBe(false);
    expect(wordSession({ corroborate: record }, "due", now)).toHaveLength(0);
    expect(wordSession({ corroborate: record }, "due", now + 86400000)[0]!.id).toBe("corroborate");
  });
});
describe("Portable progress", () => {
  it("restores the previous records when an import runs out of storage", () => {
    recordAttempt(attempt);
    localStorage.setItem("sel:lessons", '["boundaries"]');
    const exported = makeBackup();
    const original = localStorage.getItem("sel:study-history:v2"),
      set = Storage.prototype.setItem;
    let failOnce = true;
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (
      this: Storage,
      key,
      value,
    ) {
      if (key === "sel:lessons" && failOnce) {
        failOnce = false;
        throw new DOMException("Full", "QuotaExceededError");
      }
      set.call(this, key, value);
    });
    expect(() => mergeBackup(exported)).toThrow(/restored/);
    expect(localStorage.getItem("sel:study-history:v2")).toBe(original);
    expect(localStorage.getItem("sel:lessons")).toBe('["boundaries"]');
    spy.mockRestore();
  });
  it("exports only study keys and excludes credentials and rosters", () => {
    recordAttempt(attempt);
    localStorage.setItem("supabase-token", "private");
    localStorage.setItem("sel:tutor-draft", JSON.stringify({ private: true }));
    const backup = makeBackup();
    expect(backup.data["sel:study-history:v2"]).toHaveLength(1);
    expect(JSON.stringify(backup)).not.toContain("private");
  });
  it("merges sessions and lesson checks without deleting newer local work", () => {
    recordAttempt(attempt);
    localStorage.setItem("sel:lesson-checks:v2", JSON.stringify({ boundaries: [0] }));
    const exported = makeBackup();
    recordAttempt({ ...attempt, id: "b" });
    localStorage.setItem("sel:lesson-checks:v2", JSON.stringify({ boundaries: [1] }));
    mergeBackup(exported);
    mergeBackup(exported);
    expect(readHistory()).toHaveLength(2);
    expect(JSON.parse(localStorage.getItem("sel:lesson-checks:v2")!).boundaries.sort()).toEqual([
      0, 1,
    ]);
  });
  it("rejects unrelated JSON, unknown storage keys, and malformed review data before writing", () => {
    recordAttempt(attempt);
    const original = localStorage.getItem("sel:study-history:v2");
    expect(() => parseBackup('{"app":"another-app"}')).toThrow();
    expect(() =>
      parseBackup(
        JSON.stringify({
          app: "the-sat-english-lab",
          version: 1,
          exportedAt: new Date(now).toISOString(),
          data: { "supabase-token": "not-allowed" },
        }),
      ),
    ).toThrow();
    expect(localStorage.getItem("sel:study-history:v2")).toBe(original);
  });
});
describe("School evidence imports", () => {
  it("withholds an outlook without longitudinal evidence and bounds an eligible projection", () => {
    expect(practiceOutlook([])).toBeNull();
    const rows = Array.from({ length: 6 }, (_, i) => ({
      student: "A",
      cohort: "C",
      skill: "Transitions",
      correct: i + 4,
      total: 10,
      seconds: 100,
      date: new Date(now - (5 - i) * 3 * 86400000).toISOString().slice(0, 10),
    }));
    expect(practiceOutlook(rows)?.projected).toBeLessThanOrEqual(100);
    expect(practiceOutlook(rows)?.days).toBe(6);
  });
  it("handles quoted student labels and computes weighted accuracy", () => {
    const rows = parseCohortCSV(
      'Student,Cohort,Skill,Correct,Total,Seconds\n"Student, A",Class 1,Transitions,1,2,100\nStudent B,Class 1,Transitions,8,8,500\n',
    );
    expect(rows[0]!.student).toBe("Student, A");
    expect(schoolInsights(rows)).toMatchObject({ students: 2, total: 10, accuracy: 90 });
  });
  it("rejects inconsistent totals, missing numbers, and malformed CSV", () => {
    const header = "Student,Skill,Correct,Total,Seconds\n";
    expect(() => parseCohortCSV(header + "A,Math,6,5,20")).toThrow();
    expect(() => parseCohortCSV(header + "A,Math,,5,20")).toThrow();
    expect(() => parseCohortCSV(header + '"A,Math,1,5,20')).toThrow();
  });
  it("escapes formula-like values in exported teaching reports", () => {
    expect(safeCSVCell("=1+1")).toBe('"\'=1+1"');
  });
});
