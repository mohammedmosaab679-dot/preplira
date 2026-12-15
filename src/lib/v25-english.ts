import type { ExamQuestion } from "./exam-bank";
import { V25_LONG_ENGLISH } from "./v25-english-long";
import { V25_LONG2_ENGLISH } from "./v25-english-long2";

/**
 * Realism v25 English: new original rows for the v25 pool only. Older versions never see them, so
 * every released version still regenerates exactly. Rows are listed in `v25-english-long.ts`.
 */
export const V25_ENGLISH: ExamQuestion[] = [...V25_LONG_ENGLISH, ...V25_LONG2_ENGLISH];
