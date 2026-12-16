import type { ExamQuestion } from "./exam-bank";
import { V27_A_ENGLISH } from "./v27-english-a";
import { V27_B_ENGLISH } from "./v27-english-b";
import { V27_C_ENGLISH } from "./v27-english-c";
import { V27_DATA_ENGLISH } from "./v27-english-data";

/**
 * Realism v27 English: new original rows for the v27 pool only (it adds to the v26 pool). Older versions
 * never see them, so every released version still regenerates exactly.
 */
export const V27_ENGLISH: ExamQuestion[] = [
  ...V27_A_ENGLISH,
  ...V27_B_ENGLISH,
  ...V27_C_ENGLISH,
  ...V27_DATA_ENGLISH,
];
