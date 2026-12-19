import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import {
  AI_LIMITS,
  AUTH_LIMITS,
  allowRequest,
  resetLocalRateLimits,
  type RateLimit,
} from "@/lib/rate-limit.server";

const env = globalThis as { __env__?: Record<string, unknown> };
const rule: RateLimit = { binding: "TEST_LIMITER", limit: 3, period: 60 };

afterEach(() => {
  delete env.__env__;
  resetLocalRateLimits();
});

describe("rate limits", () => {
  it("falls back to an in-memory counter that resets after the period", async () => {
    const now = 1_000_000;
    const results = [];
    for (let i = 0; i < 4; i++) results.push(await allowRequest(rule, "1.2.3.4", now));
    expect(results).toEqual([true, true, true, false]);
    expect(await allowRequest(rule, "5.6.7.8", now)).toBe(true); // other keys are separate
    expect(await allowRequest(rule, "1.2.3.4", now + 60_000)).toBe(true); // a new period
  });

  it("uses the Cloudflare binding when the Worker provides one", async () => {
    const keys: string[] = [];
    env.__env__ = {
      TEST_LIMITER: {
        limit: async ({ key }: { key: string }) => {
          keys.push(key);
          return { success: key !== "blocked" };
        },
      },
    };
    expect(await allowRequest(rule, "ok")).toBe(true);
    expect(await allowRequest(rule, "blocked")).toBe(false);
    expect(keys).toEqual(["ok", "blocked"]);
  });

  it("still limits when the binding fails", async () => {
    env.__env__ = {
      TEST_LIMITER: {
        limit: async () => {
          throw new Error("unavailable");
        },
      },
    };
    const results = [];
    for (let i = 0; i < 4; i++) results.push(await allowRequest(rule, "x", 5_000));
    expect(results).toEqual([true, true, true, false]);
  });

  it("declares every auth limit in the production Worker with the same limit and period", () => {
    const text = readFileSync("wrangler.production.jsonc", "utf8")
      .replace(/^\s*\/\/.*$/gm, "")
      .replace(/,(\s*[}\]])/g, "$1");
    const config = JSON.parse(text) as {
      ratelimits: {
        name: string;
        namespace_id: string;
        simple: { limit: number; period: number };
      }[];
    };
    for (const limit of [...Object.values(AUTH_LIMITS), ...Object.values(AI_LIMITS)]) {
      const declared = config.ratelimits.find((r) => r.name === limit.binding);
      expect(declared, limit.binding).toBeDefined();
      expect(declared!.simple).toEqual({ limit: limit.limit, period: limit.period });
    }
    const ids = config.ratelimits.map((r) => r.namespace_id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
