import type { StudyAttempt } from "./study-history";

export type ScoreBoostGoal = { target: number; date: string };
type SectionEstimate = { score: number | null };
type Estimate = { rw: SectionEstimate; math: SectionEstimate; total: number | null };

export type SkillGap = { skill: string; correct: number; total: number };

/** The skills with the lowest accuracy over at least 3 recent answers, worst first. */
export function weakestSkills(history: StudyAttempt[], count = 3, recent = 400): SkillGap[] {
  const tally = new Map<string, SkillGap>();
  let seen = 0;
  for (const attempt of history) {
    for (const item of attempt.items) {
      if (seen++ >= recent) break;
      if (!item.skill || item.picked === "(skipped)") continue;
      const row = tally.get(item.skill) ?? { skill: item.skill, correct: 0, total: 0 };
      row.total++;
      if (item.ok) row.correct++;
      tally.set(item.skill, row);
    }
  }
  return [...tally.values()]
    .filter((row) => row.total >= 3 && row.correct < row.total)
    .sort(
      (a, b) =>
        a.correct / a.total - b.correct / b.total || b.total - b.correct - (a.total - a.correct),
    )
    .slice(0, count);
}

export function scoreBoostPlan(
  goal: ScoreBoostGoal,
  estimate: Estimate,
  history: StudyAttempt[],
  now: number,
) {
  const days = Math.ceil((Date.parse(goal.date + "T23:59:59") - now) / 86_400_000);
  const current = estimate.total;
  const gap = current === null ? null : goal.target - current;
  const weeks = days / 7;
  const perWeek = gap !== null && gap > 0 && weeks >= 1 ? Math.ceil(gap / weeks / 10) * 10 : null;
  // The hard Module 2 decides scores above about 650 per section.
  const hardModule = [estimate.rw.score, estimate.math.score].some((s) => s !== null && s >= 620);
  return {
    target: goal.target,
    current,
    gap,
    days: Math.max(0, days),
    perWeek,
    skills: weakestSkills(history),
    hardModule: hardModule || goal.target >= 1350,
  };
}
