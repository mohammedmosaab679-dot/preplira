import { beforeEach, describe, expect, it, vi, afterEach } from "vitest";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
import { readHistory, type StudyAttempt } from "@/lib/study-history";
import {
  buildDailyDrill,
  getSkillPriorities,
  nextReview,
  questionFromItem,
  readBookmarks,
  readReviewProgress,
  revisionQueue,
  saveDrill,
  studyStreak,
} from "@/lib/training";
import { ALL_QUESTIONS } from "@/lib/question-bank";

beforeEach(() => localStorage.clear());
afterEach(() => vi.useRealTimers());
const q = ALL_EXAM_QUESTIONS[0]!;
function history(correct = false, confidence: "sure" | "unsure" = "sure"): StudyAttempt[] {
  return [
    {
      id: "run-1",
      at: "2026-10-10T12:00:00Z",
      source: "Daily training",
      items: [
        {
          skill: q.skill,
          question: q.prompt,
          picked: "x",
          correct: q.answer,
          ok: correct,
          questionId: q.id,
          examDetail: q,
          confidence,
        },
      ],
    },
  ];
}

describe("Connected training and recall", () => {
  it("builds a deterministic daily drill without repeats and gives the weak skill priority", () => {
    const a = buildDailyDrill(history(), "2026-10-10"),
      b = buildDailyDrill(history(), "2026-10-10");
    expect(a.questions.map((q) => q.id)).toEqual(b.questions.map((q) => q.id));
    expect(a.questions).toHaveLength(8);
    expect(new Set(a.questions.map((q) => q.id)).size).toBe(8);
    expect(a.questions.filter((item) => item.skill === q.skill).length).toBeGreaterThanOrEqual(6);
  });
  it("chooses fresh questions ahead of a previously attempted question at the same level", () => {
    const original = buildDailyDrill([], "2026-10-10", q.skill).questions.find(
      (item) => item.difficulty === "standard",
    )!;
    const h: StudyAttempt[] = [
      {
        id: "old",
        at: "2026-10-09T12:00:00Z",
        source: "Practice",
        items: [
          {
            skill: original.skill,
            question: original.prompt,
            picked: "x",
            correct: "y",
            ok: true,
            examDetail: original,
          },
        ],
      },
    ];
    const next = buildDailyDrill(h, "2026-10-10", q.skill);
    expect(next.questions.map((q) => q.id)).not.toContain(original.id);
  });
  it("uses sufficient observations before increasing difficulty", () => {
    const h = history(true);
    h[0]!.items = Array.from({ length: 10 }, () => h[0]!.items[0]!);
    expect(buildDailyDrill(h, "2026-10-10").preferred).toBe("advanced");
    expect(buildDailyDrill(history(true), "2026-10-10").preferred).toBe("standard");
  });
  it("weights actual misses more heavily than correct confident answers", () => {
    const h = history(false);
    h[0]!.items.push({ ...h[0]!.items[0]!, skill: "Other", ok: true });
    expect(getSkillPriorities(h)[0]!.skill).toBe(q.skill);
  });
  it("includes correct guesses in recall without calling them incorrect", () => {
    const queue = revisionQueue(history(true, "unsure"), {});
    expect(queue).toHaveLength(1);
    expect(queue[0]!.reason).toBe("uncertain");
    expect(revisionQueue(history(true, "sure"), {})).toHaveLength(0);
  });
  it("deduplicates repeated mistakes into a single recall question", () => {
    const h = history();
    h.push({ ...h[0]!, id: "second", at: "2026-10-11T12:00:00Z" });
    const queue = revisionQueue(h, {});
    expect(queue).toHaveLength(1);
    expect(queue[0]!.misses).toBe(2);
  });
  it("schedules confident retrieval at growing intervals and resets a miss to ten minutes", () => {
    const now = Date.parse("2026-10-10T12:00:00Z");
    let record = nextReview(undefined, true, "sure", now);
    expect((Date.parse(record.dueAt) - now) / 86400000).toBe(1);
    record = nextReview(record, true, "sure", now);
    expect((Date.parse(record.dueAt) - now) / 86400000).toBe(3);
    record = nextReview(record, true, "sure", now);
    expect((Date.parse(record.dueAt) - now) / 86400000).toBe(7);
    const missed = nextReview(record, false, "sure", now);
    expect(missed.level).toBe(0);
    expect(Date.parse(missed.dueAt) - now).toBe(600000);
  });
  it("keeps a correct but uncertain recall on a one-day interval", () => {
    const now = 100000000;
    const record = nextReview(
      {
        level: 4,
        reviewedAt: new Date(now).toISOString(),
        dueAt: new Date(now).toISOString(),
        correct: true,
      },
      true,
      "unsure",
      now,
    );
    expect(record.level).toBe(0);
    expect(Date.parse(record.dueAt) - now).toBe(86400000);
  });
  it("makes a new miss due again even if an older review was scheduled later", () => {
    const now = Date.parse("2026-10-10T13:00:00Z"),
      record = nextReview(undefined, true, "sure", now);
    expect(revisionQueue(history(), { [q.id]: record }, now)[0]!.due).toBe(false);
    const newer = history();
    newer[0]!.at = "2026-10-10T14:00:00Z";
    expect(revisionQueue(newer, { [q.id]: record }, now)[0]!.due).toBe(true);
  });
  it("maps legacy detailed questions into the current recall bank", () => {
    const detail = ALL_QUESTIONS[0]!;
    expect(
      questionFromItem({
        skill: detail.skill,
        question: detail.question,
        picked: "x",
        correct: "y",
        ok: false,
        detail,
      }),
    ).toBeDefined();
  });
  it("saves numeric fractions and confidence with the actual question and time", () => {
    const numeric = ALL_EXAM_QUESTIONS.find((q) => q.input === "number")!;
    saveDrill(
      "Math custom",
      [numeric],
      [{ value: `${numeric.answer}/1`, confidence: "unsure", seconds: 23 }],
    );
    const item = readHistory()[0]!.items[0]!;
    expect(item.ok).toBe(true);
    expect(item.examDetail?.id).toBe(numeric.id);
    expect(item.seconds).toBe(23);
    expect(item.confidence).toBe("unsure");
  });
  it("ignores malformed stored bookmark and review records", () => {
    localStorage.setItem("sel:bookmarks:v1", '{"wrong":true}');
    expect(readBookmarks()).toEqual([]);
    localStorage.setItem(
      "sel:revision:v1",
      JSON.stringify({
        bad: { level: 99, reviewedAt: "no", dueAt: "no" },
        also: { level: 1, correct: true, reviewedAt: "2026-10-10", dueAt: "2026-10-11", note: 3 },
      }),
    );
    expect(readReviewProgress()).toEqual({});
  });
  it("counts contiguous local study days and permits yesterday as the streak end", () => {
    const h = history();
    h.push({ ...h[0]!, id: "old", at: "2026-10-09T12:00:00Z" });
    expect(studyStreak(h, new Date("2026-10-11T12:00:00Z"))).toBe(2);
    expect(studyStreak(h, new Date("2026-10-12T12:00:00Z"))).toBe(0);
  });
});
