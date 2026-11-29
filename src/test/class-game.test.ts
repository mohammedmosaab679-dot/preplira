import type { SupabaseClient } from "@supabase/supabase-js";
import { afterEach, describe, expect, it, vi } from "vitest";
import { livePhase, readClassRoom } from "@/lib/class-game.server";
import { selectModule } from "@/lib/exam-bank";
import {
  classDrillInstructions,
  classDrillQuestions,
  classDrillResponse,
  classDrillResults,
  readClassDrill,
  summarizeClassSkills,
} from "@/lib/class-skill-report";
import { wrongChoiceReason } from "@/lib/choice-review";

const starts = 1_000_000;
const room = {
  id: "room",
  host_id: "teacher",
  join_code: "LIVE-ABC234",
  status: "active",
  starts_at: new Date(starts).toISOString(),
  ends_at: new Date(starts + 280_000).toISOString(),
  created_at: new Date(0).toISOString(),
};
const q = selectModule("math", 1, 0, [])[0]!;
const paper = {
  questions: { kind: "class-game", items: [{ ...q, acceptedAnswers: ["alternative"] }] },
};
const roster = [
  {
    display_name: "learner",
    user_id: "student",
    correct: 1,
    answered: 1,
    answers: { 0: { correct: true } },
  },
];
function database() {
  const records: Record<string, unknown> = {
    competition_rooms: room,
    competition_papers: paper,
    competition_players: roster,
  };
  return {
    from(table: string) {
      const response = { data: records[table], error: null };
      const chain = {
        select: () => chain,
        eq: () => chain,
        like: () => chain,
        match: () => chain,
        order: async () => response,
        maybeSingle: async () => response,
      };
      return chain;
    },
  } as unknown as SupabaseClient;
}

afterEach(() => vi.useRealTimers());

describe("Teacher-hosted games", () => {
  it("moves every player through the same timed question and reveal", () => {
    expect(livePhase(room, starts - 2000)).toEqual({ phase: "countdown", round: 0, seconds: 2 });
    expect(livePhase(room, starts + 30_000)).toEqual({ phase: "reveal", round: 0, seconds: 5 });
    expect(livePhase(room, starts + 35_000)).toEqual({ phase: "question", round: 1, seconds: 30 });
    expect(livePhase(room, starts + 280_000).phase).toBe("finished");
  });

  it("limits the room to its teacher and joined students and reveals answers and points after time", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(starts + 1000);
    await expect(readClassRoom(database(), "stranger", room.id)).rejects.toThrow("Join with");
    const playing = await readClassRoom(database(), "student", room.id);
    expect(playing.question).toMatchObject({ id: q.id });
    expect(playing.question).not.toHaveProperty("answer");
    expect(playing.question).not.toHaveProperty("acceptedAnswers");
    expect(playing.question).not.toHaveProperty("explanation");
    expect(playing).not.toHaveProperty("correctAnswer");
    expect(playing).not.toHaveProperty("skillReport");
    expect(playing.players[0]?.score).toBe(0);
    vi.setSystemTime(starts + 31_000);
    const reveal = await readClassRoom(database(), "teacher", room.id);
    expect(reveal.correctAnswer).toBe(q.answer);
    expect(reveal.players[0]?.score).toBe(1);
    vi.setSystemTime(starts + 280_000);
    expect((await readClassRoom(database(), "teacher", room.id)).skillReport).toMatchObject([
      { correct: 1, total: 1 },
    ]);
    expect(await readClassRoom(database(), "student", room.id)).not.toHaveProperty("skillReport");
  });

  it("grades follow-up submissions from answer entries", () => {
    const drill = classDrillQuestions(
      { section: "math", skill: "Algebra", correct: 0, total: 2 },
      "game-3",
    );
    expect(drill).toHaveLength(5);
    expect(readClassDrill(classDrillInstructions(drill))).toEqual(drill);
    expect(classDrillResults(drill, classDrillResponse(["0"]))).toBeUndefined();
    const result = classDrillResults(
      drill,
      classDrillResponse(drill.map((question) => question.answer)),
    )!;
    expect(summarizeClassSkills(drill, [result], (question) => question.id)).toEqual([
      { section: "math", skill: "Algebra", correct: 5, total: 5 },
    ]);
  });

  it("identifies a radius distractor without assigning a reason to the correct answer", () => {
    const example = {
      ...q,
      input: "choice" as const,
      prompt: "What is the diameter?",
      choices: ["3", "6", "12", "13"],
      answer: "2",
    };
    expect(wrongChoiceReason(example, 1)).toContain("radius");
    expect(wrongChoiceReason(example, 2)).toBeUndefined();
  });
});
