import type { ExamQuestion } from "./exam-bank";

/**
 * Practice-only wording fixes. The shared subject–verb agreement questions end every sentence with a
 * fixed phrase ("reveals during the exhibition"), which leaves some keyed sentences incomplete. Exam
 * versions must regenerate exactly as students saw them, so those rows stay as they are and daily
 * training and the practice bank use a complete ending for each verb instead.
 */
const AGREEMENT_ENDINGS = [
  "on display in the museum",
  "published its findings in the latest report",
  "displayed in the museum",
  "a practical approach to the problem",
  "at the annual conference",
  "listed in the latest report",
  "where the caravans once stopped",
  "years of clinical testing",
  "to the museum’s permanent collection",
  "unchanged from year to year",
  "three species found only on the island",
  "widely from region to region",
  "across the valley at dusk",
  "how trading towns shifted over time",
  "from the eighteenth century",
  "in the latest report",
];

const fixed = new WeakMap<ExamQuestion, ExamQuestion>();

/** The same input always gives the same object, so ids resolve to the question the bank holds. */
export function practiceWording(question: ExamQuestion): ExamQuestion {
  const known = fixed.get(question);
  if (known) return known;
  const result = reword(question);
  fixed.set(question, result);
  fixed.set(result, result);
  return result;
}

function reword(question: ExamQuestion): ExamQuestion {
  const index = /^rw-agreement-(\d+)$/.exec(question.id)?.[1];
  const ending = index === undefined ? undefined : AGREEMENT_ENDINGS[Number(index)];
  if (!ending) return question;
  const passage = question.passage.replace(/___ [^_]*\.$/, `___ ${ending}.`);
  return passage === question.passage ? question : { ...question, passage };
}
