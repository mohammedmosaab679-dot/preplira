import type { Confidence } from "./confidence";
import type { Question } from "./question-bank";
import type { ExamQuestion } from "./exam-bank";
export type StudyItem = {
  skill: string;
  question: string;
  picked: string;
  correct: string;
  ok: boolean;
  detail?: Question;
  answerIndex?: number | null;
  seconds?: number;
  stake?: number;
  pointChange?: number;
  confidence?: Confidence;
  questionId?: string;
  examDetail?: ExamQuestion;
};
export type StudyAttempt = { id: string; source: string; at: string; items: StudyItem[] };
const KEY = "sel:study-history:v2";
const EVENT = "sel:study-updated";
export function validStudyAttempt(x: unknown): x is StudyAttempt {
  if (!x || typeof x !== "object") return false;
  const a = x as StudyAttempt;
  return (
    typeof a.id === "string" &&
    typeof a.source === "string" &&
    typeof a.at === "string" &&
    Array.isArray(a.items) &&
    a.items.every(
      (q) =>
        q &&
        typeof q.skill === "string" &&
        typeof q.question === "string" &&
        typeof q.picked === "string" &&
        typeof q.correct === "string" &&
        typeof q.ok === "boolean" &&
        (!q.detail ||
          (typeof q.detail.passage === "string" &&
            typeof q.detail.question === "string" &&
            Array.isArray(q.detail.options) &&
            q.detail.options.every(
              (o) => o && typeof o.text === "string" && typeof o.why === "string",
            ) &&
            Number.isInteger(q.detail.answer) &&
            q.detail.answer >= 0 &&
            q.detail.answer < q.detail.options.length)),
    )
  );
}
export function progressStorageKey(key: string, userId?: string) {
  return userId ? `${key}:user:${userId}` : key;
}
export function readHistory(userId?: string): StudyAttempt[] {
  try {
    const stored = localStorage.getItem(progressStorageKey(KEY, userId));
    if (stored) {
      const raw: unknown = JSON.parse(stored);
      return Array.isArray(raw) ? raw.filter(validStudyAttempt) : [];
    }
    if (userId) return [];
    const legacy = JSON.parse(localStorage.getItem("sat:last-results") ?? "null");
    const converted = legacy && { ...legacy, id: `${legacy.source}:${legacy.at}` };
    return validStudyAttempt(converted) ? [converted] : [];
  } catch {
    return [];
  }
}
export function recordAttempt(attempt: StudyAttempt, userId?: string) {
  const history = [attempt, ...readHistory(userId).filter((a) => a.id !== attempt.id)].slice(0, 60);
  try {
    localStorage.setItem(progressStorageKey(KEY, userId), JSON.stringify(history));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* Browsing without storage remains possible. */
  }
  return attempt;
}
export function subscribeHistory(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
export function summarizeHistory(history: StudyAttempt[]) {
  const items = history.flatMap((a) => a.items),
    skills = [...new Set(items.map((q) => q.skill))]
      .map((skill) => {
        const qs = items.filter((q) => q.skill === skill);
        return {
          skill,
          total: qs.length,
          correct: qs.filter((q) => q.ok).length,
          accuracy: Math.round((100 * qs.filter((q) => q.ok).length) / qs.length),
        };
      })
      .sort((a, b) => a.accuracy - b.accuracy);
  return {
    count: items.length,
    accuracy: items.length
      ? Math.round((100 * items.filter((q) => q.ok).length) / items.length)
      : null,
    skills,
  };
}
export function skillPath(skill: string) {
  if (["Standard English", "Boundaries", "Agreement", "Modifiers"].includes(skill))
    return "standard-english";
  if (["Transitions", "Words in Context", "Text Structure", "Craft & Structure"].includes(skill))
    return "craft-structure";
  return "information-ideas";
}
