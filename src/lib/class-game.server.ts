import type { SupabaseClient } from "@supabase/supabase-js";
import {
  LIVE_ANSWER_SECONDS,
  LIVE_ROUND_SECONDS,
  LIVE_ROUNDS,
  type LiveState,
  type LiveSubject,
} from "./class-game";
import { isCorrect, selectModule, type ExamQuestion } from "./exam-bank";
import { summarizeClassSkills } from "./class-skill-report";

type Room = {
  id: string;
  host_id: string;
  join_code: string;
  status: string;
  starts_at: string | null;
  ends_at: string | null;
  created_at: string;
};

type Player = {
  user_id: string;
  display_name: string;
  answers: Record<string, { correct: boolean }>;
  answered: number;
  correct: number;
};

export const CLASS_CODE_PREFIX = "LIVE-";

export function livePhase(room: Room, now: number): Pick<LiveState, "phase" | "round" | "seconds"> {
  const start = room.starts_at ? Date.parse(room.starts_at) : null;
  if (
    room.status === "finished" ||
    room.status === "cancelled" ||
    (room.ends_at && now >= Date.parse(room.ends_at))
  )
    return { phase: "finished", round: LIVE_ROUNDS, seconds: 0 };
  if (start === null) return { phase: "lobby", round: 0, seconds: 0 };
  if (now < start)
    return { phase: "countdown", round: 0, seconds: Math.ceil((start - now) / 1000) };
  const elapsed = (now - start) / 1000;
  const round = Math.floor(elapsed / LIVE_ROUND_SECONDS);
  const offset = elapsed % LIVE_ROUND_SECONDS;
  const phase = offset < LIVE_ANSWER_SECONDS ? "question" : "reveal";
  return {
    phase,
    round,
    seconds: Math.ceil((phase === "question" ? LIVE_ANSWER_SECONDS : LIVE_ROUND_SECONDS) - offset),
  };
}

async function accountRole(admin: SupabaseClient, userId: string) {
  const result = await admin
    .from("account_roles")
    .select("account_type")
    .eq("user_id", userId)
    .maybeSingle();
  if (result.error) throw new Error("Account access could not be checked. Try signing in again.");
  return result.data?.account_type;
}

async function liveRoom(
  admin: SupabaseClient,
  key: { id: string } | { join_code: string },
): Promise<Room> {
  const result = await admin
    .from("competition_rooms")
    .select("*")
    .match(key)
    .like("join_code", `${CLASS_CODE_PREFIX}%`)
    .maybeSingle();
  if (result.error || !result.data) throw new Error("This classroom game code is invalid.");
  return result.data;
}

async function livePlayers(admin: SupabaseClient, roomId: string): Promise<Player[]> {
  const result = await admin
    .from("competition_players")
    .select("user_id,display_name,answers,answered,correct")
    .eq("room_id", roomId)
    .order("joined_at");
  if (result.error) throw new Error("The live scoreboard could not load.");
  return result.data;
}

async function liveQuestions(admin: SupabaseClient, roomId: string): Promise<ExamQuestion[]> {
  const result = await admin
    .from("competition_papers")
    .select("questions")
    .eq("room_id", roomId)
    .maybeSingle();
  const data = result.data?.questions;
  if (result.error || data?.kind !== "class-game" || !Array.isArray(data.items)) {
    throw new Error("The classroom questions could not load.");
  }
  return data.items;
}

function buildClassQuestions(subject: LiveSubject, seed: number) {
  const math = selectModule("math", 1, seed, []);
  const harder = selectModule(
    "math",
    2,
    seed + 222,
    math.map((q) => q.id),
    "hard",
  );
  const reading = selectModule("rw", 1, seed, []);
  const mathRounds = [...math.slice(2, 5), ...harder.slice(4, 9)];
  const readingRounds = reading.slice(4, 4 + LIVE_ROUNDS);
  if (subject === "math") return mathRounds;
  if (subject === "rw") return readingRounds;
  return mathRounds
    .slice(0, LIVE_ROUNDS / 2)
    .flatMap((question, i) => [question, readingRounds[i]!]);
}

export async function createClassRoom(admin: SupabaseClient, userId: string, subject: LiveSubject) {
  if ((await accountRole(admin, userId)) !== "teacher")
    throw new Error("A teacher account is required to host.");
  const recent = await admin
    .from("competition_rooms")
    .select("id,starts_at,ends_at,status")
    .eq("host_id", userId)
    .like("join_code", `${CLASS_CODE_PREFIX}%`)
    .in("status", ["lobby", "active"])
    .gt("created_at", new Date(Date.now() - 60 * 60 * 1000).toISOString())
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (recent.error) throw new Error("Existing games could not be checked.");
  if (recent.data && (!recent.data.ends_at || Date.parse(recent.data.ends_at) > Date.now())) {
    await liveQuestions(admin, recent.data.id);
    return { id: recent.data.id };
  }
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const suffix = Array.from(
    crypto.getRandomValues(new Uint8Array(6)),
    (byte) => alphabet[byte % 32],
  ).join("");
  const room = await admin
    .from("competition_rooms")
    .insert({ host_id: userId, join_code: CLASS_CODE_PREFIX + suffix, mode: "rain", solo: false })
    .select("id")
    .single();
  if (room.error) throw new Error("The classroom game could not be created. Try again.");
  const seed = crypto.getRandomValues(new Uint32Array(1))[0]!;
  const paper = await admin.from("competition_papers").insert({
    room_id: room.data.id,
    questions: { kind: "class-game", items: buildClassQuestions(subject, seed) },
  });
  if (paper.error) {
    await admin.from("competition_rooms").delete().eq("id", room.data.id);
    throw new Error("The classroom questions could not be saved. Try again.");
  }
  return { id: room.data.id as string };
}

