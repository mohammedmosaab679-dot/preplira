import {
  advanceExam,
  createExam,
  examQuestions,
  scoreQuestions,
  type ExamMode,
} from "./exam-engine";
import {
  CURRENT_EXAM_CONTENT,
  BASE_EXAM_CONTENT,
  WORD_CHOICE_DYNAMIC_CONTENT,
  WORD_CHOICE_NUMBERED_CONTENT,
  PACKET_NUMBERED_CONTENT,
  PACKET_DYNAMIC_CONTENT,
  DYNAMIC_EXAM_CONTENT,
  LEGACY_DYNAMIC_EXAM_CONTENT,
  REVIEWED_FREE_EXAM_CONTENT,
  FRESH_EXAM_CONTENT,
  LEGACY_FRESH_EXAM_CONTENT,
  REVISED_NUMBERED_CONTENT,
  REVISED_DYNAMIC_CONTENT,
} from "./exam-bank";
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
  const ids = new Set(input.questionIds);
  const exams = (
    [
      FRESH_EXAM_CONTENT,
      LEGACY_FRESH_EXAM_CONTENT,
      REVISED_NUMBERED_CONTENT,
      REVISED_DYNAMIC_CONTENT,
      DYNAMIC_EXAM_CONTENT,
      LEGACY_DYNAMIC_EXAM_CONTENT,
      REVIEWED_FREE_EXAM_CONTENT,
      CURRENT_EXAM_CONTENT,
      BASE_EXAM_CONTENT,
      WORD_CHOICE_DYNAMIC_CONTENT,
      WORD_CHOICE_NUMBERED_CONTENT,
      PACKET_NUMBERED_CONTENT,
      PACKET_DYNAMIC_CONTENT,
      9,
      8,
      7,
      6,
      5,
      4,
      3,
      2,
      1,
    ] as const
  ).map((version) => {
    let exam = createExam(input.mode, 0, input.adaptive, input.seed, version);
    exam.answers = input.answers;
    while (exam.stage < 5) exam = advanceExam(exam, 0);
    return { exam, questions: examQuestions(exam) };
  });
  const match = exams.find(
    ({ questions }) =>
      questions.length === input.questionIds.length &&
      ids.size === questions.length &&
      questions.every((q) => ids.has(q.id)),
  );
  if (!match) throw new Error("This exam paper could not be verified.");
  const { exam, questions } = match;
  const correct = scoreQuestions(exam, questions);
  return {
    correct,
    total: questions.length,
    points: Math.min(examCreditLimit(input.mode), correct * EXAM_CREDITS_PER_CORRECT),
  };
}
