import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { chatCost } from "@/lib/ai-usage-limit";
import { aiProfile, type AiProfile } from "@/lib/exam-ai/profile";
import {
  examChatRequest,
  examCheckReply,
  examCheckRequest,
  examDrillRequest,
  examHelpReply,
  examHelpRequest,
  examPdfRequest,
  examPlanReply,
  examPlanRequest,
  usablePdfPart,
  usableQuestions,
  type ExamCheckReport,
  type ExamDrillQuestion,
  type ExamHelpReply,
  type ExamPdfPart,
  type ExamPlan,
} from "@/lib/exam-ai/schemas";

/**
 * The SAT AI tools for ACT, AP and EST. Each subject works in its own way (see exam-ai/profile.ts),
 * and all of them use the same monthly allowance as SAT: the usage names are shared on purpose.
 */
type Fail = { error: string };
const UNKNOWN = "Choose a subject first.";

async function start(
  data: { exam: string; subject: string },
  userId: string,
  feature: string,
  { cost = 1, burst = true } = {},
): Promise<AiProfile | Fail> {
  const profile = aiProfile(data.exam, data.subject);
  if (!profile) return { error: UNKNOWN };
  if (burst) {
    const { AI_LIMITS, allowRequest } = await import("./rate-limit.server");
    if (!(await allowRequest(AI_LIMITS.trackTutor, userId)))
      return { error: "Too many requests at once. Wait a minute and try again." };
  }
  const { consumeAiQuota } = await import("./ai-quota-gate.server");
  const quotaError = await consumeAiQuota(userId, feature, cost);
  return quotaError ? { error: quotaError } : profile;
}

async function failure(problem: unknown, fallback: string): Promise<Fail> {
  const { GatewayError } = await import("./ai-gateway.server");
  return { error: problem instanceof GatewayError ? problem.message : fallback };
}

export const askExamTutor = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => examChatRequest.parse(value))
  .handler(async ({ data, context }): Promise<{ reply: string } | Fail> => {
    const profile = await start(data, context.userId, "chat", { cost: chatCost(data.messages) });
    if ("error" in profile) return profile;
    const [{ generateText }, { chatInstructions }] = await Promise.all([
      import("./ai-gateway.server"),
      import("./exam-ai/prompts"),
    ]);
    try {
      return {
        reply: await generateText(chatInstructions(profile), JSON.stringify(data.messages)),
      };
    } catch (problem) {
      return failure(problem, "The tutor could not answer. Try again.");
    }
  });

export const askExamQuestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => examHelpRequest.parse(value))
  .handler(async ({ data, context }): Promise<ExamHelpReply | Fail> => {
    const known = aiProfile(data.exam, data.subject);
    if (!known) return { error: UNKNOWN };
    const { asksForProgramming, containsProgrammingOutput } =
      await import("./question-assistant-scope.server");
    const noCode: ExamHelpReply = {
      status: "clarify",
      message: `I can help with ${known.name} questions. Please send one from this subject.`,
    };
    // Code belongs to the Computer Science courses and to no other subject.
    if (known.kind !== "code" && asksForProgramming(data.question, data.work)) return noCode;
    const profile = await start(data, context.userId, "question-assistant");
    if ("error" in profile) return profile;
    const [{ generateText, extractJson }, { helpInstructions }] = await Promise.all([
      import("./ai-gateway.server"),
      import("./exam-ai/prompts"),
    ]);
    try {
      const { image, mode, question, work } = data;
      const raw = extractJson<unknown>(
        await generateText(
          helpInstructions(profile, mode),
          JSON.stringify({ question, studentWork: work }),
          image ? [{ ...image, name: "question-image" }] : [],
        ),
      );
      if (profile.kind !== "code" && containsProgrammingOutput(raw)) return noCode;
      const reply = examHelpReply.safeParse(raw);
      if (!reply.success)
        return { error: "The explanation came back incomplete. Try again or type the question." };
      // A hint must never carry the answer, whatever the model returned.
      if (reply.data.status === "ready" && mode === "hint") {
        const { answer: _answer, ...hint } = reply.data;
        return { ...hint, steps: hint.steps.slice(0, 1) };
      }
      return reply.data;
    } catch (problem) {
      return failure(
        problem,
        "That question could not be read. Try a clearer picture or type it in.",
      );
    }
  });

