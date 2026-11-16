import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateText } from "@/lib/ai-gateway.server";

const request = vi.fn();
beforeEach(() => {
  vi.stubEnv("OPENAI_API_KEY", "test-key-not-real");
  vi.stubEnv("OPENAI_MODEL", "");
  vi.stubGlobal("fetch", request);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  request.mockReset();
});

describe("OpenAI server connection", () => {
  it("sends the key only as server authorization and extracts message text", async () => {
    request.mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "completed",
        output: [
          { type: "reasoning", content: [{ type: "output_text", text: "hidden" }] },
          { type: "message", content: [{ type: "output_text", text: '{"skill":"Grammar"}' }] },
        ],
      }),
    });
    await expect(generateText("Tutor instructions", "Practice prompt")).resolves.toBe(
      '{"skill":"Grammar"}',
    );
    const [url, options] = request.mock.calls[0]!;
    expect(url).toBe("https://api.openai.com/v1/responses");
    expect(options.headers.Authorization).toBe("Bearer test-key-not-real");
    expect(JSON.parse(options.body)).toMatchObject({
      model: "gpt-6-astra",
      store: false,
      stream: false,
      max_output_tokens: 6000,
    });
    expect(options.body).not.toContain("test-key-not-real");
  });

  it("fails before sending when the key is missing", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    await expect(generateText("Instructions", "Prompt")).rejects.toMatchObject({ status: 401 });
    expect(request).not.toHaveBeenCalled();
  });

  it("honors the server model override", async () => {
    vi.stubEnv("OPENAI_MODEL", "custom-model");
    request.mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "completed",
        output: [{ type: "message", content: [{ type: "output_text", text: "Answer" }] }],
      }),
    });
    await generateText("Instructions", "Prompt");
    expect(JSON.parse(request.mock.calls[0]![1].body).model).toBe("custom-model");
  });

  it.each(["incomplete", "failed", "completed"])(
    "rejects unusable %s responses",
    async (status) => {
      request.mockResolvedValue({ ok: true, json: async () => ({ status, output: [] }) });
      await expect(generateText("Instructions", "Prompt")).rejects.toThrow();
    },
  );

  it("reports billing exhaustion without leaking the provider response", async () => {
    request.mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({ error: { code: "insufficient_quota", message: "private content" } }),
    });
    await expect(generateText("Instructions", "Prompt")).rejects.toThrow("no available credits");
    expect(console.error).toHaveBeenCalledWith("OpenAI request failed", 429);
  });

  it("handles network failures", async () => {
    request.mockRejectedValue(new Error("network failure"));
    await expect(generateText("Instructions", "Prompt")).rejects.toMatchObject({ status: 503 });
  });
});
