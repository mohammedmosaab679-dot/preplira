import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { ALL_QUESTIONS, questionKey } from "@/lib/question-bank";
import { CREDITS_PER_CORRECT } from "@/lib/rewards";

const claimSchema = z.object({
  attemptId: z.string().min(8).max(120),
  items: z.array(z.object({ key: z.string().min(3).max(32), picked: z.number().int().min(-1).max(3) })).min(1).max(30),
});

export const claimPracticeAttempt = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => claimSchema.parse(data))
  .handler(async ({ data, context }) => {
    const byKey = new Map(ALL_QUESTIONS.map((question) => [questionKey(question), question] as const));
    const seen = new Set<string>();
    let correct = 0;
    let valid = 0;
    for (const item of data.items) {
      if (seen.has(item.key)) continue;
      seen.add(item.key);
      const question = byKey.get(item.key);
      if (!question) continue;
      valid += 1;
      if (item.picked === question.answer) correct += 1;
    }
    if (valid !== data.items.length) return { error: "This practice attempt could not be verified." } as const;

    const points = correct * CREDITS_PER_CORRECT;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: before } = await supabaseAdmin.from("profiles").select("credits").eq("id", context.userId).maybeSingle();
    const { data: credits, error } = await supabaseAdmin.rpc("award_practice_credits", {
      _user_id: context.userId,
      _attempt_id: data.attemptId,
      _points: points,
    });
    if (error) return { error: "Credits could not be awarded." } as const;
    return { credits: credits ?? before?.credits ?? 0, awarded: Math.max(0, (credits ?? 0) - (before?.credits ?? 0)), correct } as const;
  });
