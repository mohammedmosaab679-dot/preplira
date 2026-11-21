import type { SupabaseClient } from "@supabase/supabase-js";
import {
  arenaTournaments,
  completeTeamPlayerCount,
  MIN_TOURNAMENT_TEAMS,
  TEAM_FORMAT,
  tournamentTeamSize,
  rankTournamentTeams,
  TOURNAMENT_PRIZES,
  tournamentPrizeMultiplier,
  tournamentCalendar,
  TOURNAMENT_DURATION_MS,
  type TournamentEntry,
} from "./arena-tournaments";
import { ARENA_SECONDS, type ArenaMode, type RainDuration } from "./competitive";
import { createArenaPaper, paperRainDuration } from "./competitive.server";

export const GROUP_PREFIX = "GROUP-";

function checkResult<T>(result: { data: T; error: { message: string } | null }): T {
  if (result.error) throw new Error(result.error.message);
  return result.data;
}

export async function setSoloRainDuration(
  admin: SupabaseClient,
  roomId: string,
  duration: RainDuration,
) {
  const room = checkResult(
    await admin.from("competition_rooms").select("starts_at").eq("id", roomId).single(),
  );
  if (!room?.starts_at) throw new Error("The solo countdown could not start.");
  const start = Date.parse(room.starts_at);
  checkResult(
    await admin
      .from("competition_rooms")
      .update({ ends_at: new Date(start + duration * 1000).toISOString() })
      .eq("id", roomId)
      .eq("status", "active"),
  );
}

