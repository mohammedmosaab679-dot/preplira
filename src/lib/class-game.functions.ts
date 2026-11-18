import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const room = z.object({ id: z.string().uuid() });

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin as unknown as SupabaseClient;
}

export const hostClassGame = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => z.object({ subject: z.enum(["math", "rw", "mixed"]) }).parse(data))
  .handler(async ({ context, data }) => {
    const { createClassRoom } = await import("./class-game.server");
    return createClassRoom(await admin(), context.userId, data.subject);
  });

export const enterClassGame = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) =>
    z
      .object({
        code: z
          .string()
          .trim()
          .toUpperCase()
          .regex(/^LIVE-[A-Z2-9]{6}$/),
      })
      .parse(data),
  )
  .handler(async ({ context, data }) => {
    const { joinClassRoom } = await import("./class-game.server");
    return joinClassRoom(await admin(), context.userId, data.code);
  });

export const getClassGame = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => room.parse(data))
  .handler(async ({ context, data }) => {
    const { readClassRoom } = await import("./class-game.server");
    return readClassRoom(await admin(), context.userId, data.id);
  });

export const controlClassGame = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => room.extend({ action: z.enum(["start", "end"]) }).parse(data))
  .handler(async ({ context, data }) => {
    const { changeClassRoom } = await import("./class-game.server");
    await changeClassRoom(await admin(), context.userId, data.id, data.action);
  });

export const submitClassAnswer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) =>
    room
      .extend({
        round: z.number().int().min(0).max(7),
        answer: z.string().trim().min(1).max(32),
      })
      .parse(data),
  )
  .handler(async ({ context, data }) => {
    const { answerClassRound } = await import("./class-game.server");
    await answerClassRound(await admin(), context.userId, data.id, data.round, data.answer);
  });
