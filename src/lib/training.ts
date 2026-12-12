import { ALL_EXAM_QUESTIONS, cleanNumericAnswer, isCorrect, type ExamQuestion } from "./exam-bank";
import { getPracticeQuestion } from "./practice-bank";
import { mathShapeKey } from "./math-shapes";
import { practiceWording } from "./practice-wording";
import { practiceQuestionsAreSimilar } from "./practice-variety";
import { recordAttempt, type StudyAttempt, type StudyItem } from "./study-history";
import { questionKey } from "./question-bank";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";

export function answerIsValid(q: ExamQuestion, value: string) {
  return q.input === "number"
    ? cleanNumericAnswer(value) !== ""
    : q.choices[Number(value)] !== undefined && value !== "";
}

import { uncertainAnswer, type Confidence } from "./confidence";
export type { Confidence } from "./confidence";
export type DrillAnswer = {
  value: string;
  confidence?: Confidence | undefined;
  seconds: number;
  stake?: number;
  pointChange?: number;
};
export type ReviewRecord = {
  reviewedAt: string;
  dueAt: string;
  level: number;
  correct: boolean;
  note?: string;
};
export type ReviewProgress = Record<string, ReviewRecord>;
export const REVIEW_KEY = "sel:revision:v1";
export const BOOKMARK_KEY = "sel:bookmarks:v1";
export const LAB_EVENT = "sel:lab-state-updated";

export function localDay(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function readLabValue<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
export function writeLabValue(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(LAB_EVENT));
    return true;
  } catch {
    return false;
  }
}
export function readBookmarks() {
  const raw = readLabValue<unknown>(BOOKMARK_KEY, []);
  return Array.isArray(raw) ? raw.filter((id): id is string => typeof id === "string") : [];
}
export function readReviewProgress(): ReviewProgress {
  const raw = readLabValue<unknown>(REVIEW_KEY, {});
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw).filter(
      ([, x]) =>
        x &&
        typeof x === "object" &&
        Number.isFinite(Date.parse(x.reviewedAt)) &&
        Number.isFinite(Date.parse(x.dueAt)) &&
        Number.isInteger(x.level) &&
        x.level >= 0 &&
        x.level <= 5 &&
        typeof x.correct === "boolean" &&
        (x.note === undefined || typeof x.note === "string"),
    ),
  );
}
/** Review and revision show the practice wording, so fixed questions stay fixed when they come back. */
export function questionFromItem(item: StudyItem): ExamQuestion | undefined {
  const q = findQuestionFromItem(item);
  return q && practiceWording(q);
}
function findQuestionFromItem(item: StudyItem): ExamQuestion | undefined {
  if (item.examDetail) {
    const q = getPracticeQuestion(item.examDetail.id);
    if (q) return q;
  }
  if (item.questionId) {
    const q = getPracticeQuestion(item.questionId);
    if (q) return q;
  }
  if (item.detail) {
    const key = `rw-${questionKey(item.detail)}`;
    return ALL_EXAM_QUESTIONS.find((q) => q.id === key);
  }
  return ALL_EXAM_QUESTIONS.find(
    (q) => q.prompt === item.question || item.question.includes(q.prompt),
  );
}
export function questionObservations(history: StudyAttempt[]) {
  const map = new Map<
    string,
    { count: number; latestCorrect: boolean; at: string; seconds: number; confidence?: Confidence }
  >();
  for (const attempt of [...history].sort((a, b) => a.at.localeCompare(b.at)))
    for (const item of attempt.items) {
      const q = questionFromItem(item);
      if (!q) continue;
      map.set(q.id, {
        count: (map.get(q.id)?.count ?? 0) + 1,
        latestCorrect: item.ok,
        at: attempt.at,
        seconds: item.seconds ?? 0,
        ...(item.confidence ? { confidence: item.confidence } : {}),
      });
    }
  return map;
}
export function revisionQueue(history: StudyAttempt[], progress: ReviewProgress, now = Date.now()) {
  const missed = new Map<
    string,
    { question: ExamQuestion; lastMiss: string; misses: number; reason: "missed" | "uncertain" }
  >();
  for (const attempt of [...history].sort((a, b) => a.at.localeCompare(b.at)))
    for (const item of attempt.items) {
      if (item.ok && !uncertainAnswer(item.confidence)) continue;
      const q = questionFromItem(item);
      if (!q) continue;
      const previous = missed.get(q.id);
      missed.set(q.id, {
        question: q,
        lastMiss: attempt.at,
        misses: (previous?.misses ?? 0) + 1,
        reason: item.ok ? "uncertain" : "missed",
      });
    }
  return [...missed.values()]
    .map((item) => {
      const saved = progress[item.question.id];
      const record = saved && saved.reviewedAt >= item.lastMiss ? saved : undefined;
      return { ...item, record, due: !record || Date.parse(record.dueAt) <= now };
    })
    .sort(
      (a, b) =>
        Number(b.due) - Number(a.due) ||
        b.misses - a.misses ||
        a.lastMiss.localeCompare(b.lastMiss),
    );
}
export function nextReview(
  previous: ReviewRecord | undefined,
  correct: boolean,
  confidence: Confidence,
  now = Date.now(),
  note = "",
): ReviewRecord {
  const level = correct && confidence === "sure" ? Math.min(5, (previous?.level ?? 0) + 1) : 0;
  const days = [1, 1, 3, 7, 14, 30][level]!;
  return {
    level,
    correct,
    reviewedAt: new Date(now).toISOString(),
    dueAt: new Date(now + (correct ? days * 86400000 : 10 * 60000)).toISOString(),
    ...(note.trim() ? { note: note.slice(0, 1000) } : {}),
  };
}
export function getSkillPriorities(history: StudyAttempt[]) {
  const stats = new Map<
    string,
    { skill: string; total: number; correct: number; unsure: number; seconds: number }
  >();
  for (const attempt of history.slice(0, 12))
    for (const item of attempt.items) {
      const s = stats.get(item.skill) ?? {
        skill: item.skill,
        total: 0,
        correct: 0,
        unsure: 0,
        seconds: 0,
      };
      s.total++;
      s.correct += Number(item.ok);
      s.unsure += Number(uncertainAnswer(item.confidence));
      s.seconds += item.seconds ?? 0;
      stats.set(item.skill, s);
    }
  return [...stats.values()]
    .map((s) => ({
      ...s,
      accuracy: Math.round((s.correct / s.total) * 100),
      priority: (s.total - s.correct + s.unsure * 0.5 + 1) / (s.total + 3),
    }))
    .sort((a, b) => b.priority - a.priority);
}
function hash(text: string) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}
/**
 * The question bank files English questions under broad areas ("Information & Ideas"), while
 * exams and Progress use the official skill names ("Inferences"). Each official name maps to the
 * bank questions that practise it.
 */
