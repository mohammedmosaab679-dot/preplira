import {
  advanceExam,
  createFreeExam,
  createFreshExam,
  examQuestions,
  freeFormLimit,
  NEW_QUESTION_EXAMS,
  readExamArchive,
  type ExamMode,
  type ExamState,
} from "./exam-engine";
import { progressStorageKey, type StudyAttempt } from "./study-history";

const SEEN = "sel:exam-seen:v1";
export const MAX_FRESH_REPEATS = 3;

export function questionFingerprint(passage: string, prompt: string) {
  const text = [passage, prompt].map((part) => part.trim().replace(/\s+/g, " ")).join("\0");
  let first = 2166136261;
  let second = 5381;
  for (let index = 0; index < text.length; index++) {
    const ch = text.charCodeAt(index);
    first = Math.imul(first ^ ch, 16777619);
    second = Math.imul(second, 33) ^ ch;
  }
  return (first >>> 0).toString(36) + "." + (second >>> 0).toString(36);
}

function seenOnDevice(userId?: string): Set<string> {
  try {
    const values: unknown = JSON.parse(
      localStorage.getItem(progressStorageKey(SEEN, userId)) ?? "[]",
    );
    return new Set(
      Array.isArray(values) ? values.filter((value) => typeof value === "string") : [],
    );
  } catch {
    return new Set();
  }
}

export function recordSeenExamQuestion(
  question: { passage: string; prompt: string },
  userId?: string,
) {
  const entries = seenOnDevice(userId);
  const key = questionFingerprint(question.passage, question.prompt);
  if (entries.has(key)) return;
  entries.add(key);
  try {
    localStorage.setItem(
      progressStorageKey(SEEN, userId),
      JSON.stringify([...entries].slice(-50000)),
    );
  } catch {
    // Account-backed attempts can still inform recommendations.
  }
}

export function collectSeenQuestions(history: StudyAttempt[], userId?: string) {
  const text = seenOnDevice(userId);
  const ids = new Set<string>();
  for (const exam of readExamArchive(userId)) {
    for (const q of examQuestions(exam)) text.add(questionFingerprint(q.passage, q.prompt));
  }
  for (const attempt of history) {
    for (const item of attempt.items) {
      const exam = item.examDetail;
      const drill = item.detail;
      if (exam && typeof exam.passage === "string" && typeof exam.prompt === "string")
        text.add(questionFingerprint(exam.passage, exam.prompt));
      else if (drill) text.add(questionFingerprint(drill.passage, drill.question));
      if (item.questionId) ids.add(item.questionId);
    }
  }
  return { text, ids };
}

export type FreshMatch = {
  mode: ExamMode;
  collection: "standard" | "fresh";
  paper: number;
  repeats: { rw: number; math: number };
};

export function openFreshMatch(match: FreshMatch, now = Date.now()) {
  return match.collection === "fresh"
    ? createFreshExam(match.paper, now)
    : createFreeExam(match.mode, match.paper, now);
}

export function countSeenQuestions(exam: ExamState, seen: ReturnType<typeof collectSeenQuestions>) {
  const result = { rw: 0, math: 0 };
  let complete = exam;
  while (complete.stage < 5) complete = advanceExam(complete, 0);
  for (const q of examQuestions(complete)) {
    if (seen.ids.has(q.id) || seen.text.has(questionFingerprint(q.passage, q.prompt)))
      result[q.section]++;
  }
  return result;
}

export async function findFreshMatch(
  mode: ExamMode,
  seen: ReturnType<typeof collectSeenQuestions>,
  signal?: AbortSignal,
) {
  const collections = mode === "full" ? (["fresh", "standard"] as const) : (["standard"] as const);
  let best: FreshMatch | undefined;
  let examined = 0;
  for (const collection of collections) {
    const limit = collection === "fresh" ? NEW_QUESTION_EXAMS : freeFormLimit(mode);
    for (let paper = 1; paper <= limit; paper++) {
      if (signal?.aborted) return undefined;
      const form = { mode, collection, paper, repeats: { rw: 0, math: 0 } };
      const repeats = countSeenQuestions(openFreshMatch(form, 0), seen);
      const total = repeats.rw + repeats.math;
      if (
        Math.max(repeats.rw, repeats.math) <= MAX_FRESH_REPEATS &&
        (!best || total < best.repeats.rw + best.repeats.math)
      ) {
        best = { ...form, repeats };
        if (total === 0) return best;
      }
      if (++examined % 24 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }
  return best;
}
