import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Question } from "./questions-core";

type Fail = { error: string };

async function consumeAiQuota(userId: string, feature: string): Promise<string | null> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { isAiPreviewFree } = await import("./ai-preview.server");
  if (!isAiPreviewFree()) {
    const { requirePro } = await import("./pro-access.server");
    try {
      await requirePro(
        supabaseAdmin as unknown as import("@supabase/supabase-js").SupabaseClient,
        userId,
      );
    } catch {
      return "AI coaching is a Pro feature. Upgrade to use the AI tools.";
    }
  }
  const { data: allowed, error } = await supabaseAdmin.rpc("consume_ai_quota", {
    _user_id: userId,
    _feature: feature,
    _hourly_limit: 3,
    _daily_limit: 3,
  });
  if (error) return "The AI coach usage check failed. Try again in a moment.";
  return allowed
    ? null
    : "You've reached the AI coach limit (3 requests per 24 hours). Try again later.";
}

export const getStudentAiPreview = createServerFn({ method: "GET" }).handler(async () => {
  const { isAiPreviewFree } = await import("./ai-preview.server");
  return isAiPreviewFree();
});

const missedSchema = z
  .object({
    passage: z.string().trim().max(3000),
    section: z.enum(["rw", "math"]).default("rw"),
    numeric: z
      .object({ picked: z.string().max(100), correct: z.string().min(1).max(100) })
      .optional(),
    question: z.string().trim().min(5).max(600),
    choices: z.array(z.string().trim().max(400)).max(4),
    yourAnswer: z.number().int().min(-1).max(3),
    correctAnswer: z.number().int().min(0).max(3),
    count: z.number().int().min(2).max(5),
  })
  .refine((d) =>
    d.numeric
      ? d.section === "math"
      : d.choices.length >= 2 &&
        d.choices.every(Boolean) &&
        d.correctAnswer < d.choices.length &&
        d.yourAnswer < d.choices.length,
  );

export const generateDrill = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => missedSchema.parse(d))
  .handler(
    async ({
      data,
      context,
    }): Promise<{ diagnosis: string; skill: string; questions: Question[] } | Fail> => {
      const quotaError = await consumeAiQuota(context.userId, "mistake-lab");
      if (quotaError) return { error: quotaError };
      const { generateText, extractJson, GatewayError } = await import("./ai-gateway.server");
      const L = (i: number) => String.fromCharCode(65 + i);
      const input = `Missed question:
Passage: ${data.passage}
Question: ${data.question}
Choices:
${data.choices.map((c, i) => `${L(i)}. ${c}`).join("\n")}
Student picked: ${data.numeric ? data.numeric.picked || "(skipped)" : data.yourAnswer === -1 ? "(skipped)" : L(data.yourAnswer)}
Correct answer: ${data.numeric?.correct ?? L(data.correctAnswer)}

Write ${data.count} NEW original practice questions targeting the same skill and the same trap.`;
      const subject = data.section === "math" ? "Math" : "Reading & Writing";
      const skills =
        data.section === "math"
          ? "Algebra, Advanced Math, Problem-Solving and Data Analysis, Geometry and Trigonometry"
          : "Standard English, Transitions, Words in Context, Information & Ideas, Craft & Structure, Rhetorical Synthesis";
      const instructions = `You are an expert Digital SAT ${subject} tutor. Explain the error, or give a starting approach if the student skipped the question. Then write new original SAT-style questions (short passage, 4 choices, one correct) that train the same skill and include plausible distractors. Solve and check each question before returning its answer. Every choice gets a one-sentence "why" starting with "Correct —" or "Wrong —". Keep passages under 90 words.
Return ONLY JSON: {"skill": string (one of: ${skills}), "diagnosis": string (2-3 sentences), "questions": [{"passage": string, "question": string, "options": [{"text": string, "why": string}] (exactly 4), "answer": number (0-3)}]}`;
      try {
        const raw = extractJson<{ skill: string; diagnosis: string; questions: Question[] }>(
          await generateText(instructions, input),
        );
        const questions = (raw.questions ?? [])
          .filter(
            (q) =>
              Array.isArray(q.options) && q.options.length === 4 && q.answer >= 0 && q.answer < 4,
          )
          .map((q) => ({ ...q, skill: raw.skill }));
        if (!questions.length)
          return { error: "The AI couldn't build questions from that. Try adding more detail." };
        return { skill: raw.skill, diagnosis: raw.diagnosis, questions };
      } catch (e) {
        return {
          error:
            e instanceof GatewayError ? e.message : "Something went wrong generating your drill.",
        };
      }
    },
  );

