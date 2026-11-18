import type { SupabaseClient } from "@supabase/supabase-js";
import { arenaTournaments, TOURNAMENT_PREFIX } from "./arena-tournaments";
import { ARENA_SECONDS, type ArenaMode } from "./competitive";
import { createArenaPaper } from "./competitive.server";

export const GROUP_PREFIX = "GROUP-";

function checkResult<T>(result: { data: T; error: { message: string } | null }): T {
  if (result.error) throw new Error(result.error.message);
  return result.data;
}

type Room = {
  id: string;
  host_id: string;
  join_code: string;
  created_at: string;
  status: string;
  starts_at: string | null;
  mode: ArenaMode;
};

async function studentName(admin: SupabaseClient, userId: string) {
  const role = checkResult(
    await admin.from("account_roles").select("account_type").eq("user_id", userId).maybeSingle(),
  );
  if (role?.account_type !== "student") throw new Error("A student account is required.");
  const profile = checkResult(
    await admin.from("profiles").select("display_name").eq("id", userId).single(),
  );
  if (!profile) throw new Error("A student profile is required.");
  return (profile.display_name || "Student").slice(0, 60);
}

async function admitPlayer(
  admin: SupabaseClient,
  roomId: string,
  userId: string,
  name: string,
  ready: boolean,
) {
  const member = checkResult(
    await admin
      .from("competition_players")
      .select("user_id")
      .eq("room_id", roomId)
      .eq("user_id", userId)
      .maybeSingle(),
  );
  if (member) return { id: roomId };
  const recent = await admin
    .from("competition_players")
    .select("user_id", { count: "exact", head: true })
    .eq("user_id", userId)
    .gt("joined_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());
  checkResult(recent);
  if ((recent.count ?? 0) >= 10) throw new Error("Daily session limit reached.");
  checkResult(
    await admin.from("competition_players").upsert(
      {
        room_id: roomId,
        user_id: userId,
        display_name: name,
        ready,
      },
      { onConflict: "room_id,user_id", ignoreDuplicates: true },
    ),
  );
  return { id: roomId };
}

export async function joinGroupRoom(admin: SupabaseClient, userId: string, code: string) {
  const name = await studentName(admin, userId);
  const room = checkResult(
    await admin
      .from("competition_rooms")
      .select("id,created_at,status,starts_at")
      .eq("join_code", code)
      .maybeSingle(),
  );
  if (!room || Date.now() - Date.parse(room.created_at) > 24 * 60 * 60 * 1000)
    throw new Error("Room code is invalid or expired.");
  if (room.status !== "lobby") {
    const member = checkResult(
      await admin
        .from("competition_players")
        .select("user_id")
        .eq("room_id", room.id)
        .eq("user_id", userId)
        .maybeSingle(),
    );
    if (member) return { id: room.id as string };
    throw new Error("The group game has already started.");
  }
  return admitPlayer(admin, room.id, userId, name, false);
}

export async function startGroupRoom(admin: SupabaseClient, room: Room, userId: string) {
  if (room.host_id !== userId || room.status !== "lobby")
    throw new Error("Only the group host can start this room.");
  const players = checkResult(
    await admin.from("competition_players").select("ready").eq("room_id", room.id),
  );
  if (!players || players.length < 2 || players.some((player) => !player.ready))
    throw new Error("At least two students need to join, and everyone needs to be ready.");
  const start = Date.now() + 5000;
  checkResult(
    await admin
      .from("competition_rooms")
      .update({
        status: "active",
        starts_at: new Date(start).toISOString(),
        ends_at: new Date(start + ARENA_SECONDS[room.mode] * 1000).toISOString(),
      })
      .eq("id", room.id)
      .eq("status", "lobby"),
  );
}

export async function registerTournament(admin: SupabaseClient, userId: string, startsAt: number) {
  const now = Date.now();
  const slot = arenaTournaments(now).find((candidate) => candidate.startsAt === startsAt);
  if (!slot || now < slot.opensAt)
    throw new Error("Tournament registration opens 20 minutes before the start.");
  const name = await studentName(admin, userId);
  const findRoom = () =>
    admin.from("competition_rooms").select("id").eq("join_code", slot.code).maybeSingle();
  let room = checkResult(await findRoom());
  if (!room) {
    const created = await admin
      .from("competition_rooms")
      .insert({
        host_id: userId,
        join_code: slot.code,
        solo: false,
        mode: "rain",
        starts_at: new Date(startsAt).toISOString(),
        ends_at: new Date(startsAt + ARENA_SECONDS.rain * 1000).toISOString(),
      })
      .select("id")
      .single();
    if (created.error && created.error.code !== "23505") checkResult(created);
    room = created.data ?? checkResult(await findRoom());
  }
  if (!room) throw new Error("The tournament room is opening. Try again in a moment.");
  const paper = createArenaPaper("rain", Math.floor(startsAt / 1000) >>> 0).map(
    ({ variants }, i) => variants[i < 3 ? "foundation" : i < 7 ? "standard" : "advanced"],
  );
  checkResult(
    await admin.from("competition_papers").upsert(
      {
        room_id: room.id,
        questions: paper,
      },
      { onConflict: "room_id", ignoreDuplicates: true },
    ),
  );
  checkResult(
    await admin
      .from("competition_rooms")
      .update({ status: "active" })
      .eq("id", room.id)
      .eq("status", "lobby"),
  );
  if (Date.now() >= startsAt) throw new Error("This tournament has started.");
  return admitPlayer(admin, room.id, userId, name, true);
}

export async function ensureTournamentHasOpponents(admin: SupabaseClient, room: Room) {
  if (
    !room.join_code.startsWith(TOURNAMENT_PREFIX) ||
    !room.starts_at ||
    Date.now() < Date.parse(room.starts_at)
  )
    return;
  const participants = await admin
    .from("competition_players")
    .select("user_id", { count: "exact", head: true })
    .eq("room_id", room.id);
  checkResult(participants);
  if ((participants.count ?? 0) < 2)
    throw new Error("This tournament needs two students. Join the next scheduled round.");
}
