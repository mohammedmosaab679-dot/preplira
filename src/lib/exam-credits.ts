import {
  advanceExam,
  createExam,
  examQuestions,
  scoreQuestions,
  type ExamMode,
} from "./exam-engine";
export const EXAM_CREDITS_PER_CORRECT = 1;
export function examCreditLimit(mode: ExamMode) {
  return mode === "full" ? 75 : 40;
}
export function gradeCreditExam(input: {
  mode: ExamMode;
  seed: number;
  adaptive: boolean;
  answers: Record<string, string>;
  questionIds: string[];
}) {
  let exam = createExam(input.mode, 0, input.adaptive, input.seed);
  exam.answers = input.answers;
  while (exam.stage < 5) exam = advanceExam(exam, 0);
  const questions = examQuestions(exam);
  if (
    input.questionIds.length !== questions.length ||
    new Set(input.questionIds).size !== questions.length ||
    questions.some((q) => !input.questionIds.includes(q.id))
  )
    throw new Error("This exam paper could not be verified.");
  const correct = scoreQuestions(exam, questions);
  return {
    correct,
    total: questions.length,
    points: Math.min(examCreditLimit(input.mode), correct * EXAM_CREDITS_PER_CORRECT),
  };
}
