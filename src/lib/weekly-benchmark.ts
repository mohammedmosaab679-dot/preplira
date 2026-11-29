import papers from "./weekly-benchmark-forms.json";
import { createFreeExam } from "./exam-engine";
import { practiceSectionScore } from "./practice-score";
import type { StudyAttempt } from "./study-history";

const WEEK = 7 * 24 * 60 * 60 * 1000;
const FIRST = Date.UTC(2026, 10, 23);
export const BENCHMARK_PREFIX = "Weekly benchmark ";

export function currentBenchmarkWeek(now = Date.now()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => Number(parts.find((item) => item.type === type)?.value);
  const day = Date.UTC(part("year"), part("month") - 1, part("day"));
  return new Date(day - ((new Date(day).getUTCDay() + 6) % 7) * 86_400_000)
    .toISOString()
    .slice(0, 10);
}

export function weeklyBenchmark(requested: string | undefined, now = Date.now()) {
  const current = currentBenchmarkWeek(now);
  const offset = requested ? (Date.parse(requested) - FIRST) / WEEK : NaN;
  const week =
    requested && Number.isInteger(offset) && offset >= 0 && requested <= current
      ? requested
      : current;
  const index = Math.max(0, (Date.parse(week) - FIRST) / WEEK);
  return { week, paper: papers[index % papers.length]! };
}

export function startWeeklyBenchmark(requested: string | undefined, now = Date.now()) {
  const { week, paper } = weeklyBenchmark(requested, now);
  return { ...createFreeExam("full", paper, now), benchmarkWeek: week };
}

export function benchmarkResults(history: StudyAttempt[]) {
  const weeks = new Map<string, StudyAttempt>();
  for (const attempt of [...history].sort((a, b) => a.at.localeCompare(b.at))) {
    if (!attempt.source.startsWith(BENCHMARK_PREFIX)) continue;
    const week = attempt.source.slice(BENCHMARK_PREFIX.length);
    if (!weeks.has(week)) weeks.set(week, attempt);
  }
  return [...weeks]
    .sort(([a], [b]) => b.localeCompare(a))
    .flatMap(([week, attempt]) => {
      const reading = attempt.items.filter((item) => item.examDetail?.section === "rw");
      const math = attempt.items.filter((item) => item.examDetail?.section === "math");
      if (reading.length !== 54 || math.length !== 44) return [];
      const skill = new Map<string, { correct: number; total: number }>();
      for (const item of attempt.items) {
        const metric = skill.get(item.skill) ?? { correct: 0, total: 0 };
        metric.total++;
        metric.correct += Number(item.ok);
        skill.set(item.skill, metric);
      }
      return [
        {
          week,
          skill,
          score:
            practiceSectionScore(reading.filter((item) => item.ok).length, reading.length) +
            practiceSectionScore(math.filter((item) => item.ok).length, math.length),
        },
      ];
    });
}
