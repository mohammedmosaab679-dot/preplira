import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { adaptiveFormLimit } from "./exam-engine";
import { FREE_ADAPTIVE_TESTS } from "./free-adaptive";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
export const checkProExamAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { requirePro } = await import("./pro-access.server");
    await requirePro(context.supabase as unknown as SupabaseClient, context.userId);
    return true;
  });
export const startProExam = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) =>
    z
      .object({
        mode: z.enum(["full", "rw", "math"]),
        paper: z.number().int().min(1).max(adaptiveFormLimit("full")).optional(),
      })
      .refine(({ mode, paper }) => paper === undefined || paper <= adaptiveFormLimit(mode), {
        path: ["paper"],
        message: "That exam number is outside the selected collection.",
      })
      .parse(value),
  )
  .handler(async ({ data, context }) => {
    const { requirePro } = await import("./pro-access.server");
    await requirePro(context.supabase as unknown as SupabaseClient, context.userId);
    const { createAdaptiveExam, createAdaptiveSectionExam } = await import("./exam-engine");
    return data.mode === "full" || data.paper === undefined
      ? createAdaptiveExam(data.mode, data.paper)
      : createAdaptiveSectionExam(data.mode, data.paper);
  });
/** Adaptive Tests 1–50 (full length) for any signed-in student, without Pro. */
export const startFreeAdaptiveExam = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) =>
    z.object({ paper: z.number().int().min(1).max(FREE_ADAPTIVE_TESTS) }).parse(value),
  )
  .handler(async ({ data }) => {
    const { createAdaptiveExam } = await import("./exam-engine");
    return { ...createAdaptiveExam("full", data.paper), freeAdaptive: true as const };
  });
export const getProPapers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { requirePro } = await import("./pro-access.server");
    await requirePro(context.supabase as unknown as SupabaseClient, context.userId);
    const { OFFICIAL_PAPERS } = await import("./exam-library");
    return OFFICIAL_PAPERS;
  });