type Room = {
  id: string;
  host_id: string;
  join_code: string;
  created_at: string;
  status: string;
  starts_at: string | null;
  ends_at: string | null;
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
  let duration: number = ARENA_SECONDS[room.mode];
  if (room.mode === "rain") {
    const paper = checkResult(
      await admin.from("competition_papers").select("questions").eq("room_id", room.id).single(),
    );
    if (!Array.isArray(paper?.questions)) throw new Error("The shared paper could not load.");
    duration = paperRainDuration(paper.questions);
  }
  const start = Date.now() + 5000;
  checkResult(
    await admin
      .from("competition_rooms")
      .update({
        status: "active",
        starts_at: new Date(start).toISOString(),
        ends_at: new Date(start + duration * 1000).toISOString(),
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
        solo: true,
        mode: "rain",
        starts_at: new Date(startsAt).toISOString(),
        ends_at: new Date(startsAt + TOURNAMENT_DURATION_MS).toISOString(),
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

export async function tournamentEntries(
  admin: SupabaseClient,
  userId: string,
): Promise<{ entries: TournamentEntry[]; earned: number; rankUpgrade: boolean }> {
  const observedAt = Date.now();
  const slots = tournamentCalendar(observedAt).flat();
  const [rooms, profile] = await Promise.all([
    admin
      .from("competition_rooms")
      .select("id,join_code,status")
      .in(
        "join_code",
        slots.map((slot) => slot.code),
      ),
    admin.from("profiles").select("*").eq("id", userId).maybeSingle(),
  ]);
  const byCode = new Map((checkResult(rooms) ?? []).map((room) => [room.join_code, room]));
  const members = byCode.size
    ? checkResult(
        await admin
          .from("competition_players")
          .select("room_id")
          .eq("user_id", userId)
          .in(
            "room_id",
            [...byCode.values()].map((room) => room.id),
          ),
      )
    : [];
  const joined = new Set(members?.map((member) => member.room_id));
  const entries = await Promise.all(
    slots.map(async (slot): Promise<TournamentEntry> => {
      const room = byCode.get(slot.code);
      if (!room)
        return {
          startsAt: slot.startsAt,
          countedAt: observedAt,
          registeredPlayers: 0,
          roomId: null,
          status: "",
        };
      const countedAt = Date.now();
      const players = await admin
        .from("competition_players")
        .select("user_id", { count: "exact", head: true })
        .eq("room_id", room.id)
        .lte("joined_at", new Date(slot.startsAt).toISOString());
      checkResult(players);
      return {
        startsAt: slot.startsAt,
        countedAt,
        registeredPlayers: players.count ?? 0,
        roomId: joined.has(room.id) ? String(room.id) : null,
        status: room.status,
      };
    }),
  );
  const wallet = checkResult(profile);
  return {
    entries,
    earned: wallet?.lifetime_credits ?? 0,
    rankUpgrade: wallet?.store_rank_upgrade === true,
  };
}

export async function ensureTournamentSeat(admin: SupabaseClient, room: Room, userId: string) {
  const teamSize = tournamentTeamSize(room.join_code);
  if (!teamSize || !room.starts_at || Date.now() < Date.parse(room.starts_at)) return;
  const participants = await admin
    .from("competition_players")
    .select("user_id")
    .eq("room_id", room.id)
    .lte("joined_at", room.starts_at)
    .order("joined_at")
    .order("user_id");
  const entries = checkResult(participants) ?? [];
  const seats = completeTeamPlayerCount(entries.length, teamSize);
  if (room.status === "cancelled" || seats < MIN_TOURNAMENT_TEAMS * teamSize) {
    if (room.status === "active") {
      checkResult(
        await admin
          .from("competition_rooms")
          .update({ status: "cancelled" })
          .eq("id", room.id)
          .eq("status", "active"),
      );
    }
    throw new Error(
      `Tournament canceled. At least eight full ${TEAM_FORMAT[teamSize].toLowerCase()} teams are required.`,
    );
  }
  const position = entries.findIndex((entry) => entry.user_id === userId);
  if (position < 0 || position >= seats)
    throw new Error("Your team did not fill before the start. Join the next tournament to play.");
  return { number: Math.floor(position / teamSize) + 1, teamSize, seats };
}

type TeamMessage = { id: string; text: string; time: number };

export async function sendTournamentMessage(
  admin: SupabaseClient,
  room: Room,
  userId: string,
  text: string,
) {
  const seat = await ensureTournamentSeat(admin, room, userId);
  if (!seat || room.status !== "active" || !room.ends_at || Date.now() >= Date.parse(room.ends_at))
    throw new Error("Team chat opens when the tournament starts.");
  for (let attempt = 0; attempt < 3; attempt++) {
    const player = checkResult(
      await admin
        .from("competition_players")
        .select("answers,answered")
        .eq("room_id", room.id)
        .eq("user_id", userId)
        .single(),
    );
    if (!player) throw new Error("Join a tournament team to send a message.");
    const previous: TeamMessage[] = player.answers.teamChat ?? [];
    const lastTime = previous.at(-1)?.time;
    if (lastTime && Date.now() - lastTime < 1200)
      throw new Error("Wait a moment before sending another message.");
    const message = { id: crypto.randomUUID(), time: Date.now(), text };
    const update = admin
      .from("competition_players")
      .update({
        answers: { ...player.answers, teamChat: [...previous.slice(-11), message] },
      })
      .eq("room_id", room.id)
      .eq("user_id", userId)
      .eq("answered", player.answered);
    const guarded = previous.length
      ? update.filter("answers->teamChat", "eq", JSON.stringify(previous))
      : update.filter("answers->teamChat", "is", "null");
    const result = checkResult(await guarded.select("user_id").maybeSingle());
    if (result) return;
  }
  throw new Error("The team chat changed. Please send again.");
}

export async function settleTournament(
  admin: SupabaseClient,
  room: Room,
  players: { user_id: string; display_name: string; correct: number }[],
) {
  const teamSize = tournamentTeamSize(room.join_code);
  if (
    !teamSize ||
    !room.ends_at ||
    Date.now() < Date.parse(room.ends_at) ||
    room.status !== "active"
  )
    return;
  const winningTeams = rankTournamentTeams(players, teamSize);
  if (winningTeams.length < MIN_TOURNAMENT_TEAMS) return;
  const attemptId = `tournament:${room.id}`;
  const multiplier = room.starts_at ? tournamentPrizeMultiplier(Date.parse(room.starts_at)) : 1;
  await Promise.all(
    winningTeams.slice(0, TOURNAMENT_PRIZES.length).flatMap((team, index) =>
      team.members.map(async (member) => {
        checkResult(
          await admin.rpc("award_practice_credits", {
            _user_id: member.user_id,
            _attempt_id: attemptId,
            _points: TOURNAMENT_PRIZES[index]! * multiplier,
          }),
        );
      }),
    ),
  );
  const receipts =
    checkResult(
      await admin.from("practice_awards").select("user_id,points").eq("attempt_id", attemptId),
    ) ?? [];
  const byId = new Map(players.map((player) => [player.user_id, player]));
  const payoutRows = receipts.flatMap((receipt) => {
    const player = byId.get(receipt.user_id);
    return player
      ? [
          {
            room_id: room.id,
            user_id: player.user_id,
            display_name: player.display_name,
            credits_awarded: receipt.points,
          },
        ]
      : [];
  });
  if (payoutRows.length) {
    checkResult(
      await admin.from("competition_players").upsert(payoutRows, { onConflict: "room_id,user_id" }),
    );
  }
  checkResult(
    await admin
      .from("competition_players")
      .update({ finished_at: room.ends_at })
      .eq("room_id", room.id)
      .is("finished_at", null),
  );
  checkResult(
    await admin
      .from("competition_rooms")
      .update({ status: "finished" })
      .eq("id", room.id)
      .eq("status", "active"),
  );
}
