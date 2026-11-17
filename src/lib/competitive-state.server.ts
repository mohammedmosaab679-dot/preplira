import { practiceSectionScore } from "./practice-score";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  arenaQuestionAt,
  rainCorrectStreak,
  type ArenaAnswer,
  type ArenaPaper,
} from "./competitive.server";
import { arenaPhase, publicArenaQuestion, type ArenaState, type ArenaMode } from "./competitive";
export async function readArenaState(
  admin: SupabaseClient,
  userId: string,
  roomId: string,
): Promise<ArenaState> {
  const room = await admin.from("competition_rooms").select("*").eq("id", roomId).single();
  const players = await admin
    .from("competition_players")
    .select("*")
    .eq("room_id", roomId)
    .order("joined_at");
  if (room.error || players.error || !players.data?.some((player) => player.user_id === userId))
    throw new Error("This room is private. Join with its code first.");
  let r = room.data,
    entries = players.data;
  if (r.status === "active" && r.ends_at && Date.now() >= new Date(r.ends_at).getTime()) {
    const settled = await admin.rpc("finish_competition", { _user_id: userId, _room_id: roomId });
    if (settled.error) throw new Error("Results could not be settled. Please refresh.");
    const updated = await admin.from("competition_rooms").select("*").eq("id", roomId).single();
    const updatedPlayers = await admin
      .from("competition_players")
      .select("*")
      .eq("room_id", roomId)
      .order("joined_at");
    if (updated.error || updatedPlayers.error) throw new Error("Results could not load.");
    r = updated.data;
    entries = updatedPlayers.data;
  }
  const mine = entries.find((player) => player.user_id === userId)!;
  const response = await admin
    .from("competition_papers")
    .select("questions")
    .eq("room_id", roomId)
    .single();
  if (response.error) throw new Error("The shared paper could not load.");
  const questions = response.data.questions as ArenaPaper,
    now = Date.now();
  const phase =
    r.status === "finished"
      ? {
          key: "ended",
          label: "Session complete",
          from: 0,
          count: 0,
          endsAt: new Date(r.ends_at).getTime(),
        }
      : arenaPhase(r.mode as ArenaMode, r.starts_at ? new Date(r.starts_at).getTime() : null, now);
  const answers = mine.answers as Record<string, ArenaAnswer>;
  const nextQuestion =
    phase.key === "rain" ? arenaQuestionAt(questions, mine.next_index, answers) : undefined;
  const visible = mine.finished_at
    ? []
    : phase.key === "rain"
      ? nextQuestion
        ? [publicArenaQuestion(nextQuestion, mine.next_index)]
        : []
      : questions
          .slice(phase.from, phase.from + phase.count)
          .flatMap((slot, index) =>
            "variants" in slot ? [] : [publicArenaQuestion(slot, index + phase.from)],
          );
  return {
    id: r.id,
    mode: r.mode,
    solo: r.solo,
    hostId: r.host_id,
    joinCode: r.join_code,
    status: r.status,
    startsAt: r.starts_at,
    endsAt: r.ends_at,
    serverNow: now,
    phase,
    questions: visible,
    answers: Object.fromEntries(
      Object.entries(answers).map(([index, value]) => [index, value.picked]),
    ),
    nextIndex: mine.next_index,
    ...(r.mode === "rain" ? { streak: rainCorrectStreak(answers, mine.next_index) } : {}),
    myId: userId,
    ranked: true,
    players: entries.map((player) => {
      const finishedAnswers = player.answers as Record<string, ArenaAnswer>;
      const fullScore = r.mode === "full" && r.status === "finished";
      let rwCorrect = 0;
      let mathCorrect = 0;
      if (fullScore) {
        for (const [index, answer] of Object.entries(finishedAnswers)) {
          if (!answer.correct) continue;
          if (Number(index) < 54) rwCorrect++;
          else mathCorrect++;
        }
      }
      return {
        userId: player.user_id,
        name: player.display_name,
        ready: player.ready,
        correct: r.mode === "rain" || r.status === "finished" ? player.correct : 0,
        answered: player.answered,
        finished: Boolean(player.finished_at),
        creditsAwarded: player.credits_awarded,
        ...(fullScore
          ? {
              practiceScore:
                practiceSectionScore(rwCorrect, 54) + practiceSectionScore(mathCorrect, 44),
            }
          : {}),
      };
    }),
    review:
      r.status === "finished"
        ? questions.flatMap((_, index) => {
            if (!answers[index]) return [];
            const question = arenaQuestionAt(questions, index, answers);
            return question ? [{ ...question, picked: answers[index]!.picked }] : [];
          })
        : [],
  };
}
