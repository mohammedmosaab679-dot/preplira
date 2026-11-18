import pack from "virtual:preplira-private-pack";
import type { ExamQuestion } from "./exam-bank";
import { isMathGeometry, mathFormNumber } from "./varied-math";

const packetIds = new Set(pack.papers.find(({ id }) => id === "hard")?.pool ?? []);
export const PRIVATE_MATH_PACKET = pack.questions.filter(
  (question) => packetIds.has(question.id) && question.answer,
);

export function rotatePrivateHardMath(
  questions: ExamQuestion[],
  seed: number,
  taken: Set<string>,
): ExamQuestion[] {
  const form = mathFormNumber(seed);
  if (!PRIVATE_MATH_PACKET.length || form % 4 > 1) return questions;

  // Only the local preview exposes the packet. Keep the module's difficulty and geometry mix.
  const index = (Math.floor(form / 4) * 2 + (form % 4)) % PRIVATE_MATH_PACKET.length;
  const candidate = PRIVATE_MATH_PACKET[index]!;
  if (taken.has(candidate.id)) return questions;
  const matchingSlots = questions.flatMap((question, slot) =>
    question.difficulty === "advanced" && isMathGeometry(question) === isMathGeometry(candidate)
      ? [slot]
      : [],
  );
  const sameInput = matchingSlots.filter((slot) => questions[slot]!.input === candidate.input);
  const numericCount = questions.filter((question) => question.input === "number").length;
  const eligible = sameInput.length
    ? sameInput
    : candidate.input === "number" || numericCount > 4
      ? matchingSlots
      : [];
  const replaceAt = eligible[index % eligible.length];
  if (replaceAt === undefined) return questions;
  return questions.map((question, slot) => (slot === replaceAt ? candidate : question));
}

const notes = pack.questions.filter(
  (question) =>
    question.section === "rw" && question.skill === "Rhetorical Synthesis" && question.answer,
);

export function rotatePrivateStudentNotes(
  questions: ExamQuestion[],
  paper: number,
  moduleNumber: 1 | 2,
  taken: Set<string>,
): ExamQuestion[] {
  if (!notes.length) return questions;
  const start = (2 * paper + moduleNumber - 1) % notes.length;
  const candidate = notes
    .slice(start)
    .concat(notes.slice(0, start))
    .find((q) => !taken.has(q.id));
  if (!candidate) return questions;
  return [questions[0]!, candidate, questions[2]!];
}
