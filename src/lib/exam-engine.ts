import { isMathGeometry, mathHash } from "./varied-math";
import { PACK_GEOMETRY_QUESTIONS } from "./geometry-practice-questions";
import { realisticModule } from "./exam-realism";
import { realisticModuleV2 } from "./exam-realism-v2";
import { mathDemandV14 } from "./v14-difficulty";
import { mathDemandV15 } from "./v15-math";
import { readingDemandV15 } from "./v15-reading";
import { readingDemandV17 } from "./v17-reading";
import { readingDemandV18 } from "./v18-reading-review";
import { mathDemandV18 } from "./v18-math-review";
import { mathWordingV19 } from "./v19-wording";
import { mathWordingV21 } from "./v21-math";
import { mathWordingV22 } from "./v22-math";
import { englishFixV22 } from "./v22-english";
import { deliveredDifficultyV22, easierOrderV22 } from "./v22-difficulty";
import { mathWordingV20 } from "./v20-wording";
import { mathWordingV23 } from "./v23-wording";
import { examWordingV24 } from "./v24-wording";
import type { ExamQuestion as RealismQuestion } from "./exam-bank";

/** The module pass for each realism version; saved sittings keep the version they started with. */
function realismPass(
  version: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27,
): (questions: RealismQuestion[], previous: RealismQuestion[], seed: number, stage: number, hard: boolean) => RealismQuestion[] {
  if (version === 1) return realisticModule;
  if (version === 23) {
    const base = realismPass(22);
    return (...args) => base(...args).map(mathWordingV23);
  }
  if (version === 24) {
    const base = realismPass(23);
    return (...args) => base(...args).map(examWordingV24);
  }
  if (version === 25 || version === 26 || version === 27) {
    // v25 selects from the v25 pools (see exam-realism-v8.ts), then applies the v23 and v24 wording.
    const base = corePass(version);
    return (...args) => base(...args).map(mathWordingV23).map(examWordingV24);
  }
  return corePass(version);
}

