import { describe, expect, it } from "vitest";
import { arenaTournaments } from "@/lib/arena-tournaments";

describe("Preplira tournament schedule", () => {
  it.each([
    ["2026-11-18T15:45:00Z", "2026-11-18T16:00:00Z", "2026-11-18T19:00:00Z"],
    ["2026-07-18T14:45:00Z", "2026-07-18T15:00:00Z", "2026-07-18T18:00:00Z"],
  ])("starts at 6 and 9 Cairo time for %s", (time, first, second) => {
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
});
