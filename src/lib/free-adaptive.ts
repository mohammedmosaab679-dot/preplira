import type { ExamMode } from "./exam-engine";

/**
 * Full-length Adaptive Tests 1–50 are free with a free account, as a taste of Pro. Tests 51 and up,
 * and the section-only adaptive tests, stay in Pro.
 */
export const FREE_ADAPTIVE_TESTS = 50;
/** createAdaptiveExam gives numbered adaptive test n the seed n × 104729. */
const ADAPTIVE_SEED_STEP = 104729;

export const isFreeAdaptivePaper = (mode: ExamMode, paper: number) =>
  mode === "full" && Number.isInteger(paper) && paper >= 1 && paper <= FREE_ADAPTIVE_TESTS;

export const isFreeAdaptiveSeed = (mode: ExamMode, seed: number) =>
  seed % ADAPTIVE_SEED_STEP === 0 && isFreeAdaptivePaper(mode, seed / ADAPTIVE_SEED_STEP);
