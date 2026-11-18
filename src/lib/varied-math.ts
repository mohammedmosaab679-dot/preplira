import type { ExamQuestion } from "./exam-bank";

export const mathFamilyId = (id: string) => id.replace(/-\d+$/, "");

export function isMathGeometry(question: ExamQuestion) {
  return /geometry|trigonometry/i.test(question.skill);
}

export function mathHash(n: number) {
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return (n ^ (n >>> 16)) >>> 0;
}

// The offset is smaller than the numbered-paper seed stride for both Math modules.
export const mathFormNumber = (seed: number) => Math.floor(Math.abs(seed) / 104729);

export function mathGeometryCount(seed: number, moduleNumber: 1 | 2) {
  return moduleNumber + (mathHash(mathFormNumber(seed)) % 2);
}

export function groupMathQuestions(questions: ExamQuestion[]) {
  const groups = new Map<string, ExamQuestion[]>();
  for (const question of questions) {
    const key = mathFamilyId(question.id);
    const group = groups.get(key);
    if (group) group.push(question);
    else groups.set(key, [question]);
  }
  return [...groups.values()];
}

function versionedMathQuestion(
  questions: ExamQuestion[],
  seed: number,
  taken: Set<string>,
  input?: ExamQuestion["input"],
) {
  // Each paper has two adjacent variants available if both modules draw from the same family.
  const family = mathFamilyId(questions[0]!.id);
  const offset = [...family].reduce((hash, c) => Math.imul(31, hash) + c.charCodeAt(0), 0);
  const index = (mathHash(offset) + 2 * mathFormNumber(seed)) % questions.length;
  const variants = questions.slice(index).concat(questions.slice(0, index));
  const preferred = variants.slice(0, 2).find((q) => q.input === input && !taken.has(q.id));
  return preferred ?? variants.find((q) => !taken.has(q.id))!;
}

export function mathPaperQuestions(
  groups: ExamQuestion[][],
  seed: number,
  taken: Set<string>,
  fixedGroup?: ExamQuestion[],
) {
  const result = groups.map((group) => versionedMathQuestion(group, seed, taken));
  let numeric = result.filter((question) => question.input === "number").length;
  for (let index = 0; index < result.length && numeric < 4; index++) {
    if (result[index]!.input === "number" || groups[index] === fixedGroup) continue;
    const variant = versionedMathQuestion(groups[index]!, seed, taken, "number");
    if (variant.input === "number") {
      result[index] = variant;
      numeric++;
    }
  }
  return result;
}
