import { describe, expect, it } from "vitest";
import { desmosFrameResponse } from "@/lib/desmos-frame.server";

describe("Desmos calculator frame", () => {
  it("isolates the permission needed by the calculator", async () => {
    const response = desmosFrameResponse("GET", "test-nonce");
    const csp = response.headers.get("Content-Security-Policy");
    expect(csp).toContain("sandbox allow-scripts");
    expect(csp).not.toContain("allow-same-origin");
    expect(csp).toContain("frame-ancestors 'self'");
    expect(csp).toContain("'unsafe-eval'");
    expect(csp).toContain("'nonce-test-nonce'");
    const body = await response.text();
    expect(body).toContain('nonce="test-nonce"');
    expect(body).toContain("restrictedFunctions: false");
    expect(body).toContain("distributions: true");
    expect(body).toContain("calculus: false");
  });

  it("serves the frame without accepting write requests", () => {
    expect(desmosFrameResponse("HEAD", "test-nonce").body).toBeNull();
    expect(desmosFrameResponse("POST", "test-nonce").status).toBe(405);
  });
});
