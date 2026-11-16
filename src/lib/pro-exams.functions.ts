import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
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
        paper: z.number().int().min(1).max(100).optional(),
      })
      .parse(value),
  )
  .handler(async ({ data, context }) => {
    const { requirePro } = await import("./pro-access.server");
    await requirePro(context.supabase as unknown as SupabaseClient, context.userId);
    const { createExam } = await import("./exam-engine");
    return createExam(data.mode, Date.now(), true, data.paper ? data.paper * 104729 : undefined);
  });
export const getProPapers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { requirePro } = await import("./pro-access.server");
    await requirePro(context.supabase as unknown as SupabaseClient, context.userId);
    const { OFFICIAL_PAPERS } = await import("./exam-library");
    return OFFICIAL_PAPERS;
  });
