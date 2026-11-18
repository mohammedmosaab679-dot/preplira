import type { SupabaseClient } from "@supabase/supabase-js";
import { expect, it, vi } from "vitest";
import { ensureTournamentSeat, settleTournament } from "@/lib/arena-lobby.server";

const room = {
  id: "test-room",
  join_code: "TOUR-1795035600000-2",
  host_id: "host",
  mode: "rain" as const,
  status: "active",
  starts_at: "2026-11-18T00:00:00.000Z",
  ends_at: "2026-11-18T00:10:00.000Z",
  created_at: "2026-11-17T23:45:00.000Z",
};

function harness(count: number) {
  const players = Array.from({ length: count }, (_, n) => ({
    user_id: `student-${n}`,
    display_name: `Player ${n}`,
    correct: n,
  }));
  const credits = new Map<string, number>();
  const changes: unknown[] = [];
  const payouts: unknown[] = [];
  const rpc = vi.fn((_name, input) => {
    if (!credits.has(input._user_id)) credits.set(input._user_id, input._points);
    return Promise.resolve({ data: 0, error: null });
  });
  const admin = {
    rpc,
    from(table: string) {
      const result = () => ({
        data:
          table === "practice_awards"
            ? [...credits].map(([user_id, points]) => ({ user_id, points }))
            : table === "competition_players"
              ? players
              : null,
        error: null,
      });
      const chain = {
        select: () => chain,
        eq: () => chain,
        order: () => chain,
        lte: () => chain,
        is: () => chain,
        update: (data: unknown) => {
          changes.push(data);
          return chain;
        },
        upsert: (data: unknown) => {
          payouts.push(data);
          return chain;
        },
        then: (resolve: (value: ReturnType<typeof result>) => unknown) =>
          Promise.resolve(resolve(result())),
      };
      return chain;
    },
  } as unknown as SupabaseClient;
  return { admin, players, rpc, changes, payouts, credits };
}

it("cancels at the start with seven teams and does not settle prizes", async () => {
  const { admin, changes, players, rpc } = harness(15);
  await expect(ensureTournamentSeat(admin, room, "student-0")).rejects.toThrow(
    "Tournament canceled",
  );
  expect(changes).toContainEqual({ status: "cancelled" });
  await settleTournament(admin, room, players);
  expect(rpc).not.toHaveBeenCalled();
});

it("assigns the top eight prizes to full teams and uses a stable receipt for retries", async () => {
  const { admin, players, credits, rpc, payouts } = harness(17);
  await expect(ensureTournamentSeat(admin, room, "student-15")).resolves.toMatchObject({
    number: 8,
  });
  await expect(ensureTournamentSeat(admin, room, "student-16")).rejects.toThrow("did not fill");
  await settleTournament(admin, room, players);
  await settleTournament(admin, room, players);
  expect(credits.get("student-15")).toBe(100);
  expect(credits.get("student-13")).toBe(75);
  expect(credits.get("student-0")).toBe(5);
  expect(credits.has("student-16")).toBe(false);
  expect(new Set(rpc.mock.calls.map(([, request]) => request._attempt_id))).toEqual(
    new Set(["tournament:test-room"]),
  );
  expect(payouts).toHaveLength(2);
});

it("sends doubled Friday prizes through the existing credit cap", async () => {
  const { admin, players, credits } = harness(16);
  await settleTournament(
    admin,
    {
      ...room,
      starts_at: "2026-11-13T01:00:00.000Z",
      ends_at: "2026-11-13T01:10:00.000Z",
    },
    players,
  );
  expect(credits.get("student-15")).toBe(200);
  expect(credits.get("student-13")).toBe(150);
  expect(credits.get("student-0")).toBe(10);
});
