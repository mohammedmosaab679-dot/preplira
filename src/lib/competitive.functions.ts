import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { ARENA_SECONDS, isRainDuration, type ArenaState, type RainDuration } from "./competitive";
import { TOURNAMENT_PREFIX } from "./arena-tournaments";
const roomInput = z.object({ roomId: z.string().uuid() });
async function adminClient() {
  return (await import("@/integrations/supabase/client.server"))
    .supabaseAdmin as unknown as SupabaseClient;
}
function check(error: { message: string } | null) {
  if (error) throw new Error(error.message);
}
async function regularArena(admin: SupabaseClient, roomId: string) {
  const room = await admin
    .from("competition_rooms")
    .select("id,join_code,host_id,mode,created_at,status,starts_at,ends_at")
    .eq("id", roomId)
    .maybeSingle();
  check(room.error);
  if (!room.data || room.data.join_code.startsWith("LIVE-")) {
    throw new Error("Open classroom games from the live game link.");
  }
  return room.data;
}
export const createArena = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) =>
    z
      .object({
        mode: z.enum(["full", "rain"]),
        solo: z.boolean(),
        rainDuration: z.custom<RainDuration>(isRainDuration).optional(),
      })
      .parse(value),
  )
  .handler(async ({ data, context }) => {
    const admin = await adminClient();
    const { createArenaPaper } = await import("./competitive.server");
    const random = crypto.getRandomValues(new Uint32Array(2));
    const seed = random[0]!;
    const { GROUP_PREFIX, setSoloRainDuration } = await import("./arena-lobby.server");
    const rainDuration = data.mode === "rain" ? data.rainDuration : undefined;
    const joinCode =
      (data.solo ? "" : GROUP_PREFIX) +
      Array.from(
        crypto.getRandomValues(new Uint8Array(8)),
        (n) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n % 32],
      ).join("");
    const result = await admin.rpc("create_competition_room", {
      _user_id: context.userId,
      _mode: data.mode,
      _solo: data.solo,
      _join_code: joinCode,
      _questions: createArenaPaper(data.mode, seed, rainDuration),
    });
    check(result.error);
    const id = result.data as string;
    if (data.solo && rainDuration !== undefined && rainDuration !== ARENA_SECONDS.rain) {
      await setSoloRainDuration(admin, id, rainDuration);
    }
    return { id };
  });
export const joinArena = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => z.object({ code: z.string().trim().min(6).max(24) }).parse(value))
  .handler(async ({ data, context }) => {
    const code = data.code.toUpperCase();
    if (code.startsWith("LIVE-")) {
      throw new Error("Enter this code under Join a classroom game.");
    }
    if (code.startsWith(TOURNAMENT_PREFIX)) throw new Error("Join tournaments from the schedule.");
    const admin = await adminClient();
    const { GROUP_PREFIX, joinGroupRoom } = await import("./arena-lobby.server");
    if (code.startsWith(GROUP_PREFIX)) return joinGroupRoom(admin, context.userId, code);
    const result = await admin.rpc("join_competition_room", {
      _user_id: context.userId,
      _join_code: code,
    });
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
    const admin = await adminClient();
    const room = await regularArena(admin, data.roomId);
    const { GROUP_PREFIX, startGroupRoom, ensureTournamentSeat } =
      await import("./arena-lobby.server");
    if (room.join_code.startsWith(TOURNAMENT_PREFIX)) {
      if (data.action !== "finish")
        throw new Error("Tournaments start automatically at the scheduled time.");
      await ensureTournamentSeat(admin, room, context.userId);
      return { ok: true };
    }
    if (data.action === "start" && room.join_code.startsWith(GROUP_PREFIX)) {
      await startGroupRoom(admin, room, context.userId);
      return { ok: true };
    }
    const result = await admin.rpc(names[data.action], {
      _user_id: context.userId,
      _room_id: data.roomId,
    });
    check(result.error);
    return { ok: true };
  });
export const getArenaState = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => roomInput.parse(value))
  .handler(async ({ data, context }): Promise<ArenaState> => {
    const { readArenaState } = await import("./competitive-state.server");
    const admin = await adminClient();
    const room = await regularArena(admin, data.roomId);
    const { ensureTournamentSeat } = await import("./arena-lobby.server");
    await ensureTournamentSeat(admin, room, context.userId);
    return readArenaState(admin, context.userId, data.roomId);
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
    const room = await regularArena(admin, data.roomId);
    const { ensureTournamentSeat } = await import("./arena-lobby.server");
    await ensureTournamentSeat(admin, room, context.userId);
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
    if (!Array.isArray(paper.data?.questions)) throw new Error("Paper not found");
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

export const joinArenaTournament = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => z.object({ startsAt: z.number().int().positive() }).parse(value))
  .handler(async ({ data, context }) => {
    const { registerTournament } = await import("./arena-lobby.server");
    return registerTournament(await adminClient(), context.userId, data.startsAt);
  });

export const getArenaTournaments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { tournamentEntries } = await import("./arena-lobby.server");
    return tournamentEntries(await adminClient(), context.userId);
  });

export const postTournamentMessage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) =>
    roomInput.extend({ text: z.string().trim().min(1).max(180) }).parse(value),
  )
  .handler(async ({ data, context }) => {
    const admin = await adminClient();
    const room = await regularArena(admin, data.roomId);
    const { sendTournamentMessage } = await import("./arena-lobby.server");
    await sendTournamentMessage(admin, room, context.userId, data.text);
    return { ok: true };
  });