const ask = (q: ExamQuestion) => q.prompt.toLowerCase();
const FINE_RW_SKILLS: Record<string, (q: ExamQuestion) => boolean> = {
  Inferences: (q) => q.skill !== "Transitions" && /logically completes the text/.test(ask(q)),
  "Command of Evidence": (q) =>
    /support|illustrate|weaken|undermine|quotation|data from|from the (table|graph)/.test(ask(q)),
  "Central Ideas and Details": (q) =>
    /main idea|central idea|according to the text|based on the text|best describes/.test(ask(q)),
  "Text Structure and Purpose": (q) =>
    /function|overall structure|main purpose|primarily/.test(ask(q)),
  "Cross-Text Connections": (q) => /text 1/i.test(q.passage) && /text 2/i.test(q.passage),
  "Words in Context": (q) => q.skill === "Words in Context",
  Transitions: (q) => q.skill === "Transitions",
  "Rhetorical Synthesis": (q) => q.skill === "Rhetorical Synthesis",
  Boundaries: (q) =>
    /^Standard English/.test(q.skill) &&
    new Set(q.choices.map((c) => c.replace(/[^A-Za-z ]/g, "").trim())).size === 1,
  "Form, Structure, and Sense": (q) =>
    /^Standard English/.test(q.skill) &&
    new Set(q.choices.map((c) => c.replace(/[^A-Za-z ]/g, "").trim())).size > 1,
};

/** Official Reading and Writing skill names, as Progress and exams show them. */
export const OFFICIAL_RW_SKILLS = Object.keys(FINE_RW_SKILLS);

export function questionsForSkill(skill: string, questions: readonly ExamQuestion[]) {
  const exact = questions.filter((q) => q.skill === skill);
  if (exact.length) return exact;
  const fine = FINE_RW_SKILLS[skill];
  return fine ? questions.filter((q) => q.section === "rw" && fine(q)) : [];
}