export const generateExamDrill = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => examDrillRequest.parse(value))
  .handler(
    async ({
      data,
      context,
    }): Promise<{ skill: string; diagnosis: string; questions: ExamDrillQuestion[] } | Fail> => {
      const profile = await start(data, context.userId, "mistake-lab");
      if ("error" in profile) return profile;
      const [{ generateText, extractJson }, { drillInstructions }] = await Promise.all([
        import("./ai-gateway.server"),
        import("./exam-ai/prompts"),
      ]);
      const { missed, count } = data;
      try {
        const raw = extractJson<Record<string, unknown>>(
          await generateText(
            drillInstructions(profile),
            JSON.stringify({
              questionsWanted: count,
              skill: missed.skill,
              passage: missed.passage,
              question: missed.question,
              choices: missed.choices,
              correct: missed.choices[missed.answer],
              studentPicked: missed.picked < 0 ? "skipped" : missed.choices[missed.picked],
            }),
          ),
        );
        const questions = usableQuestions(raw["questions"], profile.choices).slice(0, count);
        if (!questions.length)
          return { error: "No question passed our checks this time. Try again." };
        return {
          skill: String(raw["skill"] ?? missed.skill).slice(0, 80),
          diagnosis: String(raw["diagnosis"] ?? "").slice(0, 900),
          questions,
        };
      } catch (problem) {
        return failure(problem, "The drill could not be written. Try again.");
      }
    },
  );

export const generateExamPlan = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => examPlanRequest.parse(value))
  .handler(async ({ data, context }): Promise<{ plan: ExamPlan } | Fail> => {
    const profile = await start(data, context.userId, "review-plan");
    if ("error" in profile) return profile;
    const [{ generateText, extractJson }, { planInstructions }] = await Promise.all([
      import("./ai-gateway.server"),
      import("./exam-ai/prompts"),
    ]);
    try {
      const { skills, missed, notes, daysUntilTest } = data;
      const plan = examPlanReply.safeParse(
        extractJson<unknown>(
          await generateText(
            planInstructions(profile, Math.min(daysUntilTest, 14)),
            JSON.stringify({ skills, missed, studentNotes: notes, daysUntilTest }),
          ),
        ),
      );
      return plan.success
        ? { plan: plan.data }
        : { error: "The plan came back incomplete. Try again." };
    } catch (problem) {
      return failure(problem, "The plan could not be built. Try again.");
    }
  });

export const analyzeExamCheck = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => examCheckRequest.parse(value))
  .handler(async ({ data, context }): Promise<{ report: ExamCheckReport } | Fail> => {
    const profile = await start(data, context.userId, "diagnostic-analysis");
    if ("error" in profile) return profile;
    const [{ generateText, extractJson }, { checkInstructions }] = await Promise.all([
      import("./ai-gateway.server"),
      import("./exam-ai/prompts"),
    ]);
    try {
      const report = examCheckReply.safeParse(
        extractJson<unknown>(
          await generateText(checkInstructions(profile), JSON.stringify(data.items)),
        ),
      );
      return report.success
        ? { report: report.data }
        : { error: "The analysis came back incomplete. Try again." };
    } catch (problem) {
      return failure(problem, "The quick check could not be analyzed. Try again.");
    }
  });

/** Reads one part of a student's own PDF. The file is not stored here, and store is off at OpenAI. */
export const readExamPdf = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => examPdfRequest.parse(value))
  .handler(async ({ data, context }): Promise<{ part: ExamPdfPart } | Fail> => {
    // One PDF sends several parts together, so only the monthly allowance limits it, as in SAT.
    const profile = await start(data, context.userId, "pdf-exam", { burst: false });
    if ("error" in profile) return profile;
    const [{ generateText, extractJson }, { pdfInstructions }] = await Promise.all([
      import("./ai-gateway.server"),
      import("./exam-ai/prompts"),
    ]);
    const pages = data.contextPage
      ? `This file holds pages ${data.firstPage - 1} to ${data.lastPage}. Its first page repeats the previous part for context: do not return questions that start on it.`
      : `This file holds pages ${data.firstPage} to ${data.lastPage}.`;
    try {
      return {
        part: usablePdfPart(
          extractJson<unknown>(
            await generateText(
              pdfInstructions(profile),
              pages,
              [{ name: data.name, mimeType: "application/pdf", dataBase64: data.dataBase64 }],
              { maxOutputTokens: 24000, timeoutMs: 180000 },
            ),
          ),
        ),
      };
    } catch (problem) {
      return failure(problem, "These pages could not be read. Try again.");
    }
  });
