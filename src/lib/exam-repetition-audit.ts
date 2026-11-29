import type { ExamQuestion } from "./exam-bank";
import { mathShapeKey } from "./math-shapes";
import { practicePromptKey, practiceFamily } from "./practice-variety";

/** Skill categories should recur. Measure repeated questions and templates separately from that coverage. */
export function auditExamRepetition(papers: ExamQuestion[][]) {
  const exact = papers.map((qs) => new Set(qs.map(practicePromptKey)));
  const shapes = papers.map(
    (qs) => new Set(qs.map((q) => (q.section === "math" ? mathShapeKey(q) : practiceFamily(q)))),
  );
  let maxSharedQuestions = 0,
    maxSharedStructures = 0,
    sharedQuestions = 0,
    sharedStructures = 0,
    pairs = 0;
  for (let i = 0; i < papers.length; i++)
    for (let j = i + 1; j < papers.length; j++) {
      const shared = [...exact[i]!].filter((key) => exact[j]!.has(key)).length;
      const structure = [...shapes[i]!].filter((key) => shapes[j]!.has(key)).length;
      maxSharedQuestions = Math.max(maxSharedQuestions, shared);
      maxSharedStructures = Math.max(maxSharedStructures, structure);
      sharedQuestions += shared;
      sharedStructures += structure;
      pairs++;
    }
  return {
    papers: papers.length,
    withinPaperDuplicates: papers.reduce((n, qs, i) => n + qs.length - exact[i]!.size, 0),
    maxSharedQuestions,
    maxSharedStructures,
    meanSharedQuestions: pairs ? sharedQuestions / pairs : 0,
    meanSharedStructures: pairs ? sharedStructures / pairs : 0,
    distinctTypeSequences: new Set(papers.map((qs) => qs.map((q) => q.skill).join("|"))).size,
  };
}
