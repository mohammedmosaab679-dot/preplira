import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import {
  forgetReferral,
  inviteLink,
  keepReferral,
  pendingReferral,
  rememberReferral,
} from "@/lib/referrals";

const friend = "0b8f6c1e-6a2d-4c55-9a43-2f1d7e9b3c10";
const other = "9c1d2e3f-4a5b-4c6d-8e7f-0a1b2c3d4e5f";

describe("invite a friend", () => {
  beforeEach(() => localStorage.clear());

  it("builds a link to the homepage that carries the inviter", () => {
    expect(inviteLink(friend)).toBe(`https://preplira.fyi/home?ref=${friend}`);
  });

  it("remembers the first valid invite and ignores junk", () => {
    rememberReferral("?ref=not-an-id");
    expect(pendingReferral()).toBeNull();
    rememberReferral(`?ref=${friend}`);
    rememberReferral(`?ref=${other}`);
    expect(pendingReferral()).toBe(friend);
    forgetReferral();
    expect(pendingReferral()).toBeNull();
  });

  it("keeps the invite only while it can still pay out", () => {
    expect(keepReferral("no-test-yet")).toBe(true);
    expect(keepReferral("unavailable")).toBe(true);
    for (const done of ["rewarded", "already", "self", "not-new", "referrer-limit"] as const)
      expect(keepReferral(done)).toBe(false);
  });

  it("pays once per invitee, needs a finished test, and caps each inviter", () => {
    const sql = readFileSync("drizzle/migrations/0022_referrals.sql", "utf8");
    expect(sql).toMatch(/invitee_id uuid PRIMARY KEY/);
    expect(sql).toMatch(/attempt_id LIKE 'exam:%'/);
    expect(sql).toMatch(/IF recent >= 10 THEN RETURN 'referrer-limit'/);
    expect(sql).toMatch(
      /REVOKE EXECUTE ON FUNCTION public\.claim_referral\(uuid, uuid\) FROM PUBLIC, anon, authenticated/,
    );
  });
});
