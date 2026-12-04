import { GRAMMAR_LESSONS } from "./lesson-grammar";
import { READING_LESSONS } from "./lesson-reading";
import { EXPRESSION_LESSONS } from "./lesson-expression";
import { MATH_LESSONS } from "./lesson-math";
import type { LessonContent } from "./lesson-types";
export type { LessonContent, LessonQuestion, WorkedExample } from "./lesson-types";

export const LESSON_CONTENT: Record<string, LessonContent> = {
  ...GRAMMAR_LESSONS,
  ...READING_LESSONS,
  ...EXPRESSION_LESSONS,
  ...MATH_LESSONS,
};
