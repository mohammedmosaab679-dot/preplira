import type { ExamQuestion, ExamSection } from "./exam-bank";
import { LEGACY_DATED_TITLES, TIMED_DATED_FORMS, datedFormTitle } from "./dated-practice-content";
import { practicePromptKey } from "./practice-variety";
import {
  difficultyAdjustedScore,
  roundSectionEstimate,
  type ScoreEvidence,
} from "./practice-score";
import type { StudyAttempt } from "./study-history";

export const TOPIC_DRILL_SOURCE = "Question bank topic drill";
export const MIN_ESTIMATE_QUESTIONS = 10;
const timedSources = new Set([
  "Full SAT mock",
  "Reading & Writing mock",
  "Math mock",
  ...TIMED_DATED_FORMS.map(datedFormTitle),
  ...LEGACY_DATED_TITLES,
]);
const drillSources = new Set([
  TOPIC_DRILL_SOURCE,
  "Custom question-bank drill",
  "Question Bank practice",
  "Daily training",
]);

export type ScoredQuestion = { question: ExamQuestion; ok: boolean };

function sectionEstimate(
  section: ExamSection,
  history: StudyAttempt[],
  liveAnswers: readonly ScoredQuestion[],
) {
  const practiceEvidence: ScoreEvidence[] = [];
  const examEvidence: ScoreEvidence[] = [];
  let tests = 0;
  const examForms = new Set<string>();
  const topics = new Set<string>();
  const distinct = new Set<string>();
  function collect({ question, ok }: ScoredQuestion) {
    if (question.section !== section || distinct.size >= 80) return;
    const key = practicePromptKey(question);
    if (distinct.has(key)) return;
    distinct.add(key);
    topics.add(question.skill);
    practiceEvidence.push({ difficulty: question.difficulty, ok });
  }
  for (const answer of [...liveAnswers].reverse()) collect(answer);
  for (const attempt of history) {
    const timed =
      timedSources.has(attempt.source) || attempt.source.startsWith("Weekly benchmark ");
    if (timed && tests < 5) {
      const items = attempt.items.filter((item) => item.examDetail?.section === section);
      if (items.length !== (section === "rw" ? 54 : 44)) continue;
      const form = items
        .map((item) => item.examDetail!.id)
        .sort()
        .join("\0");
      if (examForms.has(form)) continue;
      examForms.add(form);
      const weight = 0.75 ** tests++;
      for (const item of items) {
        examEvidence.push({ difficulty: item.examDetail!.difficulty, ok: item.ok, weight });
      }
    } else if (drillSources.has(attempt.source)) {
      for (const item of [...attempt.items].reverse()) {
        if (item.examDetail && item.picked !== "(skipped)") {
          collect({ question: item.examDetail, ok: item.ok });
        }
      }
    }
  }

  const practiceScore =
    distinct.size >= MIN_ESTIMATE_QUESTIONS
      ? difficultyAdjustedScore(practiceEvidence, "drill")
      : null;
  const examScore = tests ? difficultyAdjustedScore(examEvidence) : null;
  // Timed sections give the broadest evidence. Drills still refine the estimate.
  const score =
    examScore !== null && practiceScore !== null
      ? examScore * 0.85 + practiceScore * 0.15
      : (examScore ?? practiceScore);
  return {
    score: score === null ? null : roundSectionEstimate(score),
    questions: distinct.size,
    topics: topics.size,
    tests,
  };
}

export function estimateSat(history: StudyAttempt[], liveAnswers: readonly ScoredQuestion[] = []) {
  const rw = sectionEstimate("rw", history, liveAnswers);
  const math = sectionEstimate("math", history, liveAnswers);
  return {
    rw,
    math,
    total: rw.score !== null && math.score !== null ? rw.score + math.score : null,
  };
}
