import { practiceWording } from "./practice-wording";
import { isCorrect, type ExamQuestion, type ExamSection } from "./exam-bank";
import { uncertainAnswer } from "./confidence";
import { examConfidence, examQuestions, type ExamState } from "./exam-engine";
import { getPracticeQuestion, practicePromptKey, subjectPracticeBank } from "./practice-bank";
import { progressStorageKey, readHistory } from "./study-history";
import { readLabValue, writeLabValue } from "./training";

export const REDO_DELAY = 3 * 24 * 60 * 60 * 1000;
const REDO_KEY = "sel:smart-redo:v1";

type Skill = {
  section: ExamSection;
  name: string;
  flagged: number;
  total: number;
  confidentMisses: number;
};
type RedoScore = { correct: number; total: number; at: number };
export type RedoPlan = {
  examId: string;
  skills: string[];
  drills: [string[], string[]];
  first?: RedoScore;
  followUp?: RedoScore;
};

function skillName(skill: string) {
  if (/^standard english/i.test(skill)) return "Standard English Conventions";
  if (/^geometry\b/i.test(skill)) return "Geometry and Trigonometry";
  if (/^problem.solving\b/i.test(skill)) return "Problem-Solving and Data Analysis";
  return skill;
}

export function redoPriorities(exam: ExamState) {
  const skills = new Map<string, Skill>();
  for (const question of examQuestions(exam)) {
    const name = skillName(question.skill);
    const key = question.section + ":" + name;
    const skill = skills.get(key) ?? {
      section: question.section,
      name,
      flagged: 0,
      total: 0,
      confidentMisses: 0,
    };
    skill.total++;
    const answer = exam.answers[question.id];
    const correct = isCorrect(question, answer);
    const confidence = examConfidence(exam, question.id);
    if (!correct || uncertainAnswer(confidence)) skill.flagged++;
    if (!correct && answer?.trim() && confidence === "sure") skill.confidentMisses++;
    skills.set(key, skill);
  }
  return [...skills.values()]
    .filter((skill) => skill.flagged > 0)
    .sort(
      (a, b) =>
        b.flagged - a.flagged ||
        b.confidentMisses - a.confidentMisses ||
        b.flagged / b.total - a.flagged / a.total,
    )
    .slice(0, 2);
}

export function makeRedoPlan(exam: ExamState, userId?: string): RedoPlan | undefined {
  const skills = redoPriorities(exam);
  const excluded = new Set(examQuestions(exam).map(practicePromptKey));
  const previouslySeen = new Set(
    readHistory(userId).flatMap((attempt) =>
      attempt.items.flatMap((item) =>
        item.examDetail?.prompt && typeof item.examDetail.passage === "string"
          ? [practicePromptKey(item.examDetail)]
          : [],
      ),
    ),
  );
  const drills: [string[], string[]] = [[], []];
  const pools = skills.map((skill) => {
    const candidates = subjectPracticeBank(skill.section).questions.filter(
      (question) =>
        skillName(question.skill) === skill.name && !excluded.has(practicePromptKey(question)),
    );
    const offset = (Date.parse(exam.startedAt) || 0) % Math.max(1, candidates.length);
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].sort(
      (a, b) =>
        Number(previouslySeen.has(practicePromptKey(a))) -
        Number(previouslySeen.has(practicePromptKey(b))),
    );
  });

  for (const drill of drills) {
    while (drill.length < 5) {
      let found = false;
      for (const pool of pools) {
        let question = pool.shift();
        while (question && excluded.has(practicePromptKey(question))) question = pool.shift();
        if (!question) continue;
        drill.push(question.id);
        excluded.add(practicePromptKey(question));
        found = true;
        if (drill.length === 5) break;
      }
      if (!found) break;
    }
  }
  return drills[0].length
    ? { examId: exam.startedAt, skills: skills.map((skill) => skill.name), drills }
    : undefined;
}

export function redoQuestions(plan: RedoPlan, followUp: boolean): ExamQuestion[] {
  return plan.drills[Number(followUp)]!.flatMap((id) => {
    const question = getPracticeQuestion(id);
    return question ? [practiceWording(question)] : [];
  });
}

export function readRedoPlans(userId?: string) {
  const plans = readLabValue<RedoPlan[]>(progressStorageKey(REDO_KEY, userId), []);
  return Array.isArray(plans) ? plans : [];
}

export function saveRedoPlan(plan: RedoPlan, userId?: string) {
  const plans = readRedoPlans(userId);
  return writeLabValue(
    progressStorageKey(REDO_KEY, userId),
    [plan, ...plans.filter((other) => other.examId !== plan.examId)].slice(0, 20),
  );
}
