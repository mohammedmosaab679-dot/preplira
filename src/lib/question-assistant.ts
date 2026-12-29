import { z } from "zod";

export const QUESTION_IMAGE_LIMIT = 1_400_000;
export const QUESTION_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;

export const imageSchema = z
  .object({
    mimeType: z.enum(QUESTION_IMAGE_TYPES),
    dataBase64: z
      .string()
      .min(16)
      .max(Math.ceil(QUESTION_IMAGE_LIMIT / 3) * 4)
      .regex(/^[A-Za-z0-9+/]+={0,2}$/),
  })
  .refine(({ mimeType, dataBase64 }) => {
    if (
      dataBase64.length % 4 ||
      dataBase64.length * 0.75 -
        (dataBase64.endsWith("==") ? 2 : dataBase64.endsWith("=") ? 1 : 0) >
        QUESTION_IMAGE_LIMIT
    )
      return false;
    const header = atob(dataBase64.slice(0, 16));
    return (
      (mimeType === "image/jpeg" && header.startsWith("\xff\xd8\xff")) ||
      (mimeType === "image/png" && header.startsWith("\x89PNG\r\n\x1a\n")) ||
      (mimeType === "image/webp" && header.startsWith("RIFF") && header.slice(8) === "WEBP")
    );
  });

export const questionAssistantRequest = z
  .object({
    subject: z.enum(["math", "rw"]),
    mode: z.enum(["hint", "explain", "check", "desmos"]),
    question: z.string().trim().max(2200),
    work: z.string().trim().max(900),
    image: imageSchema.optional(),
  })
  .refine(
    (input) =>
      Boolean(input.image || input.question) &&
      (input.subject === "math" || input.mode !== "desmos") &&
      (input.mode !== "check" || Boolean(input.image || input.work)),
  );

export const QUESTION_SKILLS = {
  math: [
    "Algebra",
    "Advanced Math",
    "Problem-Solving and Data Analysis",
    "Geometry and Trigonometry",
  ],
  rw: [
    "Words in Context",
    "Information & Ideas",
    "Craft & Structure",
    "Standard English",
    "Transitions",
    "Rhetorical Synthesis",
  ],
} as const;

const questionText = z.string().trim().min(5).max(600);
export const assistantMistakeSchema = z.discriminatedUnion("input", [
  z.object({
    input: z.literal("choice"),
    passage: z.string().trim().max(3000),
    question: questionText,
    choices: z.array(z.string().trim().min(1).max(400)).length(4),
    answer: z.number().int().min(0).max(3),
  }),
  z.object({
    input: z.literal("number"),
    passage: z.string().trim().max(3000),
    question: questionText,
    answer: z
      .string()
      .trim()
      .regex(/^-?(?:\d+(?:\.\d+)?|\.\d+|\d+\/[1-9]\d*)$/)
      .max(100),
  }),
]);

export const questionAssistantResponse = z.discriminatedUnion("status", [
  z.object({ status: z.literal("clarify"), message: z.string().trim().min(1).max(350) }),
  z.object({
    status: z.literal("ready"),
    subject: z.enum(["math", "rw"]),
    skill: z.enum([...QUESTION_SKILLS.math, ...QUESTION_SKILLS.rw]),
    steps: z.array(z.string().trim().min(1).max(525)).min(1).max(7),
    takeaway: z.string().trim().min(1).max(400),
    answer: z.string().trim().min(1).max(350).optional(),
    desmos: z
      .object({
        entries: z.array(z.string().trim().min(1).max(170)).min(1).max(6),
        readout: z.string().trim().min(1).max(400),
      })
      .optional(),
    mistake: assistantMistakeSchema.optional(),
  }),
]);

export type QuestionAssistantReply = z.infer<typeof questionAssistantResponse>;
export type QuestionAssistantMode = z.infer<typeof questionAssistantRequest>["mode"];

const handoffSchema = z.object({
  subject: z.enum(["math", "rw"]),
  skill: z.string().trim().min(1).max(60),
  takeaway: z.string().trim().min(1).max(400),
  mistake: assistantMistakeSchema.optional(),
});
export type QuestionAssistantHandoff = z.infer<typeof handoffSchema>;

function handoffKey(user: string, destination: "plan" | "revision") {
  return "preplira:question-assistant:" + user + ":" + destination;
}

export function saveQuestionHandoff(
  user: string,
  destination: "plan" | "revision",
  value: QuestionAssistantHandoff,
) {
  try {
    sessionStorage.setItem(handoffKey(user, destination), JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function takeQuestionHandoff(user: string, destination: "plan" | "revision") {
  try {
    const key = handoffKey(user, destination);
    const saved = sessionStorage.getItem(key);
    if (!saved) return undefined;
    sessionStorage.removeItem(key);
    const parsed = handoffSchema.safeParse(JSON.parse(saved));
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}
