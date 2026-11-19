import { describe, expect, it } from "vitest";
import {
  arenaTournaments,
  rankTournamentTeams,
  MIN_TOURNAMENT_TEAMS,
  TOURNAMENT_PRIZES,
  tournamentPrizeMultiplier,
  tournamentCalendar,
  tournamentPhase,
  TOURNAMENT_DURATION_MS,
} from "@/lib/arena-tournaments";
import { siteNotifications } from "@/lib/site-notifications";

describe("Preplira tournament schedule", () => {
  it.each([
    ["2026-11-18T15:45:00Z", "2026-11-18T16:00:00Z", "2026-11-18T19:00:00Z"],
    ["2026-07-18T14:45:00Z", "2026-07-18T15:00:00Z", "2026-07-18T18:00:00Z"],
  ])("keeps the evening slots on Cairo time for %s", (time, first, second) => {
    const now = Date.parse(time);
    const slots = arenaTournaments(now);
    expect(slots.slice(0, 2).map(({ startsAt }) => new Date(startsAt).toISOString())).toEqual([
      first.replace("Z", ".000Z"),
      second.replace("Z", ".000Z"),
    ]);
    expect(slots[0]!.opensAt).toBe(slots[0]!.startsAt - 20 * 60 * 1000);
    expect(now).toBeGreaterThanOrEqual(slots[0]!.opensAt);
    expect(arenaTournaments(slots[0]!.startsAt)[0]!.startsAt).toBe(slots[1]!.startsAt);
  });

  it("schedules seven daily events in the requested team sizes three hours apart", () => {
    const slots = arenaTournaments(Date.parse("2026-11-18T00:00:00Z"));
    expect(slots.map(({ teamSize }) => teamSize)).toEqual([2, 3, 4, 2, 3, 4, 2]);
    expect(
      slots.slice(1).map(({ startsAt }, index) => (startsAt - slots[index]!.startsAt) / 3_600_000),
    ).toEqual([3, 3, 3, 3, 3, 3]);
  });

  it("offers bonus prizes on Fridays and Saturdays in Cairo", () => {
    expect(tournamentPrizeMultiplier(Date.parse("2026-11-19T23:00:00Z"))).toBe(2);
    expect(tournamentPrizeMultiplier(Date.parse("2026-11-21T19:00:00Z"))).toBe(2);
    expect(tournamentPrizeMultiplier(Date.parse("2026-11-21T22:00:00Z"))).toBe(1);
  });

  it("shows both Cairo calendar days across the daylight-saving transition", () => {
    const days = tournamentCalendar(Date.parse("2026-10-29T22:40:00Z"));
    expect(days.map((day) => day.length)).toEqual([7, 7]);
    expect(days[0]?.[0]?.startsAt).toBe(Date.parse("2026-10-30T01:00:00Z"));
    expect(days[1]?.[0]?.startsAt).toBe(Date.parse("2026-10-31T01:00:00Z"));
  });

  it("uses registration counts to distinguish a started round from a cancellation", () => {
    const [slot] = arenaTournaments(Date.parse("2026-11-20T00:00:00Z"));
    const event = slot!;
    const entry = {
      startsAt: event.startsAt,
      registeredPlayers: 15,
      countedAt: event.startsAt,
      roomId: null,
      status: "active",
    };
    expect(tournamentPhase(event, event.opensAt - 1, entry)).toBe("upcoming");
    expect(tournamentPhase(event, event.opensAt, entry)).toBe("open");
    expect(tournamentPhase(event, event.startsAt, entry)).toBe("canceled");
    expect(
      tournamentPhase(event, event.startsAt, { ...entry, countedAt: event.startsAt - 1 }),
    ).toBe("live");
    entry.registeredPlayers = 16;
    expect(tournamentPhase(event, event.startsAt, entry)).toBe("live");
    expect(tournamentPhase(event, event.startsAt + TOURNAMENT_DURATION_MS, entry)).toBe("ended");
  });

  it("shows tournament notices only for registration and the scheduled round", () => {
    const eventsAt = (time: string) =>
      siteNotifications(Date.parse(time)).filter((item) => item.kind === "Event");
    expect(eventsAt("2026-11-20T00:39:59Z")).toHaveLength(0);
    expect(eventsAt("2026-11-20T00:40:00Z")[0]?.title).toContain("registration is open");
    expect(eventsAt("2026-11-20T01:00:00Z")[0]?.title).toContain("tournament start");
    expect(eventsAt("2026-11-20T01:10:00Z")).toHaveLength(0);
  });

  it("ranks only complete teams and assigns prizes to the top eight", () => {
    const entries = Array.from({ length: 33 }, (_, index) => ({ correct: index }));
    const ranks = rankTournamentTeams(entries, 4);
    expect(ranks).toHaveLength(MIN_TOURNAMENT_TEAMS);
    expect(ranks[0]?.score).toBe(118);
    expect(ranks[0]?.number).toBe(8);
    expect(TOURNAMENT_PRIZES).toEqual([100, 75, 50, 40, 25, 15, 10, 5]);
  });
});
