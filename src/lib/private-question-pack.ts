import pack from "virtual:preplira-private-pack";
import type { ExamQuestion } from "./exam-bank";
import { createExam, STAGES, type ExamMode, type ExamState } from "./exam-engine";

type Paper = {
  id: string;
  title: string;
  mode: ExamMode;
  /** The exam combines modules from different source papers. */
  assembled?: boolean;
  modules?: Record<string, string[]>;
  pool?: string[];
};
export type PrivateQuestionPack = {
  questions: ExamQuestion[];
  papers: Paper[];
};

export const PRIVATE_QUESTIONS = pack.questions;
const byId = new Map(PRIVATE_QUESTIONS.map((q) => [q.id, q]));

function scoredQuestion(id: string) {
  const q = byId.get(id);
  return q?.answer ? q : undefined;
}

function stagesFor(mode: ExamMode): number[] {
  return mode === "full" ? [0, 1, 3, 4] : mode === "math" ? [3, 4] : [0, 1];
}

export const PRIVATE_PAPERS = pack.papers.filter(({ mode, modules, pool }) => {
  const stages = stagesFor(mode);
  if (modules)
    return stages.every(
      (stage) =>
        modules[stage]?.length === STAGES[stage]!.count && modules[stage]!.every(scoredQuestion),
    );
  return (
    (pool?.filter(scoredQuestion).length ?? 0) >=
    stages.reduce((sum, stage) => sum + STAGES[stage]!.count, 0)
  );
});

const monthAndYear =
  /\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}\b/i;

export const PRIVATE_FULL_PAPERS = PRIVATE_PAPERS.filter(
  (paper) => paper.mode === "full" && paper.modules,
).map((paper, index) => {
  // Use only a date and form identifier from legacy titles. Source names stay in the pack.
  const date = paper.title.match(monthAndYear)?.[0];
  const assembled = paper.assembled ?? /\b(?:assembled|mixed)\b|\+/.test(paper.title.toLowerCase());
  const form = paper.title.match(/\bForm ([a-z]|\d+)\b/i)?.[1]?.toUpperCase();
  const practice = paper.title.match(/\b(?:assembled practice|paper|set) (\d+)\b/i)?.[1];
  const number = index + 1;
  const label = assembled
    ? `${date ? "Paper" : "Practice Paper"} ${practice ?? number}`
    : form
      ? `Form ${form}`
      : `Practice Paper ${number}`;
  return { ...paper, title: date ? `${date} · ${label}` : label, assembled };
});

export function createPrivateExam(paper: Paper, now = Date.now()): ExamState {
  const { mode, title } = paper;
  const stages = stagesFor(mode);
  const pool = (paper.pool ?? []).map(scoredQuestion).filter((question) => question !== undefined);
  // Move through the full packet across attempts while preserving the authored paper order.
  const offset = now % (pool.length || 1);
  const rotated = [...pool.slice(offset), ...pool.slice(0, offset)];
  let next = 0;
  const modules = Object.fromEntries(
    stages.map((stage) => {
      if (paper.modules) return [stage, paper.modules[stage]!.map((id) => scoredQuestion(id)!)];
      const count = STAGES[stage]!.count;
      const questions = rotated.slice(next, next + count);
      next += count;
      return [stage, questions];
    }),
  );
  return { ...createExam(mode, now, false), modules, privatePaper: title };
}
