import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
export const claimExamCredits = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) =>
    z
      .object({
        mode: z.enum(["full", "rw", "math"]),
        seed: z.number().int().min(0).max(4294967295),
        adaptive: z.boolean(),
        startedAt: z.string().datetime(),
        answers: z
          .record(z.string().max(256), z.string().max(60))
          .refine((a) => Object.keys(a).length <= 98),
        questionIds: z.array(z.string().max(256)).min(44).max(98),
      })
      .parse(value),
  )
  .handler(async ({ data, context }) => {
    const db = context.supabase as unknown as SupabaseClient;
    const role = await db
      .from("account_roles")
      .select("account_type")
      .eq("user_id", context.userId)
      .single();
    if (role.error || role.data.account_type !== "student")
      throw new Error("Only student accounts earn exam credits.");
    const { isFreeAdaptiveSeed } = await import("./free-adaptive");
    if (data.adaptive && !isFreeAdaptiveSeed(data.mode, data.seed)) {
      const { requirePro } = await import("./pro-access.server");
      await requirePro(db, context.userId);
    }
    const { gradeCreditExam } = await import("./exam-credits");
    const graded = gradeCreditExam(data);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const admin = supabaseAdmin as unknown as SupabaseClient;
    const attemptId = `exam:${data.mode}:${data.seed}:${data.startedAt}`;
    const award = await admin.rpc("award_practice_credits", {
      _user_id: context.userId,
      _attempt_id: attemptId,
      _points: graded.points,
    });
    if (award.error) throw new Error("Exam credits could not be saved. Please try again.");
    const receipt = await admin
      .from("practice_awards")
      .select("points")
      .eq("user_id", context.userId)
      .eq("attempt_id", attemptId)
      .single();
    if (receipt.error) throw new Error("Your credit receipt could not load. Please try again.");
    return {
      awarded: receipt.data.points as number,
      balance: award.data as number,
      correct: graded.correct,
      total: graded.total,
    };
  });
