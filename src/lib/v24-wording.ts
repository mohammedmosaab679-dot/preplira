import { ALL_EXAM_QUESTIONS, type ExamQuestion } from "./exam-bank";
import { practiceWording } from "./practice-wording";

// v24 brings the practice wording fixes into exams. Exams show bank questions with their choices
// shuffled, so each fixed choice is matched by its text, not its position. A delivered question whose
// passage or choices differ from the bank's (an exam-only rewrite) keeps its own wording. Ids, answer
// positions and correct answers never change, so sittings are graded exactly as before.

let bank: Map<string, ExamQuestion> | undefined;
const bankQuestion = (id: string) =>
  (bank ??= new Map(ALL_EXAM_QUESTIONS.map((q) => [q.id, q] as const))).get(id);

const sameSet = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && [...a].sort().join("\u0000") === [...b].sort().join("\u0000");

export function examWordingV24(q: ExamQuestion): ExamQuestion {
  if (q.section !== "rw") return q;
  const source = bankQuestion(q.id.split("-pick-").at(-1)!);
  if (!source || source.passage !== q.passage || !sameSet(source.choices, q.choices)) return q;
  const fixed = practiceWording(source);
  if (fixed === source) return q;
  const choices = q.choices.map((choice) => fixed.choices[source.choices.indexOf(choice)]!);
  const key = Number(q.answer);
  if (choices[key] !== q.choices[key] || new Set(choices).size !== choices.length) return q;
  const explanation = fixed.explanation === source.explanation ? q.explanation : fixed.explanation;
  return { ...q, passage: fixed.passage, choices, explanation };
}
