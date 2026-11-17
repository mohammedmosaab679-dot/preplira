import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { ArenaState } from "./competitive";
const roomInput = z.object({ roomId: z.string().uuid() });
async function adminClient() {
  return (await import("@/integrations/supabase/client.server"))
    .supabaseAdmin as unknown as SupabaseClient;
}
function check(error: { message: string } | null) {
  if (error) throw new Error(error.message);
}
export const createArena = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) =>
    z.object({ mode: z.enum(["full", "rain"]), solo: z.boolean() }).parse(value),
  )
  .handler(async ({ data, context }) => {
    const admin = await adminClient();
    const { createArenaPaper } = await import("./competitive.server");
    const random = crypto.getRandomValues(new Uint32Array(2));
    const seed = random[0]!;
    const joinCode = Array.from(
      crypto.getRandomValues(new Uint8Array(8)),
      (n) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n % 32],
    ).join("");
    const result = await admin.rpc("create_competition_room", {
      _user_id: context.userId,
      _mode: data.mode,
      _solo: data.solo,
      _join_code: joinCode,
      _questions: createArenaPaper(data.mode, seed),
    });
    check(result.error);
    return { id: result.data as string };
  });
export const joinArena = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => z.object({ code: z.string().trim().min(6).max(24) }).parse(value))
  .handler(async ({ data, context }) => {
    const result = await (
      await adminClient()
    ).rpc("join_competition_room", { _user_id: context.userId, _join_code: data.code });
    check(result.error);
    return { id: result.data as string };
  });
export const arenaAction = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) =>
    roomInput.extend({ action: z.enum(["ready", "start", "finish"]) }).parse(value),
  )
  .handler(async ({ data, context }) => {
    const names = {
      ready: "ready_competition",
      start: "start_competition",
      finish: "finish_competition",
    };
    const result = await (
      await adminClient()
    ).rpc(names[data.action], { _user_id: context.userId, _room_id: data.roomId });
    check(result.error);
    return { ok: true };
  });
export const getArenaState = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => roomInput.parse(value))
  .handler(async ({ data, context }): Promise<ArenaState> => {
    const { readArenaState } = await import("./competitive-state.server");
    return readArenaState(await adminClient(), context.userId, data.roomId);
  });
export const submitArenaAnswer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) =>
    roomInput
      .extend({ index: z.number().int().min(0).max(999), answer: z.string().trim().max(100) })
      .parse(value),
  )
  .handler(async ({ data, context }) => {
    const admin = await adminClient();
    const member = await admin
      .from("competition_players")
      .select("user_id,answers")
      .eq("room_id", data.roomId)
      .eq("user_id", context.userId)
      .single();
    check(member.error);
    const paper = await admin
      .from("competition_papers")
      .select("questions")
      .eq("room_id", data.roomId)
      .single();
    check(paper.error);
    if (!paper.data) throw new Error("Paper not found");
    const { arenaQuestionAt } = await import("./competitive.server");
    const question = arenaQuestionAt(paper.data.questions, data.index, member.data?.answers ?? {});
    if (!question) throw new Error("Question not found");
    const { isCorrect } = await import("./exam-bank");
    const result = await admin.rpc("save_competition_answer", {
      _user_id: context.userId,
      _room_id: data.roomId,
      _index: data.index,
      _picked: data.answer,
      _correct: isCorrect(question, data.answer),
    });
    check(result.error);
    return { ok: true };
  });
