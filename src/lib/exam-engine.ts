import { progressStorageKey } from "./study-history";
import { textForSavedPacketQuestion } from "./exact-math-packet";
import {
  CURRENT_EXAM_CONTENT,
  REVISED_DYNAMIC_CONTENT,
  FRESH_EXAM_CONTENT,
  REVISED_NUMBERED_CONTENT,
  selectModule,
  isCorrect,
  type ExamContentVersion,
  type ExamQuestion,
} from "./exam-bank";
export type ExamMode = "full" | "rw" | "math";
export type ExamHighlight = {
  area: "passage" | "prompt";
  start: number;
  end: number;
  note?: string;
};
export type ExamState = {
  seed: number;
  privatePaper?: string;
  contentVersion?: ExamContentVersion;
  adaptive?: boolean;
  stage: number;
  mode?: ExamMode;
  modules: Record<string, ExamQuestion[]>;
  answers: Record<string, string>;
  flags: string[];
  excluded: Record<string, number[]>;
  notes: Record<string, string>;
  highlights: Record<string, string | ExamHighlight[]>;
  deadline: number;
  startedAt: string;
  submittedAt?: string;
  times?: Record<string, number>;
  questionIndex?: number;
};
export const STAGES = [
  { name: "Reading & Writing", module: "Module 1", seconds: 1920, count: 27 },
  { name: "Reading & Writing", module: "Module 2", seconds: 1920, count: 27 },
  { name: "Break", module: "10-minute break", seconds: 600, count: 0 },
  { name: "Math", module: "Module 1", seconds: 2100, count: 22 },
  { name: "Math", module: "Module 2", seconds: 2100, count: 22 },
];
export function examQuestions(exam: ExamState) {
  return [0, 1, 3, 4].flatMap((k) => exam.modules[k] ?? []);
}

