import type { ExamQuestion } from "./exam-bank";
import type { SkillResult } from "./class-skill-report";

export type LiveSubject = "math" | "rw" | "mixed";
export const LIVE_ROUNDS = 8;
export const LIVE_ANSWER_SECONDS = 30;
export const LIVE_ROUND_SECONDS = 35;

export type LiveState = {
  code: string;
  phase: "lobby" | "countdown" | "question" | "reveal" | "finished";
  seconds: number;
  round: number;
  question?: Omit<ExamQuestion, "answer" | "acceptedAnswers" | "explanation">;
  correctAnswer?: string;
  answered: boolean;
  players: { name: string; score: number }[];
  skillReport?: SkillResult[];
  reviewedQuestionIds?: string[];
};
