import { describe, expect, it } from "vitest";
import { scoreBoostPlan, weakestSkills } from "@/lib/score-boost";
import type { StudyAttempt } from "@/lib/study-history";

const item = (skill: string, ok: boolean) => ({
  skill,
  question: "q",
  picked: ok ? "a" : "b",
  correct: "a",
  ok,
});
const history: StudyAttempt[] = [
  {
    id: "1",
    source: "Math mock",
    at: "2026-12-01",
    items: [
      ...Array.from({ length: 4 }, (_, i) => item("Circles", i === 0)),
      ...Array.from({ length: 5 }, (_, i) => item("Inferences", i < 3)),
      ...Array.from({ length: 3 }, () => item("Boundaries", true)),
      item("Rare skill", false),
    ],
  },
];

describe("Score Boost", () => {
  it("ranks the weakest skills with enough answers and skips perfect ones", () => {
    expect(weakestSkills(history).map((s) => s.skill)).toEqual(["Circles", "Inferences"]);
  });

  it("works out the gap, days and weekly goal", () => {
    const now = Date.parse("2026-12-06T12:00:00");
    const plan = scoreBoostPlan(
      { target: 1450, date: "2027-01-31" },
      { rw: { score: 660 }, math: { score: 660 }, total: 1320 },
      history,
      now,
    );
    expect(plan.gap).toBe(130);
    expect(plan.days).toBe(57);
    expect(plan.perWeek).toBe(20);
    expect(plan.hardModule).toBe(true);
  });

  it("has no gap without an estimate", () => {
    const plan = scoreBoostPlan(
      { target: 1200, date: "2027-03-01" },
      { rw: { score: null }, math: { score: null }, total: null },
      [],
      0,
    );
    expect(plan.gap).toBeNull();
    expect(plan.skills).toEqual([]);
  });
});
