import { isCorrect, type ExamQuestion, type ExamSection } from "./exam-bank";
import {
  getPracticeQuestion,
  practicePromptKey,
  practiceSkill,
  subjectPracticeBank,
} from "./practice-bank";

export type SkillResult = { section: ExamSection; skill: string; correct: number; total: number };
const assignmentMarker = "Preplira skill drill v1\n";
const responseMarker = "Preplira drill answers v1\n";

export function summarizeClassSkills(
  questions: ExamQuestion[],
  responses: Record<string, { correct: boolean } | undefined>[],
  responseKey: (question: ExamQuestion, index: number) => string = (_, index) => String(index),
) {
  const skills = new Map<string, SkillResult>();
  questions.forEach((question, index) => {
    const skill = practiceSkill(question.skill);
    const key = question.section + ":" + skill;
    const result = skills.get(key) ?? { section: question.section, skill, correct: 0, total: 0 };
    responses.forEach((response) => {
      const answer = response[responseKey(question, index)];
      if (!answer) return;
      result.total++;
      result.correct += Number(answer.correct);
    });
    if (result.total) skills.set(key, result);
  });
  return [...skills.values()].sort(
    (a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total,
  );
}

export function classDrillQuestions(
  skill: SkillResult,
  seed: string,
  exclude: ExamQuestion[] = [],
) {
  const seen = new Set(exclude.map(practicePromptKey));
  const bank = subjectPracticeBank(skill.section).questions.filter(
    (question) =>
      practiceSkill(question.skill) === skill.skill && !seen.has(practicePromptKey(question)),
  );
  const offset =
    [...seed].reduce((value, char) => (Math.imul(value, 31) + char.charCodeAt(0)) >>> 0, 0) %
    Math.max(1, bank.length);
  return [...bank.slice(offset), ...bank.slice(0, offset)].slice(0, 5);
}

export function classDrillInstructions(questions: ExamQuestion[]) {
  return assignmentMarker + JSON.stringify(questions.map((question) => question.id));
}

export function readClassDrill(instructions: string) {
  if (!instructions.startsWith(assignmentMarker)) return [];
  try {
    const ids: unknown = JSON.parse(instructions.slice(assignmentMarker.length));
    if (!Array.isArray(ids) || ids.length < 1 || ids.length > 5 || new Set(ids).size !== ids.length)
      return [];
    const questions = ids.map((id) =>
      typeof id === "string" ? getPracticeQuestion(id) : undefined,
    );
    return questions.every((question) => question !== undefined) ? questions : [];
  } catch {
    return [];
  }
}

export function classDrillResponse(answers: string[]) {
  return responseMarker + JSON.stringify(answers);
}

export function classDrillResults(questions: ExamQuestion[], body: string) {
  if (!body.startsWith(responseMarker)) return undefined;
  try {
    const answers: unknown = JSON.parse(body.slice(responseMarker.length));
    if (
      !Array.isArray(answers) ||
      answers.length !== questions.length ||
      answers.some((answer) => typeof answer !== "string" || answer.length > 32)
    )
      return undefined;
    return Object.fromEntries(
      questions.map((question, index) => [
        question.id,
        { correct: isCorrect(question, answers[index]) },
      ]),
    );
  } catch {
    return undefined;
  }
}

export function classDrillResponseLabel(questions: ExamQuestion[], body: string) {
  const results = classDrillResults(questions, body);
  return results
    ? Object.values(results).filter((result) => result.correct).length +
        "/" +
        questions.length +
        " correct on the follow-up drill."
    : body;
}
