import { describe, it, expect } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { readArenaState } from "@/lib/competitive-state.server";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
function client(status = "active", finished = false, user = "me", tournament = false) {
  const now = Date.now();
  const question = ALL_EXAM_QUESTIONS[0]!;
  const rows: Record<string, unknown> = {
    competition_rooms: {
      id: "room",
      mode: tournament ? "rain" : "full",
      solo: false,
      host_id: "me",
      join_code: tournament ? "TOUR-1795035600000-2" : "PRIVATE",
      status,
      starts_at: new Date(now - 10000).toISOString(),
      ends_at: new Date(now + 500000).toISOString(),
    },
    competition_players: [
      {
        user_id: user,
        joined_at: new Date(now - 30000).toISOString(),
        display_name: "Me",
        ready: true,
        answers: { 0: { picked: question.answer, correct: true } },
        next_index: 0,
        finished_at: finished ? "done" : null,
        correct: 1,
        answered: 1,
        credits_awarded: 0,
      },
      {
        user_id: "friend",
        joined_at: new Date(now - 29000).toISOString(),
        display_name: "Friend",
        answers: tournament ? { teamChat: [{ id: "hint", time: 1, text: "Try factoring." }] } : {},
        correct: 0,
        answered: 0,
        ready: true,
        finished_at: null,
        credits_awarded: 0,
      },
    ],
    competition_papers: { questions: [question] },
  };
  if (tournament) {
    (rows["competition_players"] as object[]).push({
      user_id: "other",
      display_name: "Other",
      joined_at: new Date(now - 28000).toISOString(),
      answers: { teamChat: [{ id: "private", time: 2, text: "Other team’s chat." }] },
      correct: 4,
      answered: 4,
      ready: true,
    });
  }
  return {
    from: (table: string) => {
      const value = { data: rows[table], error: null };
      const chain = {
        select: () => chain,
        eq: () => chain,
        single: async () => value,
        order: () => chain,
        then: (resolve: (result: typeof value) => unknown) => Promise.resolve(resolve(value)),
      };
      return chain;
    },
  } as unknown as SupabaseClient;
}
describe("Competitive answer visibility", () => {
  it("returns active question text without answer keys, correctness, or scores", async () => {
    const state = await readArenaState(client(), "me", "room");
    expect(state.questions).toHaveLength(1);
    expect(state.questions[0]).not.toHaveProperty("answer");
    expect(state.questions[0]).not.toHaveProperty("explanation");
    expect(state.answers).toEqual({ "0": ALL_EXAM_QUESTIONS[0]!.answer });
    expect(state.players[0]?.correct).toBe(0);
    expect(state.review).toEqual([]);
  });
  it("does not reveal review to a player who finishes before their friend", async () => {
    const state = await readArenaState(client("active", true), "me", "room");
    expect(state.questions).toEqual([]);
    expect(state.review).toEqual([]);
  });
  it("reveals the player’s own submitted review only after the room finishes", async () => {
    const state = await readArenaState(client("finished", true), "me", "room");
    expect(state.review).toHaveLength(1);
    expect(state.review[0]?.answer).toBe(ALL_EXAM_QUESTIONS[0]!.answer);
  });
  it("rejects people who never joined the private room", async () => {
    await expect(readArenaState(client(), "outsider", "room")).rejects.toThrow("private");
  });
  it("keeps messages within their team and withholds scores while a tournament is active", async () => {
    const state = await readArenaState(client("active", false, "me", true), "me", "room");
    expect(state.tournament?.chat.map((message) => message.text)).toEqual(["Try factoring."]);
    expect(state.tournament?.teams[0]?.score).toBe(0);
    expect(state.players.every((player) => player.correct === 0)).toBe(true);
    expect(state.streak).toBeUndefined();
    expect(state.review).toEqual([]);
  });
});