function corePass(
  version: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 25 | 26 | 27,
): (questions: RealismQuestion[], previous: RealismQuestion[], seed: number, stage: number, hard: boolean) => RealismQuestion[] {
  return (
    questions: RealismQuestion[],
    previous: RealismQuestion[],
    seed: number,
    stage: number,
    hard: boolean,
  ) => {
    // Selection sees the inherited Module 1 text. Delivered v20 formatting must not
    // change legacy prompt-derived family keys or the within-sitting repeat tracker.
    const selectionPrevious = version >= 21 && stage === 4
      ? realisticModuleV2(questions, [], seed, 3, false, version)
      : version === 20 && stage === 4
      ? realismPass(19)(questions, [], seed, 3, false).map((q) => ({
          ...q, id: q.id.replace("realism-v19-", "realism-v20-"),
        }))
      : previous;
    const selected = realisticModuleV2(questions, selectionPrevious, seed, stage, hard, version);
    if (stage === 4 && version >= 14) {
      const demand = selected.map(mathDemandV14);
      const reviewed = version >= 15 ? demand.map(mathDemandV15) : demand;
      const delivered = version >= 18
        ? reviewed.map((q) => {
            const demanded = mathDemandV18(q);
            const worded = version >= 19 ? mathWordingV19(demanded) : demanded;
            return version >= 22 ? deliveredDifficultyV22(mathWordingV22(mathWordingV21(mathWordingV20(worded))), stage, hard) : version === 21 ? mathWordingV21(mathWordingV20(worded)) : version === 20 ? mathWordingV20(worded) : worded;
          })
        : reviewed;
      return version >= 22 && !hard ? easierOrderV22(delivered) : delivered;
    }
    if (version >= 15 && stage < 2) {
      const demand = selected.map(readingDemandV15);
      const reviewed = version >= 17 ? demand.map(readingDemandV17) : demand;
      return version >= 22 ? reviewed.map(readingDemandV18).map(englishFixV22).map((q) => deliveredDifficultyV22(q, stage, hard)) : version >= 18 ? reviewed.map(readingDemandV18) : reviewed;
    }
    return version >= 18 && stage === 3
      ? selected.map((q) => {
          const demanded = mathDemandV18(q, false);
          const worded = version >= 19 ? mathWordingV19(demanded) : demanded;
          return version >= 22 ? deliveredDifficultyV22(mathWordingV22(mathWordingV21(mathWordingV20(worded))), stage, hard) : version === 21 ? mathWordingV21(mathWordingV20(worded)) : version === 20 ? mathWordingV20(worded) : worded;
        })
      : selected;
  };
}
import { SOLID_GEOMETRY_QUESTIONS } from "./solid-geometry-questions";
import type { Confidence } from "./confidence";
import { moduleRotationKey, varyMathModule, varyReadingModule } from "./exam-module-rotation";
import { acceptsSourcePractice, applySourcePractice, sourcedQuestion } from "./source-practice";
import { getPracticeQuestion } from "./practice-bank";
import sourceExpandedForms from "./source-expanded-forms.json";
import previousSourceExpandedForms from "./source-expanded-forms-v1.json";
import { progressStorageKey } from "./study-history";
import adaptiveSectionForms from "./adaptive-section-forms.json";
import expandedForms from "./expanded-exam-forms.json";
import type { DatedFormId } from "./dated-practice-content";
import { textForSavedPacketQuestion } from "./exact-math-packet";
import {
  ADAPTIVE_HARD_CUTOFFS,
  CURRENT_EXAM_CONTENT,
  REVISED_DYNAMIC_CONTENT,
  WORD_CHOICE_DYNAMIC_CONTENT,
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
  /** Seconds per stage for an imported PDF exam, whose modules can be shorter than official. */
  stageSeconds?: Record<string, number>;
  /** The student chose to practise without a clock: modules never end on time and the break is skipped. */
  untimed?: true;
  /** A Hard Module 2 drill: only the harder second module of one subject, with no 200–800 score. */
  moduleTwoDrill?: "rw" | "math";
  /** The extreme (750+) Module 2 drill; without it the drill is the hard (650+) one. */
  moduleTwoLevel?: "extreme";
  catalogForm?: number;
  datedForm?: DatedFormId;
  benchmarkWeek?: string;
  contentVersion?: ExamContentVersion;
  adaptive?: boolean;
  /** One of the free Adaptive Tests 1–50, which free accounts may take and resume. */
  freeAdaptive?: true;
  variedModules?: true;
  sourcedPractice?: true;
  solidGeometry?: true | 2;
  realistic?:
    true | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27;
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
  unsure?: string[];
  confidence?: Partial<Record<string, Confidence>>;
  questionIndex?: number;
};
export function examConfidence(
  exam: Pick<ExamState, "confidence" | "unsure">,
  id: string,
): Confidence | undefined {
  return exam.confidence?.[id] ?? (exam.unsure?.includes(id) ? "guessed" : undefined);
}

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
  variedModules = false,
  sourcedPractice = false,
): ExamState {
  const stage = mode === "math" ? 3 : 0,
    seed = paperSeed ?? now % 1000000000;
  const initial = selectModule(
    mode === "math" ? "math" : "rw",
    1,
    mode === "math"
      ? mathSeed(seed, mode, contentVersion) + 321
      : readingSeed(seed, mode, contentVersion),
    [],
    0,
    contentVersion,
  );
  return {
    mode,
    adaptive,
    ...(variedModules ? { variedModules: true as const } : {}),
    ...(!adaptive && variedModules && sourcedPractice && acceptsSourcePractice(seed)
      ? { sourcedPractice: true as const }
      : {}),
    seed,
    contentVersion,
    stage,
    modules: {
      [stage]:
        mode === "math" && variedModules
          ? varyMathModule(initial, moduleRotationKey(seed, mode, adaptive), 1, false)
          : initial,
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
export const LEGACY_FREE_FULL_TESTS = 500;
export const LEGACY_FREE_SECTION_TESTS = 150;
const NEW_QUESTION_EXAM_COUNT = 200;
const ORIGINAL_EXPANDED_FULL_TESTS = 625;
export const SOURCED_FULL_TESTS = sourceExpandedForms.length;
export const FREE_FULL_TESTS = ORIGINAL_EXPANDED_FULL_TESTS + SOURCED_FULL_TESTS;
export const FREE_ENGLISH_TESTS = 175;
export const FREE_MATH_TESTS = 300;
export const FREE_TEST_TOTAL =
  FREE_FULL_TESTS + FREE_ENGLISH_TESTS + FREE_MATH_TESTS + NEW_QUESTION_EXAM_COUNT;
export const ADAPTIVE_TESTS = 200;
export const ADAPTIVE_SECTION_TESTS = 100;
export const ADAPTIVE_TEST_TOTAL = ADAPTIVE_TESTS + 2 * ADAPTIVE_SECTION_TESTS;

export const adaptiveFormLimit = (mode: ExamMode) =>
  mode === "full" ? ADAPTIVE_TESTS : ADAPTIVE_SECTION_TESTS;
const ORIGINAL_FULL_TESTS = 300;
const ORIGINAL_ADAPTIVE_TESTS = 100;
const ADAPTIVE_FORM_OFFSET = 1000;
export function freeFormLimit(mode: ExamMode) {
  return mode === "full" ? FREE_FULL_TESTS : mode === "rw" ? FREE_ENGLISH_TESTS : FREE_MATH_TESTS;
}

function createLegacyFreeExam(mode: ExamMode, paper: number, now: number, variedModules = false) {
  const limit = mode === "full" ? LEGACY_FREE_FULL_TESTS : LEGACY_FREE_SECTION_TESTS;
  const number = Math.min(limit, paper);
  return number > ORIGINAL_FULL_TESTS
    ? createExam(mode, now, false, number * 104729, REVISED_DYNAMIC_CONTENT, variedModules)
    : createExam(mode, now, false, number * 104729, REVISED_NUMBERED_CONTENT, variedModules, true);
}

const EXPANDED_SEED_START = 1_400_000_000;
const SOURCE_MODES: ExamMode[] = ["full", "rw", "math"];
const sourceExamCache = new Map<number, ExamState>();

// Synthetic source forms supply additional original questions for the curated expansion.
export const EXPANSION_SOURCE_START = 6000;

export function createExpansionQuestionSource(sourceNumber: number) {
  return createExam("full", 0, false, sourceNumber * 104729, REVISED_DYNAMIC_CONTENT, true);
}

function expandedQuestion(reference: number) {
  const position = reference % 32;
  const encodedStage = Math.floor(reference / 32);
  const stage = encodedStage % 5;
  const sourceNumber = Math.floor(encodedStage / 5);
  let source = sourceExamCache.get(sourceNumber);
  if (!source) {
    source =
      sourceNumber >= EXPANSION_SOURCE_START
        ? createExpansionQuestionSource(sourceNumber)
        : createLegacyFreeExam(
            SOURCE_MODES[Math.floor(sourceNumber / 1000)]!,
            sourceNumber % 1000,
            0,
          );
    while (source.stage < 5) source = advanceExam(source, 0);
    if (sourceExamCache.size >= 150) {
      const oldest = sourceExamCache.keys().next().value;
      if (oldest !== undefined) sourceExamCache.delete(oldest);
    }
    sourceExamCache.set(sourceNumber, source);
  }
  return source.modules[stage]![position]!;
}

function reviewedSourceModules(
  references: (number | string)[],
  form: number,
  previous = false,
): ExamState["modules"] {
  const questions = references.map((reference, slot) => {
    const section = slot < 54 ? "rw" : "math";
    if (typeof reference === "number" && reference < 0) {
      return sourcedQuestion(
        section,
        form - ORIGINAL_EXPANDED_FULL_TESTS - 1,
        { input: reference === -3 ? "number" : "choice", difficulty: "advanced" },
        "expanded-" + form,
        form + slot,
      );
    }
    const question =
      typeof reference === "number" ? expandedQuestion(reference) : getPracticeQuestion(reference);
    if (!question) throw new Error("Missing question in practice form " + form + ".");
    return {
      ...question,
      ...(section === "math" ? { diagramSourceId: question.diagramSourceId ?? question.id } : {}),
      id: (previous ? "source-mixed-" : "source-mixed-v2-") + form + "-" + slot,
    };
  });
  return {
    0: questions.slice(0, 27),
    1: questions.slice(27, 54),
    3: questions.slice(54, 76),
    4: questions.slice(76),
  };
}

export function createFreeExam(
  mode: ExamMode,
  paper: number,
  now = Date.now(),
  variedModules = true,
): ExamState {
  const number = Math.min(freeFormLimit(mode), Math.max(1, paper));
  const oldLimit = mode === "full" ? LEGACY_FREE_FULL_TESTS : LEGACY_FREE_SECTION_TESTS;
  if (number <= oldLimit) return createLegacyFreeExam(mode, number, now, variedModules);

  const split = (forms: number[][], index: number, subject: "rw" | "math") => {
    const count = subject === "rw" ? 27 : 22;
    const stage = subject === "rw" ? 0 : 3;
    const questions = forms[index]!.map(expandedQuestion).map((question, slot) => ({
      ...question,
      ...(subject === "math" ? { diagramSourceId: question.id } : {}),
      id: `expanded-${mode}-${number}-${subject}-${slot + 1}`,
    }));
    return { [stage]: questions.slice(0, count), [stage + 1]: questions.slice(count) };
  };
  const index = number - oldLimit - 1;
  const sectionOffset = ORIGINAL_EXPANDED_FULL_TESTS - LEGACY_FREE_FULL_TESTS;
  const reviewedForm =
    mode === "full" ? sourceExpandedForms[number - ORIGINAL_EXPANDED_FULL_TESTS - 1] : undefined;
  const modules = reviewedForm
    ? reviewedSourceModules(reviewedForm, number)
    : mode === "full"
      ? { ...split(expandedForms.rw, index, "rw"), ...split(expandedForms.math, index, "math") }
      : split(expandedForms[mode], index + sectionOffset, mode);
  const stage = mode === "math" ? 3 : 0;
  const seed = EXPANDED_SEED_START + number;
  const key = moduleRotationKey(seed, mode, false);
  if (variedModules && !reviewedForm) {
    if (modules[1]) modules[1] = varyReadingModule(modules[1], key);
    if (modules[3]) modules[3] = varyMathModule(modules[3], key, 1, false);
    if (modules[4]) modules[4] = varyMathModule(modules[4], key, 2, true);
  }
  return {
    mode,
    stage,
    modules,
    ...(variedModules ? { variedModules: true as const } : {}),
    catalogForm: number,
    adaptive: false,
    seed,
    startedAt: new Date(now).toISOString(),
    deadline: now + STAGES[stage]!.seconds * 1000,
    answers: {},
    flags: [],
    excluded: {},
    notes: {},
    highlights: {},
    times: {},
  };
}

export function previousSourcedExamFromSeed(mode: ExamMode, seed: number) {
  const paper = seed - EXPANDED_SEED_START;
  const references =
    mode === "full"
      ? previousSourceExpandedForms[paper - ORIGINAL_EXPANDED_FULL_TESTS - 1]
      : undefined;
  if (!references) return undefined;
  return {
    ...createFreeExam(mode, paper, 0),
    modules: reviewedSourceModules(references, paper, true),
  };
}

export function expandedExamFromSeed(mode: ExamMode, seed: number, variedModules = true) {
  const paper = seed - EXPANDED_SEED_START;
  const oldLimit = mode === "full" ? LEGACY_FREE_FULL_TESTS : LEGACY_FREE_SECTION_TESTS;
  return Number.isInteger(paper) && paper > oldLimit && paper <= freeFormLimit(mode)
    ? createFreeExam(mode, paper, 0, variedModules)
    : undefined;
}
export const NEW_QUESTION_EXAMS = NEW_QUESTION_EXAM_COUNT;
const FRESH_FORM_OFFSET = 5000;
export function createFreshExam(paper: number, now = Date.now()) {
  const number = Math.min(NEW_QUESTION_EXAMS, Math.max(1, paper));
  return createExam(
    "full",
    now,
    false,
    (number + FRESH_FORM_OFFSET) * 104729,
    FRESH_EXAM_CONTENT,
    true,
  );
}
export function createAdaptiveExam(mode: ExamMode, paper: number | undefined, now = Date.now()) {
  if (!paper) return createExam(mode, now, true, undefined, REVISED_NUMBERED_CONTENT, true);
  const number = Math.min(ADAPTIVE_TESTS, paper);
  return number > ORIGINAL_ADAPTIVE_TESTS
    ? createExam(
        mode,
        now,
        true,
        (number + ADAPTIVE_FORM_OFFSET) * 104729,
        REVISED_DYNAMIC_CONTENT,
        true,
      )
    : createExam(mode, now, true, number * 104729, REVISED_NUMBERED_CONTENT, true);
}
export function createAdaptiveSectionExam(
  mode: Exclude<ExamMode, "full">,
  paper: number,
  now = Date.now(),
) {
  const number = Math.min(ADAPTIVE_SECTION_TESTS, Math.max(1, paper));
  // The reviewed seed lists limit question overlap across both adaptive paths.
  const offset = mode === "rw" ? 3000 : 4000;
  const seed = (offset + adaptiveSectionForms[mode][number - 1]!) * 104729;
  const content = mode === "rw" ? WORD_CHOICE_DYNAMIC_CONTENT : REVISED_DYNAMIC_CONTENT;
  return createExam(mode, now, true, seed, content, true);
}

export function markForSolidGeometry(exam: ExamState): ExamState {
  return exam.mode === "rw" ? exam : { ...exam, solidGeometry: 2 };
}

/** Realism pass for a newly started session; version 1 is kept for re-grading older sittings. */
export function prepareRealisticExam(
  exam: ExamState,
  version: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 = 27,
): ExamState {
  if (exam.privatePaper || exam.realistic) return exam;
  const pass = realismPass(version);
  const modules = { ...exam.modules };
  for (const stage of [0, 1, 3, 4]) {
    if (!modules[stage]) continue;
    modules[stage] = pass(
      modules[stage]!,
      modules[stage - 1] ?? [],
      exam.seed,
      stage,
      stage === 1 || stage === 4,
    );
  }
  const revised: ExamState = { ...exam, realistic: version === 1 ? true : version, modules };
  delete revised.solidGeometry;
  return revised;
}

export function applyExamSolidGeometry(exam: ExamState, version: true | 2 = true): ExamState {
  const math = exam.modules[4];
  const first = exam.modules[3];
  if (
    !math ||
    !first ||
    exam.mode === "rw" ||
    exam.contentVersion === FRESH_EXAM_CONTENT ||
    (exam.mode === "full" && (exam.catalogForm ?? 0) > ORIGINAL_EXPANDED_FULL_TESTS) ||
    exam.privatePaper ||
    exam.datedForm ||
    exam.benchmarkWeek ||
    (exam.adaptive !== false && scoreQuestions(exam, first) < ADAPTIVE_HARD_CUTOFFS.math.correct)
  ) {
    return exam;
  }
  const key = mathHash(moduleRotationKey(exam.seed, exam.mode, exam.adaptive !== false));
  const usePack = version === 2 && key % 3 === 1;
  if (key % 3 !== 0 && !usePack) return exam;

  let slot = math.length - 1;
  for (; slot >= 0; slot--) {
    const question = math[slot]!;
    if (
      question.difficulty === "advanced" &&
      isMathGeometry(question) &&
      !question.id.startsWith("sourced-practice-")
    )
      break;
  }
  if (slot < 0) return exam;
  const matching = (usePack ? PACK_GEOMETRY_QUESTIONS : SOLID_GEOMETRY_QUESTIONS).filter(
    (question) => question.input === math[slot]!.input,
  );
  const replacement = matching[Math.floor(key / 3) % matching.length]!;
  const nextMath = [...math];
  nextMath[slot] = replacement;
  return { ...exam, modules: { ...exam.modules, 4: nextMath } };
}

export function advanceExam(current: ExamState, now = Date.now()): ExamState {
  if (current.stage >= 5) return current;
  const next = current.mode === "rw" && current.stage === 1 ? 5 : current.stage + 1,
    modules = { ...current.modules };
  const buildNextModule = !current.privatePaper && !current.catalogForm;
  const key = moduleRotationKey(current.seed, current.mode, current.adaptive !== false);
  if (next === 1 && buildNextModule) {
    const first = modules[0] ?? [];
    modules[1] = selectModule(
      "rw",
      2,
      readingSeed(current.seed, current.mode, current.contentVersion ?? 1) + 21,
      first.map((q) => (current.realistic ? q.id.split("-pick-").at(-1)! : q.id)),
      current.adaptive === false
        ? "hard"
        : first.length
          ? scoreQuestions(current, first) / first.length
          : 0,
      current.contentVersion ?? 1,
    );
    if (current.variedModules) modules[1] = varyReadingModule(modules[1], key);
    if (current.sourcedPractice)
      modules[1] = applySourcePractice(modules[1], current.seed, current.mode, "rw");
  }
  if (next === 3 && buildNextModule) {
    modules[3] = selectModule("math", 1, current.seed + 321, [], 0, current.contentVersion ?? 1);
    if (current.variedModules && current.contentVersion !== FRESH_EXAM_CONTENT) {
      modules[3] = varyMathModule(modules[3], key, 1, false);
    }
  }
  if (next === 4 && buildNextModule) {
    const first = modules[3] ?? [];
    modules[4] = selectModule(
      "math",
      2,
      mathSeed(current.seed, current.mode, current.contentVersion ?? 1) + 543,
      first.map((q) => (current.realistic ? q.id.split("-pick-").at(-1)! : q.id)),
      current.adaptive === false
        ? "hard"
        : first.length
          ? scoreQuestions(current, first) / first.length
          : 0,
      current.contentVersion ?? 1,
    );
    if (current.variedModules && current.contentVersion !== FRESH_EXAM_CONTENT) {
      modules[4] = varyMathModule(
        modules[4],
        key,
        2,
        current.adaptive === false ||
          scoreQuestions(current, first) >= ADAPTIVE_HARD_CUTOFFS.math.correct,
      );
    }
    if (current.sourcedPractice)
      modules[4] = applySourcePractice(modules[4], current.seed, current.mode, "math");
  }
  const nextExam: ExamState = {
    ...current,
    stage: next,
    questionIndex: 0,
    modules,
    deadline: now + (current.stageSeconds?.[next] ?? STAGES[next]?.seconds ?? 0) * 1000,
    ...(next === 5 ? { submittedAt: new Date(now).toISOString() } : {}),
  };
  const completed =
    next === 4 && current.solidGeometry
      ? applyExamSolidGeometry(nextExam, current.solidGeometry)
      : nextExam;
  if (current.realistic && buildNextModule && completed.modules[next]) {
    completed.modules[next] = realismPass(current.realistic === true ? 1 : current.realistic)(
      completed.modules[next]!,
      completed.modules[next - 1] ?? [],
      current.seed,
      next,
      (next === 1 || next === 4) &&
        (current.adaptive === false ||
          scoreQuestions(current, completed.modules[next - 1] ?? []) >=
            (next === 1 ? ADAPTIVE_HARD_CUTOFFS.rw.correct : ADAPTIVE_HARD_CUTOFFS.math.correct)),
    );
  }
  return completed;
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
      .every((stage) =>
        e.privatePaper && e.stageSeconds
          ? (e.modules[stage]?.length ?? 0) > 0
          : (e.modules[stage]?.length ?? 0) === (stage < 2 ? 27 : 22),
      )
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