export function resumeWithPacketText(exam: ExamState): ExamState | undefined {
  const math = exam.modules[4];
  if (!math?.some((question) => question.artwork?.startsWith("/math-packet/"))) return exam;
  const converted: ExamQuestion[] = [];
  for (const question of math) {
    const display = textForSavedPacketQuestion(question);
    if (!display) return undefined;
    converted.push(display);
  }
  return { ...exam, modules: { ...exam.modules, 4: converted } };
}
function readingSeed(seed: number, mode: ExamMode | undefined, version: ExamContentVersion) {
  // Full-length and subject-only numbered papers have separate vocabulary sequences.
  return mode === "rw" && version >= 4 ? seed + 300 * 104729 : seed;
}
function mathSeed(seed: number, mode: ExamMode | undefined, version: ExamContentVersion) {
  return mode === "math" && version >= 9 ? seed + 307 * 104729 : seed;
}
export function scoreQuestions(exam: ExamState, questions: ExamQuestion[]) {
  return questions.filter((q) => isCorrect(q, exam.answers[q.id])).length;
}
export function createExam(
  mode: ExamMode,
  now = Date.now(),
  adaptive = true,
  paperSeed?: number,
  contentVersion: ExamContentVersion = CURRENT_EXAM_CONTENT,
): ExamState {
  const stage = mode === "math" ? 3 : 0,
    seed = paperSeed ?? now % 1000000000;
  return {
    mode,
    adaptive,
    seed,
    contentVersion,
    stage,
    modules: {
      [stage]: selectModule(
        mode === "math" ? "math" : "rw",
        1,
        mode === "math"
          ? mathSeed(seed, mode, contentVersion) + 321
          : readingSeed(seed, mode, contentVersion),
        [],
        0,
        contentVersion,
      ),
    },
    answers: {},
    flags: [],
    excluded: {},
    notes: {},
    highlights: {},
    times: {},
    deadline: now + STAGES[stage]!.seconds * 1000,
    startedAt: new Date(now).toISOString(),
  };
}
export const FREE_FULL_TESTS = 500;
export const FREE_SECTION_TESTS = 150;
export const ADAPTIVE_TESTS = 200;
const ORIGINAL_FULL_TESTS = 300;
const ORIGINAL_ADAPTIVE_TESTS = 100;
const ADAPTIVE_FORM_OFFSET = 1000;
export function createFreeExam(mode: ExamMode, paper: number, now = Date.now()) {
  const limit = mode === "full" ? FREE_FULL_TESTS : FREE_SECTION_TESTS;
  const number = Math.min(limit, paper);
  return number > ORIGINAL_FULL_TESTS
    ? createExam(mode, now, false, number * 104729, REVISED_DYNAMIC_CONTENT)
    : createExam(mode, now, false, number * 104729, REVISED_NUMBERED_CONTENT);
}
export const NEW_QUESTION_EXAMS = 200;
const FRESH_FORM_OFFSET = 5000;
export function createFreshExam(paper: number, now = Date.now()) {
  const number = Math.min(NEW_QUESTION_EXAMS, Math.max(1, paper));
  return createExam("full", now, false, (number + FRESH_FORM_OFFSET) * 104729, FRESH_EXAM_CONTENT);
}
export function createAdaptiveExam(mode: ExamMode, paper: number | undefined, now = Date.now()) {
  if (!paper) return createExam(mode, now, true, undefined, REVISED_NUMBERED_CONTENT);
  const number = Math.min(ADAPTIVE_TESTS, paper);
  return number > ORIGINAL_ADAPTIVE_TESTS
    ? createExam(mode, now, true, (number + ADAPTIVE_FORM_OFFSET) * 104729, REVISED_DYNAMIC_CONTENT)
    : createExam(mode, now, true, number * 104729, REVISED_NUMBERED_CONTENT);
}
export function advanceExam(current: ExamState, now = Date.now()): ExamState {
  if (current.stage >= 5) return current;
  const next = current.mode === "rw" && current.stage === 1 ? 5 : current.stage + 1,
    modules = { ...current.modules };
  if (next === 1 && !current.privatePaper) {
    const first = modules[0] ?? [];
    modules[1] = selectModule(
      "rw",
      2,
      readingSeed(current.seed, current.mode, current.contentVersion ?? 1) + 21,
      first.map((q) => q.id),
      current.adaptive === false
        ? "hard"
        : first.length
          ? scoreQuestions(current, first) / first.length
          : 0,
      current.contentVersion ?? 1,
    );
  }
  if (next === 3 && !current.privatePaper)
    modules[3] = selectModule("math", 1, current.seed + 321, [], 0, current.contentVersion ?? 1);
  if (next === 4 && !current.privatePaper) {
    const first = modules[3] ?? [];
    modules[4] = selectModule(
      "math",
      2,
      mathSeed(current.seed, current.mode, current.contentVersion ?? 1) + 543,
      first.map((q) => q.id),
      current.adaptive === false
        ? "hard"
        : first.length
          ? scoreQuestions(current, first) / first.length
          : 0,
      current.contentVersion ?? 1,
    );
  }
  return {
    ...current,
    stage: next,
    questionIndex: 0,
    modules,
    deadline: now + (STAGES[next]?.seconds ?? 0) * 1000,
    ...(next === 5 ? { submittedAt: new Date(now).toISOString() } : {}),
  };
}
export function resumeQuestionIndex(exam: ExamState) {
  const count = exam.modules[exam.stage]?.length ?? 0;
  return Number.isInteger(exam.questionIndex) &&
    exam.questionIndex! >= 0 &&
    exam.questionIndex! < count
    ? exam.questionIndex!
    : 0;
}
export function isValidExam(value: unknown): value is ExamState {
  if (!value || typeof value !== "object") return false;
  const e = value as ExamState;
  return (
    Number.isInteger(e.stage) &&
    e.stage >= 0 &&
    e.stage <= 5 &&
    Number.isFinite(e.seed) &&
    Number.isFinite(e.deadline) &&
    typeof e.startedAt === "string" &&
    Boolean(
      e.modules && e.answers && Array.isArray(e.flags) && e.notes && e.highlights && e.excluded,
    ) &&
    Object.values(e.modules).every(
      (qs) =>
        Array.isArray(qs) &&
        qs.every(
          (q) =>
            typeof q.id === "string" && typeof q.prompt === "string" && Array.isArray(q.choices),
        ),
    ) &&
    [0, 1, 3, 4]
      .filter((stage) => stage === e.stage)
      .every((stage) => (e.modules[stage]?.length ?? 0) === (stage < 2 ? 27 : 22))
  );
}
export function archiveExam(exam: ExamState, userId?: string) {
  try {
    const history = JSON.parse(
      localStorage.getItem(progressStorageKey("sel:exam-archive", userId)) ?? "[]",
    );
    localStorage.setItem(
      progressStorageKey("sel:exam-archive", userId),
      JSON.stringify(
        [
          exam,
          ...(Array.isArray(history) ? history : []).filter((e) => e.startedAt !== exam.startedAt),
        ].slice(0, 12),
      ),
    );
  } catch {}
}
export function readExamArchive(userId?: string): ExamState[] {
  try {
    const archive: unknown = JSON.parse(
      localStorage.getItem(progressStorageKey("sel:exam-archive", userId)) ?? "[]",
    );
    return Array.isArray(archive) ? archive.filter(isValidExam) : [];
  } catch {
    return [];
  }
}
