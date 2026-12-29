import { z } from "zod";
import { imageSchema } from "@/lib/question-assistant";
import { AI_EXAMS, AI_HELP_MODES } from "./profile";

/** What the ACT, AP and EST AI tools accept from the browser and from the model. */
const target = { exam: z.enum(AI_EXAMS), subject: z.string().trim().min(1).max(60) };

export const examChatRequest = z.object({
  ...target,
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2400),
      }),
    )
    .min(1)
    .max(10)
    .refine((messages) => messages.at(-1)?.role === "user"),
});

export const examHelpRequest = z
  .object({
    ...target,
    mode: z.enum(AI_HELP_MODES),
    question: z.string().trim().max(4000),
    work: z.string().trim().max(2500),
    image: imageSchema.optional(),
  })
  .refine(
    (input) =>
      Boolean(input.image || input.question) &&
      (input.mode !== "check" || Boolean(input.image || input.work)),
  );

export const examHelpReply = z.discriminatedUnion("status", [
  z.object({ status: z.literal("clarify"), message: z.string().trim().min(1).max(400) }),
  z.object({
    status: z.literal("ready"),
    skill: z.string().trim().min(1).max(80),
    steps: z.array(z.string().trim().min(1).max(900)).min(1).max(8),
    takeaway: z.string().trim().min(1).max(400),
    answer: z.string().trim().min(1).max(400).optional(),
    entries: z.array(z.string().trim().min(1).max(170)).max(8).optional(),
    readout: z.string().trim().max(400).optional(),
  }),
]);
export type ExamHelpReply = z.infer<typeof examHelpReply>;

export const missedQuestion = z.object({
  skill: z.string().trim().max(80),
  passage: z.string().trim().max(4000),
  question: z.string().trim().min(3).max(1500),
  choices: z.array(z.string().trim().min(1).max(600)).min(4).max(5),
  /** −1 when the student skipped it. */
  picked: z.number().int().min(-1).max(4),
  answer: z.number().int().min(0).max(4),
});
export type MissedQuestion = z.infer<typeof missedQuestion>;

export const examDrillRequest = z
  .object({ ...target, missed: missedQuestion, count: z.number().int().min(2).max(5) })
  .refine(({ missed }) => missed.answer < missed.choices.length && missed.picked !== missed.answer);

export type ExamDrillQuestion = {
  passage: string;
  question: string;
  choices: string[];
  answer: number;
  explanation: string;
};

/** Keeps only questions that can be marked: the right number of different choices and one key. */
export function usableQuestions(raw: unknown, choices: number): ExamDrillQuestion[] {
  const item = z.object({
    passage: z.string().trim().max(4000).nullish(),
    question: z.string().trim().min(5).max(1500),
    choices: z.array(z.string().trim().min(1).max(600)).length(choices),
    answer: z
      .number()
      .int()
      .min(0)
      .max(choices - 1),
    explanation: z.string().trim().min(5).max(1500),
  });
  return (Array.isArray(raw) ? raw : []).flatMap((value: unknown) => {
    const parsed = item.safeParse(value);
    if (!parsed.success) return [];
    const distinct = new Set(parsed.data.choices.map((c) => c.toLowerCase().replace(/\s+/g, " ")));
    return distinct.size === choices
      ? [{ ...parsed.data, passage: parsed.data.passage ?? "" }]
      : [];
  });
}

const skillResult = z.object({
  skill: z.string().trim().max(80),
  correct: z.number().int().min(0).max(5000),
  total: z.number().int().min(1).max(5000),
});
const missSummary = z.object({
  skill: z.string().trim().max(80),
  question: z.string().trim().max(400),
  picked: z.string().trim().max(300),
  correct: z.string().trim().max(300),
});
export const examPlanRequest = z.object({
  ...target,
  skills: z.array(skillResult).min(1).max(12),
  missed: z.array(missSummary).max(20),
  notes: z.string().trim().max(1000),
  daysUntilTest: z.number().int().min(1).max(180),
});
export const examPlanReply = z.object({
  summary: z.string().trim().min(1).max(900),
  weakest: z
    .array(
      z.object({
        skill: z.string().trim().min(1).max(120),
        why: z.string().trim().min(1).max(600),
        fix: z.string().trim().min(1).max(600),
      }),
    )
    .max(5),
  days: z
    .array(
      z.object({
        day: z.number().int().min(1).max(60),
        focus: z.string().trim().min(1).max(200),
        tasks: z.array(z.string().trim().min(1).max(500)).min(1).max(6),
      }),
    )
    .min(1)
    .max(14),
});
export type ExamPlan = z.infer<typeof examPlanReply>;

export const examCheckRequest = z.object({
  ...target,
  items: z
    .array(missSummary.extend({ ok: z.boolean() }))
    .min(3)
    .max(20),
});
export const examCheckReply = z.object({
  summary: z.string().trim().min(1).max(900),
  weakSpots: z
    .array(
      z.object({
        skill: z.string().trim().min(1).max(120),
        pattern: z.string().trim().min(1).max(600),
        tip: z.string().trim().min(1).max(600),
      }),
    )
    .max(4),
});
export type ExamCheckReport = z.infer<typeof examCheckReply>;

export const examPdfRequest = z
  .object({
    ...target,
    name: z.string().trim().min(1).max(160),
    dataBase64: z
      .string()
      .min(100)
      .max(Math.ceil((8 * 1024 * 1024 * 4) / 3) + 8)
      .regex(/^[A-Za-z0-9+/=]+$/),
    firstPage: z.number().int().min(1).max(200),
    lastPage: z.number().int().min(1).max(200),
    contextPage: z.boolean(),
  })
  .refine((d) => d.lastPage >= d.firstPage && d.lastPage - d.firstPage < 12);

export type ExamPdfQuestion = ExamDrillQuestion & {
  number: number | null;
  skill: string;
  answerFromKey: boolean;
};
export type ExamPdfPart = {
  questions: ExamPdfQuestion[];
  answerKey: { number: number; answer: string }[];
  /** Questions left out: written answers, or no answer that could be settled. */
  skipped: number;
};

/** A PDF keeps its own number of choices, so four and five are both accepted. */
export function usablePdfPart(raw: unknown): ExamPdfPart {
  const value = (raw ?? {}) as { questions?: unknown; answerKey?: unknown };
  const list = Array.isArray(value.questions) ? value.questions.slice(0, 80) : [];
  const questions = list.flatMap((item: unknown) => {
    const size = (item as { choices?: unknown[] } | null)?.choices?.length;
    if (size !== 4 && size !== 5) return [];
    const extra = z
      .object({
        number: z.number().int().min(1).max(300).nullish(),
        skill: z.string().trim().max(80).nullish(),
        answerFromKey: z.boolean().nullish(),
      })
      .safeParse(item);
    if (!extra.success) return [];
    return usableQuestions([item], size).map((question) => ({
      ...question,
      number: extra.data.number ?? null,
      skill: extra.data.skill || "Your PDF",
      answerFromKey: extra.data.answerFromKey === true,
    }));
  });
  const key = z.object({
    number: z.number().int().min(1).max(300),
    answer: z
      .string()
      .trim()
      .regex(/^[A-Ka-k]$/),
  });
  const answerKey = (Array.isArray(value.answerKey) ? value.answerKey.slice(0, 300) : []).flatMap(
    (item: unknown) => {
      const parsed = key.safeParse(item);
      return parsed.success ? [parsed.data] : [];
    },
  );
  return { questions, answerKey, skipped: list.length - questions.length };
}