export async function joinClassRoom(admin: SupabaseClient, userId: string, code: string) {
  if ((await accountRole(admin, userId)) !== "student")
    throw new Error("Sign in as a student to join a classroom game.");
  const room = await liveRoom(admin, { join_code: code });
  const players = await livePlayers(admin, room.id);
  if (players.some((player) => player.user_id === userId)) return { id: room.id };
  if (room.status !== "lobby" || Date.now() - Date.parse(room.created_at) > 60 * 60 * 1000) {
    throw new Error("This classroom game has started or its code expired.");
  }
  const profile = await admin
    .from("profiles")
    .select("display_name")
    .eq("id", userId)
    .maybeSingle();
  if (profile.error) throw new Error("Your display name could not be loaded.");
  const result = await admin.from("competition_players").upsert(
    {
      room_id: room.id,
      user_id: userId,
      display_name: profile.data?.display_name || "Student",
    },
    { onConflict: "room_id,user_id", ignoreDuplicates: true },
  );
  if (result.error) throw new Error("You could not join the game. Try again.");
  return { id: room.id };
}

export async function changeClassRoom(
  admin: SupabaseClient,
  userId: string,
  roomId: string,
  action: "start" | "end",
) {
  const room = await liveRoom(admin, { id: roomId });
  if (room.host_id !== userId || (await accountRole(admin, userId)) !== "teacher") {
    throw new Error("Only the teacher hosting this game can control it.");
  }
  const now = Date.now();
  if (action === "start") {
    if (room.status !== "lobby") return;
    if (Date.now() - Date.parse(room.created_at) > 60 * 60 * 1000)
      throw new Error("Create a new game to get a fresh room code.");
    if (!(await livePlayers(admin, roomId)).length)
      throw new Error("Wait for at least one student to join.");
    const start = now + 4000;
    const result = await admin
      .from("competition_rooms")
      .update({
        status: "active",
        starts_at: new Date(start).toISOString(),
        ends_at: new Date(start + LIVE_ROUND_SECONDS * LIVE_ROUNDS * 1000).toISOString(),
      })
      .eq("id", roomId)
      .eq("status", "lobby");
    if (result.error) throw new Error("The game could not start.");
    return;
  }
  const result = await admin
    .from("competition_rooms")
    .update({ status: "finished" })
    .eq("id", roomId)
    .in("status", ["lobby", "active"]);
  if (result.error) throw new Error("The game could not end.");
}

export async function readClassRoom(
  admin: SupabaseClient,
  userId: string,
  roomId: string,
): Promise<LiveState> {
  const room = await liveRoom(admin, { id: roomId });
  const players = await livePlayers(admin, roomId);
  const mine = players.find((player) => player.user_id === userId);
  if (room.host_id !== userId && !mine)
    throw new Error("Join with your teacher’s game code first.");
  const timing = livePhase(room, Date.now());
  const reportQuestions =
    timing.phase === "finished" && room.host_id === userId && room.starts_at
      ? await liveQuestions(admin, roomId)
      : undefined;
  const current =
    timing.phase === "question" || timing.phase === "reveal"
      ? (await liveQuestions(admin, roomId))[timing.round]
      : undefined;
  const {
    answer,
    acceptedAnswers: _alternatives,
    explanation: _solution,
    ...question
  } = current ?? {};
  return {
    code: room.join_code,
    ...timing,
    ...(current ? { question: question as NonNullable<LiveState["question"]> } : {}),
    ...(timing.phase === "reveal" && answer !== undefined ? { correctAnswer: answer } : {}),
    answered: Boolean(mine?.answers[timing.round]),
    ...(reportQuestions
      ? {
          skillReport: summarizeClassSkills(
            reportQuestions,
            players.map((player) => player.answers),
          ),
          reviewedQuestionIds: reportQuestions.map((question) => question.id),
        }
      : {}),
    players: players
      .map((player) => ({
        name: player.display_name,
        score:
          player.correct -
          Number(timing.phase === "question" && player.answers[timing.round]?.correct === true),
      }))
      .sort((a, b) => b.score - a.score),
  };
}

export async function answerClassRound(
  admin: SupabaseClient,
  userId: string,
  roomId: string,
  index: number,
  picked: string,
) {
  const room = await liveRoom(admin, { id: roomId });
  const player = await admin
    .from("competition_players")
    .select("answers,answered,correct")
    .eq("room_id", roomId)
    .eq("user_id", userId)
    .maybeSingle();
  if (player.error || !player.data || room.host_id === userId)
    throw new Error("Join the game as a student first.");
  const question = (await liveQuestions(admin, roomId))[index];
  const timing = livePhase(room, Date.now());
  if (!question || timing.phase !== "question" || timing.round !== index)
    throw new Error("Time is up for this round.");
  if (player.data.answers[index]) return;
  const correct = isCorrect(question, picked);
  const result = await admin
    .from("competition_players")
    .update({
      answers: { ...player.data.answers, [index]: { correct } },
      answered: player.data.answered + 1,
      correct: player.data.correct + Number(correct),
    })
    .eq("room_id", roomId)
    .eq("user_id", userId)
    .eq("answered", player.data.answered);
  if (result.error) throw new Error("Your answer could not be saved.");
}
