import pack from "virtual:preplira-private-pack";
import type { ExamQuestion } from "./exam-bank";
import { ORIGINAL_HARD_MATH } from "./original-hard-math";
import { mathFormNumber } from "./varied-math";

// Imported packets exist only in the private local preview; public builds use original questions.
const privatePacket = pack.mathPacket ?? [];
export const HARD_MATH_PACKET = privatePacket.length ? privatePacket : ORIGINAL_HARD_MATH;
const packetById = new Map(HARD_MATH_PACKET.map((item) => [item.id, item]));

export function textForSavedPacketQuestion(question: ExamQuestion): ExamQuestion | undefined {
  if (!question.artwork?.startsWith("/math-packet/")) return question;
  const id = question.id.match(/[a-z]+-hard-math-\d+$/)?.[0];
  const item = id && packetById.get(id);
  return item ? { ...item, id: question.id } : undefined;
}

function packetTopic(question: ExamQuestion) {
  if (
    /-(?:discriminant-threshold|tangent|line-parabola|root-symmetry|other-root)-/.test(question.id)
  )
    return "quadratic";
  if (/-(?:line-intersection|line-slopes|scaled-expression|region-peak)-/.test(question.id))
    return "linear";
  return "";
}

export function addExactMathPacket(
  questions: ExamQuestion[],
  seed: number,
  route: number | "hard",
) {
  if (route !== "hard" && route < 20 / 22) return questions;

  const form = mathFormNumber(seed);
  const pool = HARD_MATH_PACKET.filter((_, index) => index % 2 === form % 2);
  const byFormat = [...questions];
  const slots = questions.flatMap((q, index) => (q.id.includes("-packet-") ? [index] : []));
  const topics = questions.map(packetTopic);
  const replacements = questions
    .map((_, index) => index)
    .filter((index) => {
      const question = questions[index]!;
      return (
        !slots.includes(index) &&
        !question.figure &&
        question.difficulty === "advanced" &&
        !question.id.includes("-step-reviewed") &&
        (!/geometry/i.test(question.skill) || !question.id.startsWith("module-two-"))
      );
    });
  const repeated = replacements.filter(
    (index) => topics[index] && topics.filter((topic) => topic === topics[index]).length > 1,
  );
  const choices = repeated.length ? repeated : replacements;
  if (slots.length < 2) {
    const next =
      choices[form % choices.length] ?? questions.findIndex((_, i) => !slots.includes(i));
    slots.push(next);
  }

  const used = new Set<string>();
  for (const [offset, slot] of slots.slice(0, 2).entries()) {
    const current = questions[slot]!;
    const start = (Math.floor(form / 2) * 5 + offset * 29) % pool.length;
    const ordered = pool
      .slice(start)
      .concat(pool.slice(0, start))
      .filter((q) => !used.has(q.id));
    const match =
      ordered.find((q) => q.skill === current.skill && q.input === current.input) ??
      ordered.find((q) => q.input === current.input)!;
    used.add(match.id);
    byFormat[slot] = {
      ...match,
      id: current.id.split("-packet-")[0] + "-packet-" + match.id,
    };
  }
  return byFormat;
}
