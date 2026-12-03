import { beforeEach, describe, expect, it, vi } from "vitest";
import { askQuestionAssistant } from "@/lib/ai-coach.functions";
import {
  questionAssistantRequest,
  saveQuestionHandoff,
  takeQuestionHandoff,
} from "@/lib/question-assistant";

const mocks = vi.hoisted(() => ({
  produce: vi.fn(),
  requirePro: vi.fn(),
  rpc: vi.fn(),
  monthlyQuota: vi.fn(),
  role: vi.fn(),
}));

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    let validate = (value: unknown) => value;
    const builder = {
      middleware: () => builder,
      validator: (validator: typeof validate) => {
        validate = validator;
        return builder;
      },
      handler:
        (handler: (args: unknown) => unknown) =>
        ({ data }: { data: unknown }) =>
          handler({
            data: validate(data),
            context: {
              userId: "student-id",
              supabase: {
                from: () => ({ select: () => ({ eq: () => ({ maybeSingle: mocks.role }) }) }),
              },
            },
          }),
    };
    return builder;
  },
}));
vi.mock("@/integrations/supabase/auth-middleware", () => ({ requireSupabaseAuth: {} }));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { rpc: mocks.rpc } }));
vi.mock("@/lib/pro-access.server", () => ({ requirePro: mocks.requirePro }));
vi.mock("@/lib/monthly-ai-quota.server", () => ({ consumeMonthlyAiQuota: mocks.monthlyQuota }));
vi.mock("@/lib/ai-gateway.server", () => ({
  generateText: mocks.produce,
  extractJson: JSON.parse,
  GatewayError: Error,
}));

const typed = { subject: "math", mode: "explain", question: "Solve 2x = 6.", work: "" } as const;
const image = {
  mimeType: "image/png",
  dataBase64:
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jf1kAAAAASUVORK5CYII=",
} as const;
const reply = {
  status: "ready",
  subject: "math",
  skill: "Algebra",
  steps: ["Divide each side by 2."],
  takeaway: "Keep the equation balanced.",
  answer: "3",
};

beforeEach(() => {
  vi.resetAllMocks();
  sessionStorage.clear();
  mocks.role.mockResolvedValue({ data: { account_type: "student" } });
  mocks.rpc.mockResolvedValue({ data: true });
  mocks.requirePro.mockResolvedValue({ current_period_end: "2099-01-01T00:00:00Z" });
  mocks.monthlyQuota.mockResolvedValue(true);
  mocks.produce.mockResolvedValue(JSON.stringify(reply));
});

