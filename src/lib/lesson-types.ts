export type LessonQuestion = {
  passage: string;
  question: string;
  options: { text: string; why: string }[];
  answer: number;
  hint: string;
  table?: { caption: string; columns: string[]; rows: string[][] };
};
export type TeachingStep = [heading: string, explanation: string];
export type WorkedExample = {
  title: string;
  problem: LessonQuestion;
  steps: TeachingStep[];
  takeaway: string;
};
export type LessonContent = {
  target: string;
  recognize: string;
  sections: { heading: string; body: string; example: string }[];
  method: TeachingStep[];
  reference: [pattern: string, rule: string, example: string][];
  traps: TeachingStep[];
  worked: WorkedExample[];
  checks: LessonQuestion[];
  checklist: string[];
  ruleLab?: boolean;
};
export const q = (
  passage: string,
  question: string,
  options: [string, string][],
  answer: number,
  hint: string,
): LessonQuestion => ({
  passage,
  question,
  options: options.map(([text, why]) => ({ text, why })),
  answer,
  hint,
});
export const w = (
  title: string,
  problem: LessonQuestion,
  steps: TeachingStep[],
  takeaway: string,
): WorkedExample => ({ title, problem, steps, takeaway });
