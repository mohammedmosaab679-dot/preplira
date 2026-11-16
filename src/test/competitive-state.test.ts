import { describe, it, expect } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { readArenaState } from "@/lib/competitive-state.server";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
function client(status = "active", finished = false, user = "me") {
  const now = Date.now();
  const question = ALL_EXAM_QUESTIONS[0]!;
  const rows: Record<string, unknown> = {
    competition_rooms: {
      id: "room",
      mode: "full",
      solo: false,
      host_id: "me",
      join_code: "PRIVATE",
      status,
      starts_at: new Date(now - 10000).toISOString(),
      ends_at: new Date(now + 500000).toISOString(),
    },
    competition_players: [
      {
        user_id: user,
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
        display_name: "Friend",
        answers: {},
        correct: 0,
        answered: 0,
        ready: true,
        finished_at: null,
        credits_awarded: 0,
      },
    ],
    competition_papers: { questions: [question] },
  };
  return {
    from: (table: string) => {
      const value = { data: rows[table], error: null };
      const chain = {
        select: () => chain,
        eq: () => chain,
        single: async () => value,
        order: async () => value,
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
});