const words = (text: string) => text.toLowerCase().match(/[a-z]+/g) ?? [];

/**
 * The reasoning a Reading and Writing question asks for, without its topic: the prompt plus the
 * words of the correct answer that do not come from the passage. Generated questions that swap
 * flocks for storm drains still ask for "the difference was not limited to a single week".
 */
export function reasoningKey(q: ExamQuestion): string | undefined {
  if (q.section !== "rw") return undefined;
  const passage = new Set(words(q.passage));
  const own = words(q.choices[Number(q.answer)] ?? "").filter(
    (w) => w.length > 3 && !passage.has(w),
  );
  if (own.length < 3) return undefined;
  return `${words(q.prompt).join(" ")}|${[...new Set(own)].sort().join(" ")}`;
}

/** A long correct answer written word for word into many generated questions. */
const sameAnswerText = (q: ExamQuestion) => {
  const answer = words(q.choices[Number(q.answer)] ?? "");
  return q.section === "rw" && answer.length >= 5 ? answer.join(" ") : undefined;
};

export function buildDailyDrill(
  history: StudyAttempt[],
  day: string,
  focus = "Auto",
  count = 8,
  /** The practice bank, for official skill names the exam bank does not use ("Inferences"). */
  practicePool: readonly ExamQuestion[] = [],
) {
  const priorities = getSkillPriorities(history),
    skill = focus === "Auto" ? (priorities[0]?.skill ?? "Standard English") : focus;
  const observed = priorities.find((s) => s.skill === skill),
    preferred =
      observed && observed.total >= 8
        ? observed.accuracy >= 85
          ? "advanced"
          : observed.accuracy < 60
            ? "foundation"
            : "standard"
        : "standard";
  const seen = questionObservations(history),
    fromPractice = ALL_EXAM_QUESTIONS.some((q) => q.skill === skill)
      ? []
      : questionsForSkill(skill, practicePool),
    matches = new Set(
      fromPractice.length ? fromPractice : questionsForSkill(skill, ALL_EXAM_QUESTIONS),
    ),
    ranked = [...fromPractice, ...ALL_EXAM_QUESTIONS].sort((a, b) => {
      const score = (q: ExamQuestion) =>
        Number(matches.has(q)) * 100 +
        Number(!seen.has(q.id)) * 30 +
        Number(q.difficulty === preferred) * 10;
      return score(b) - score(a) || hash(`${day}:${a.id}`) - hash(`${day}:${b.id}`);
    });
  const target = Math.min(count, ranked.length),
    focusedCount = Math.ceil(target * 0.75);
  // Names such as "Inferences" come from practice sets and match no exam skill; keep the drill in
  // the subject the student was practising instead of falling back to whatever ranks first.
  let pool = ranked.filter((q) => matches.has(q));
  let section: ExamQuestion["section"] | undefined = pool[0]?.section;
  if (!section)
    section = history
      .flatMap((attempt) => attempt.items)
      .find((item) => item.skill === skill && item.examDetail)?.examDetail?.section;
  // A name that is not a Math skill is a Reading and Writing topic ("Inferences", "Boundaries").
  if (!pool.length && !section) section = isMathSkillName(skill) ? "math" : "rw";
  if (!pool.length && section) pool = ranked.filter((q) => q.section === section);
  // Rows built from one template share an id prefix (rw-agreement-3, rw-agreement-9).
  const idFamily = (q: ExamQuestion) => q.id.replace(/-\d+$/, "");
  const similar = (a: ExamQuestion, b: ExamQuestion) =>
    practiceQuestionsAreSimilar(a, b) ||
    idFamily(a) === idFamily(b) ||
    (reasoningKey(a) !== undefined && reasoningKey(a) === reasoningKey(b)) ||
    (sameAnswerText(a) !== undefined && sameAnswerText(a) === sameAnswerText(b)) ||
    (a.section === "math" && b.section === "math" && mathShapeKey(a) === mathShapeKey(b));
  const selected: ExamQuestion[] = [];
  const fresh = (q: ExamQuestion) => !selected.some((item) => item.id === q.id || similar(item, q));
  const take = (list: readonly ExamQuestion[], limit: number, distinct: boolean) => {
    for (const q of list) {
      if (selected.length >= limit) break;
      if (distinct ? fresh(q) : !selected.some((item) => item.id === q.id)) selected.push(q);
    }
  };
  // Different question types first, so one session never shows the same structure twice.
  take(pool, focusedCount, true);
  take(
    ranked.filter((q) => q.section === (section ?? selected[0]?.section) && !matches.has(q)),
    target,
    true,
  );
  take(ranked, target, true);
  take(pool, target, false);
  take(ranked, target, false);
  return { skill, preferred, questions: selected.map(practiceWording), observed };
}
export function saveDrill(
  source: string,
  questions: ExamQuestion[],
  answers: DrillAnswer[],
  id = `${source}:${new Date().toISOString()}`,
  userId?: string,
) {
  const items: StudyItem[] = questions.map((q, i) => {
    const a = answers[i];
    const value = a?.value ?? "";
    return {
      skill: q.skill,
      question: q.prompt,
      picked: value
        ? q.input === "choice"
          ? (q.choices[Number(value)] ?? "(skipped)")
          : value
        : "(skipped)",
      correct: q.input === "choice" ? q.choices[Number(q.answer)]! : q.answer,
      ok: isCorrect(q, value),
      seconds: a?.seconds ?? 0,
      ...(value.trim() && a?.confidence ? { confidence: a.confidence } : {}),
      ...(a?.stake !== undefined ? { stake: a.stake, pointChange: a.pointChange ?? 0 } : {}),
      questionId: q.id,
      examDetail: q,
    };
  });
  const attempt = recordAttempt({ id, source, at: new Date().toISOString(), items }, userId);
  if (userId && isSupabaseConfigured()) {
    void supabase
      .from("study_results")
      .insert({
        user_id: userId,
        source,
        items: JSON.parse(JSON.stringify(items)),
        created_at: attempt.at,
      })
      .then(({ error }) => {
        if (error) console.warn("Training is saved locally; account sync failed:", error.message);
      });
  }
  return attempt;
}
export const LESSON_FOR_SKILL: Record<string, string> = {
  "Standard English": "agreement",
  Transitions: "transitions",
  "Words in Context": "words-in-context",
  "Craft & Structure": "cross-text",
  "Information & Ideas": "main-idea-inference",
  "Rhetorical Synthesis": "rhetorical-synthesis",
};

