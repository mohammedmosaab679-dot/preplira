import { describe, expect, it } from "vitest";
import {
  getRequestNonce,
  isPrivateSourcePath,
  secureResponse,
  withRequestNonce,
} from "@/lib/response-security.server";

describe("production response security", () => {
  it("rejects source and build paths while allowing public routes and assets", () => {
    for (const path of [
      "/.env.local",
      "/%2egit/config",
      "/src/routes/pro.tsx",
      "/scripts/prepare-sites-build.mjs",
      "/assets/app.js.map",
    ]) {
      expect(isPrivateSourcePath(path)).toBe(true);
    }
    for (const path of ["/.well-known/example", "/pro", "/assets/app.js", "/auth/callback"]) {
      expect(isPrivateSourcePath(path)).toBe(false);
    }
  });

  it("keeps the nonce scoped to concurrent requests", async () => {
    const sample = () =>
      withRequestNonce(async (nonce) => {
        await Promise.resolve();
        expect(getRequestNonce()).toBe(nonce);
        return nonce;
      });
    const [first, second] = await Promise.all([sample(), sample()]);
    expect(first).not.toBe(second);
    expect(getRequestNonce()).toBeUndefined();
  });

  it("prevents shared caches from storing an authenticated response", async () => {
    const request = new Request("https://preplira.fyi/pro", {
      headers: { authorization: "Bearer test" },
    });
    const response = secureResponse(request, Response.json({ ok: true }), "test-nonce");
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(response.headers.get("Strict-Transport-Security")).toBe("max-age=31536000");
    await expect(response.json()).resolves.toEqual({ ok: true });
  });
});
