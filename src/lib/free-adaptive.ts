import type { ExamMode } from "./exam-engine";

/**
 * Full-length Adaptive Tests 1–25 are free with a free account, as a taste of Pro. Tests 26 and up,
 * and the section-only adaptive tests, stay in Pro.
 */
export const FREE_ADAPTIVE_TESTS = 25;
/** Tests 26–50 were free until this change; a sitting already started still earns its credits. */
const STARTED_FREE_TESTS = 50;
/** createAdaptiveExam gives numbered adaptive test n the seed n × 104729. */
const ADAPTIVE_SEED_STEP = 104729;

export const isFreeAdaptivePaper = (mode: ExamMode, paper: number) =>
  mode === "full" && Number.isInteger(paper) && paper >= 1 && paper <= FREE_ADAPTIVE_TESTS;

export const isFreeAdaptiveSeed = (mode: ExamMode, seed: number) =>
  mode === "full" &&
  seed > 0 &&
  seed % ADAPTIVE_SEED_STEP === 0 &&
  seed / ADAPTIVE_SEED_STEP <= STARTED_FREE_TESTS;