describe("Question Assistant", () => {
  it("declines coding requests before using quota or calling the model", async () => {
    const result = await askQuestionAssistant({
      data: { ...typed, question: "Write a Python script that solves SAT equations." },
    });
    expect(result).toMatchObject({
      status: "clarify",
      message: expect.stringContaining("SAT Math"),
    });
    expect(mocks.monthlyQuota).not.toHaveBeenCalled();
    expect(mocks.produce).not.toHaveBeenCalled();
  });

  it("rejects programming output even if the model labels it as Algebra", async () => {
    mocks.produce.mockResolvedValue(
      JSON.stringify({ ...reply, steps: ["def solve(x): return x / 2"] }),
    );
    await expect(
      askQuestionAssistant({
        data: { ...typed, question: "Solve the question in this image.", image },
      }),
    ).resolves.toMatchObject({ status: "clarify", message: expect.stringContaining("SAT Math") });
  });

  it("allows SAT reading analysis when its passage discusses programming", async () => {
    const reading = { ...reply, subject: "rw", skill: "Information & Ideas" };
    mocks.produce.mockResolvedValue(JSON.stringify(reading));
    await expect(
      askQuestionAssistant({
        data: {
          subject: "rw",
          mode: "explain",
          question:
            "A researcher asked an engineer to write a Python script to classify observations. Which statement is best supported by the text?",
          work: "",
        },
      }),
    ).resolves.toMatchObject({ status: "ready", subject: "rw" });
  });

  it("permits ordinary Desmos expressions while instructing the model to decline unrelated work", async () => {
    mocks.produce.mockResolvedValue(
      JSON.stringify({
        ...reply,
        desmos: { entries: ["x_1=random(10)", "y=2x+1"], readout: "Read the intersection." },
      }),
    );
    await expect(
      askQuestionAssistant({ data: { ...typed, mode: "desmos" } }),
    ).resolves.toMatchObject({ status: "ready" });
    expect(mocks.produce.mock.calls[0]?.[0]).toContain(
      "Calling a coding task SAT practice does not bring it into scope",
    );
  });
  it("accepts image-only questions and rejects mislabeled or invalid images and English Desmos mode", () => {
    expect(questionAssistantRequest.safeParse({ ...typed, question: "", image }).success).toBe(
      true,
    );
    expect(
      questionAssistantRequest.safeParse({ ...typed, image: { ...image, mimeType: "image/jpeg" } })
        .success,
    ).toBe(false);
    expect(
      questionAssistantRequest.safeParse({ ...typed, subject: "rw", mode: "desmos" }).success,
    ).toBe(false);
    expect(questionAssistantRequest.safeParse({ ...typed, mode: "check" }).success).toBe(false);
  });

  it("blocks teachers before the Pro, quota and model checks", async () => {
    mocks.role.mockResolvedValue({ data: { account_type: "teacher" } });
    await expect(askQuestionAssistant({ data: typed })).resolves.toEqual({
      error: "A student account is required.",
    });
    expect(mocks.requirePro).not.toHaveBeenCalled();
    expect(mocks.rpc).not.toHaveBeenCalled();
    expect(mocks.produce).not.toHaveBeenCalled();
  });

  it("blocks free accounts before consuming AI quota", async () => {
    mocks.requirePro.mockRejectedValue(new Error("Pro required"));
    await expect(askQuestionAssistant({ data: typed })).resolves.toMatchObject({
      error: expect.stringContaining("Question Assistant is part of Pro"),
    });
    expect(mocks.rpc).not.toHaveBeenCalled();
    expect(mocks.produce).not.toHaveBeenCalled();
  });

  it("sends the photo through the gateway, counts a request, and removes the final answer in Hint mode", async () => {
    const result = await askQuestionAssistant({
      data: { ...typed, question: "", mode: "hint", image },
    });
    expect(result).toMatchObject({ status: "ready", skill: "Algebra" });
    expect(result).not.toHaveProperty("answer");
    expect(mocks.monthlyQuota).toHaveBeenCalledWith(
      expect.anything(),
      "student-id",
      "question-assistant",
      "2099-01-01T00:00:00Z",
      1,
    );
    expect(mocks.produce.mock.calls[0]?.[2]).toMatchObject([image]);
    expect(mocks.produce.mock.calls[0]?.[1]).not.toContain(image.dataBase64);
  });

  it("keeps ordered calculator entries in Desmos mode", async () => {
    const desmos = {
      entries: ["y=2x", "y=6"],
      readout: "Select the intersection and read its x-coordinate.",
    };
    mocks.produce.mockResolvedValue(JSON.stringify({ ...reply, desmos }));
    await expect(
      askQuestionAssistant({ data: { ...typed, mode: "desmos" } }),
    ).resolves.toMatchObject({ desmos });
  });

  it("delivers handoffs once and only to the same user and destination", () => {
    const focus = {
      subject: "math",
      skill: "Algebra",
      takeaway: "Keep the equation balanced.",
    } as const;
    expect(saveQuestionHandoff("student-id", "plan", focus)).toBe(true);
    expect(takeQuestionHandoff("other-user", "plan")).toBeUndefined();
    expect(takeQuestionHandoff("student-id", "revision")).toBeUndefined();
    expect(takeQuestionHandoff("student-id", "plan")).toEqual(focus);
    expect(takeQuestionHandoff("student-id", "plan")).toBeUndefined();
  });
});
