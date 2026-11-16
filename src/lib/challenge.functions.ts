import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { getTest } from "@/lib/question-bank";

const resultSchema = z.object({
  answers: z.array(z.number().int().min(-1).max(3)).min(1).max(6),
  totalSeconds: z.number().int().min(0).max(7200),
  name: z.string().trim().min(1).max(60),
});

const createSchema = resultSchema.extend({ testId: z.number().int().min(1).max(40) });

function scoreAnswers(testId: number, answers: number[]) {
  const test = getTest(testId);
  if (!test || answers.length !== test.questions.length) throw new Error("Invalid competition test");
  return {
    test,
    score: answers.reduce((sum, answer, index) => sum + (answer === test.questions[index]!.answer ? 1 : 0), 0),
  };
}

export const createChallenge = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => createSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { score } = scoreAnswers(data.testId, data.answers);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("challenges")
      .insert({
        test_id: data.testId,
        creator_id: context.userId,
        creator_name: data.name,
        creator_score: score,
        creator_seconds: data.totalSeconds,
        reward: 5,
      })
      .select("id")
      .single();
    if (error || !row) return { error: "Couldn't create the challenge link. Try again." } as const;
    return { id: row.id, score } as const;
  });

const submitSchema = resultSchema.extend({ challengeId: z.string().uuid() });

export const finishChallenge = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => submitSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: challenge, error: fetchError } = await supabaseAdmin
      .from("challenges")
      .select("test_id, creator_id, status")
      .eq("id", data.challengeId)
      .maybeSingle();
    if (fetchError || !challenge) return { error: "Challenge not found." } as const;
    if (challenge.status !== "open") return { error: "Challenge already finished." } as const;
    if (challenge.creator_id === context.userId) return { error: "You cannot face your own challenge." } as const;

    const { score } = scoreAnswers(challenge.test_id, data.answers);
    const { data: completed, error } = await supabaseAdmin.rpc("complete_challenge", {
      _challenge_id: data.challengeId,
      _opponent_id: context.userId,
      _name: data.name,
      _score: score,
      _seconds: data.totalSeconds,
    });
    if (error || !completed) return { error: error?.message ?? "Couldn't submit this challenge." } as const;
    return { challenge: completed, score } as const;
  });
