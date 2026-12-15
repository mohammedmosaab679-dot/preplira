import type { ExamQuestion } from "./exam-bank";
import { V26_A_ENGLISH } from "./v26-english-a";
import { V26_B_ENGLISH } from "./v26-english-b";
import { V26_C_ENGLISH } from "./v26-english-c";

/**
 * Realism v26 English: new original rows for the v26 pool only (it adds to the v25 pool). Older versions
 * never see them, so every released version still regenerates exactly.
 */
export const V26_ENGLISH: ExamQuestion[] = [...V26_A_ENGLISH, ...V26_B_ENGLISH, ...V26_C_ENGLISH];