const planSchema = z.object({
  skills: z
    .array(
      z.object({
        skill: z.string().max(60),
        correct: z.number().int().min(0),
        total: z.number().int().min(0),
      }),
    )
    .max(12),
  missed: z
    .array(
      z.object({
        skill: z.string().max(60),
        question: z.string().max(400),
        picked: z.string().max(300),
        correct: z.string().max(300),
      }),
    )
    .max(30),
  notes: z.string().max(1000),
  daysUntilTest: z.number().int().min(1).max(180),
});

export type ReviewPlan = {
  summary: string;
  weakest: { skill: string; why: string; fix: string }[];
  days: { day: number; focus: string; tasks: string[] }[];
};

export const generateReviewPlan = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => planSchema.parse(d))
  .handler(async ({ data, context }): Promise<{ plan: ReviewPlan } | Fail> => {
    const quotaError = await consumeAiQuota(context.userId, "review-plan");
    if (quotaError) return { error: quotaError };
    const { generateText, extractJson, GatewayError } = await import("./ai-gateway.server");
    const days = Math.min(data.daysUntilTest, 14);
    const input = `Skill results:\n${data.skills.map((s) => `- ${s.skill}: ${s.correct}/${s.total}`).join("\n") || "(none)"}
Missed questions:\n${data.missed.map((m) => `- [${m.skill}] ${m.question} | picked: ${m.picked} | correct: ${m.correct}`).join("\n") || "(none)"}
Student notes: ${data.notes || "(none)"}
Days until test: ${data.daysUntilTest}. Build a ${days}-day plan.`;
    const instructions = `You are an expert Digital SAT Reading & Writing coach. Identify the student's 2-3 weakest R&W skills from their results, explain the likely underlying cause from their specific misses, and build a concrete day-by-day review plan (each day 3-4 short, specific tasks, e.g. "Drill 10 Boundaries questions; for each, name the clause types before choosing"). Be encouraging and concise.
Return ONLY JSON: {"summary": string (2 sentences), "weakest": [{"skill": string, "why": string, "fix": string}], "days": [{"day": number, "focus": string, "tasks": [string]}]}`;
    try {
      const plan = extractJson<ReviewPlan>(await generateText(instructions, input));
      if (!Array.isArray(plan.days) || !Array.isArray(plan.weakest))
        return { error: "The AI returned an incomplete plan. Try again." };
      return { plan };
    } catch (e) {
      return {
        error: e instanceof GatewayError ? e.message : "Something went wrong building your plan.",
      };
    }
  });

const weakSchema = z.object({
  items: z
    .array(
      z.object({
        skill: z.string().max(60),
        question: z.string().max(400),
        picked: z.string().max(300),
        correct: z.string().max(300),
        ok: z.boolean(),
      }),
    )
    .min(1)
    .max(20),
  skills: z.array(z.string().max(60)).min(1).max(12),
});

export type WeakSpotReport = {
  summary: string;
  weakSpots: { skill: string; pattern: string; tip: string }[];
  focusSkills: string[];
};

export const analyzeDiagnostic = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => weakSchema.parse(d))
  .handler(async ({ data, context }): Promise<{ report: WeakSpotReport } | Fail> => {
    const quotaError = await consumeAiQuota(context.userId, "diagnostic-analysis");
    if (quotaError) return { error: quotaError };
    const { generateText, extractJson, GatewayError } = await import("./ai-gateway.server");
    const input = `Diagnostic answers:\n${data.items.map((m) => `- [${m.skill}] ${m.ok ? "RIGHT" : "WRONG"} | ${m.question} | picked: ${m.picked} | correct: ${m.correct}`).join("\n")}
Allowed skill names: ${data.skills.join(", ")}`;
    const instructions = `You are an expert Digital SAT Reading & Writing coach. From the student's diagnostic answers, identify their 1-3 real weak spots: the skill, the specific error pattern behind their wrong picks, and one concrete tip. Then list 1-3 skills (exact names from the allowed list, weakest first) to drill next. If everything is right, pick the skills with the hardest questions for stretch practice. Be concise.
Return ONLY JSON: {"summary": string (2 sentences), "weakSpots": [{"skill": string, "pattern": string, "tip": string}], "focusSkills": [string]}`;
    try {
      const report = extractJson<WeakSpotReport>(await generateText(instructions, input));
      if (!Array.isArray(report.weakSpots) || !Array.isArray(report.focusSkills))
        return { error: "The AI returned an incomplete analysis. Try again." };
      report.focusSkills = report.focusSkills.filter((s) => data.skills.includes(s));
      return { report };
    } catch (e) {
      return {
        error:
          e instanceof GatewayError ? e.message : "Something went wrong analyzing your diagnostic.",
      };
    }
  });