/** True for a Math skill name; anything else is a Reading and Writing topic. */
export const isMathSkillName = (skill: string) =>
  /algebra|math|geometry|data|trigonometry/i.test(skill);

const LESSON_BY_WORD: [RegExp, string][] = [
  [/inferen|main idea|central idea|information/i, "main-idea-inference"],
  [/evidence|quantitative|data|graph|table/i, "command-of-evidence"],
  [/purpose|structure|craft/i, "text-purpose"],
  [/cross|paired|two texts/i, "cross-text"],
  [/word|vocab|context/i, "words-in-context"],
  [/transition/i, "transitions"],
  [/synthesis|notes/i, "rhetorical-synthesis"],
  [/boundar|sentence|semicolon|colon/i, "boundaries"],
  [/comma|punctuat/i, "commas"],
  [/agreement|standard english|convention/i, "agreement"],
  [/verb|tense/i, "verb-forms"],
  [/modifier/i, "modifiers"],
  [/pronoun|possessive/i, "pronouns"],
];
const MATH_LESSON_BY_WORD: [RegExp, string][] = [
  [/geometry|trigonometry|circle|triangle|angle/i, "circles"],
  [/data|percent|statistic|probabilit|ratio|problem.solving/i, "percent-statistics"],
  [/advanced|nonlinear|quadratic|exponential|function|polynomial/i, "nonlinear-functions"],
  [/algebra|linear|equation|system/i, "linear-systems"],
];

/** The lesson for a skill: English skills get an English lesson, Math skills a Math one. */
export function lessonSlugForSkill(skill: string): string | undefined {
  if (LESSON_FOR_SKILL[skill]) return LESSON_FOR_SKILL[skill];
  const rules = isMathSkillName(skill)
    ? MATH_LESSON_BY_WORD
    : [...LESSON_BY_WORD, ...MATH_LESSON_BY_WORD];
  return rules.find(([pattern]) => pattern.test(skill))?.[1];
}

export function studyStreak(history: StudyAttempt[], now = new Date()) {
  const days = new Set(history.map((a) => localDay(new Date(a.at))));
  let length = 0;
  const cursor = new Date(now);
  if (!days.has(localDay(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (days.has(localDay(cursor))) {
    length++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return length;
}
