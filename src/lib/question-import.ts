import { z } from "zod";
import type { ExamQuestion } from "./exam-bank";

const importedQuestionSchema = z
  .object({
    id: z.string().min(1).max(100),
    section: z.enum(["rw", "math"]),
    skill: z.string().min(1).max(100),
    passage: z.string().max(10000),
    prompt: z.string().min(1).max(2000),
    choices: z.array(z.string().max(1500)).max(4),
    answer: z.string().min(1).max(100),
    explanation: z.string().min(1).max(5000),
    difficulty: z.enum(["foundation", "standard", "advanced"]),
    input: z.enum(["choice", "number"]),
  })
  .superRefine((question, context) => {
    if (
      question.input === "choice" &&
      (question.choices.length !== 4 || !/^[0-3]$/.test(question.answer))
    )
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Multiple choice questions need four options and an answer from 0 to 3.",
      });
    if (
      question.input === "number" &&
      (question.section !== "math" ||
        !/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:\/-?\d+(?:\.\d+)?)?$/.test(question.answer))
    )
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Numeric answers must be Math questions with a number or fraction.",
      });
  });
const bundleSchema = z.object({
  source: z.string().trim().min(1).max(100),
  questions: z.array(importedQuestionSchema).min(1).max(200),
});
export type ImportedQuestion = ExamQuestion & { sourceName: string };
export function parseQuestionImport(text: string): ImportedQuestion[] {
  if (text.length > 1024 * 1024) throw new Error("Choose a JSON question pack smaller than 1 MB.");
  const bundle = bundleSchema.parse(JSON.parse(text));
  if (new Set(bundle.questions.map((question) => question.id)).size !== bundle.questions.length)
    throw new Error("Each imported question needs a unique ID.");
  return bundle.questions.map((question) => ({
    ...question,
    id: `import:${question.id}`,
    sourceName: bundle.source,
  }));
}
export const IMPORT_EXAMPLE = JSON.stringify(
  {
    source: "My original SAT questions",
    questions: [
      {
        id: "math-001",
        section: "math",
        skill: "Linear equations",
        passage: "",
        prompt: "If 2x + 3 = 11, what is x?",
        choices: ["2", "3", "4", "5"],
        answer: "2",
        explanation: "Subtract 3, then divide by 2: x = 4.",
        difficulty: "foundation",
        input: "choice",
      },
    ],
  },
  null,
  2,
);
