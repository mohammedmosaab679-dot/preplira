import { describe, it, expect } from "vitest";
import { teacherDraftSchema, draftStudentText, validateHubFile } from "@/lib/teacher-hub";
import { parseQuestionImport, IMPORT_EXAMPLE } from "@/lib/question-import";
import { requirePro } from "@/lib/pro-access.server";
import type { SupabaseClient } from "@supabase/supabase-js";
describe("Teacher draft validation", () => {
  it("rejects invalid exams before publishing", () => {
    expect(
      teacherDraftSchema.safeParse({
        kind: "exam",
        title: "Bad exam",
        instructions: "",
        questions: [{ prompt: "Question", options: ["1"], answer: 7, explanation: "Wrong" }],
      }).success,
    ).toBe(false);
  });
  it("formats student exam text without leaking private answer keys", () => {
    const text = draftStudentText({
      kind: "exam",
      title: "Exam",
      instructions: "Answer carefully",
      questions: [
        {
          passage: "",
          prompt: "Choose the answer",
          options: ["A", "B", "C", "D"],
          answer: 1,
          explanation: "PRIVATE_KEY",
        },
      ],
    });
    expect(text).toContain("Choose the answer");
    expect(text).not.toContain("PRIVATE_KEY");
    expect(text).not.toContain("explanation");
  });
  it("rejects unsupported and oversized uploads", () => {
    expect(() => validateHubFile(new File(["script"], "script.exe"))).toThrow();
    const file = new File(["a"], "notes.pdf");
    Object.defineProperty(file, "size", { value: 16 * 1024 * 1024 });
    expect(() => validateHubFile(file)).toThrow();
  });
});
describe("Question imports", () => {
  it("imports and namespaces a valid attributed question pack", () => {
    const pack = parseQuestionImport(IMPORT_EXAMPLE);
    expect(pack[0]!.id).toBe("import:math-001");
    expect(pack[0]!.sourceName).toBe("My original SAT questions");
  });
  it("rejects invalid answer indexes and duplicate IDs", () => {
    const pack = JSON.parse(IMPORT_EXAMPLE);
    pack.questions[0].answer = "4";
    expect(() => parseQuestionImport(JSON.stringify(pack))).toThrow();
    pack.questions[0].answer = "2";
    pack.questions.push(pack.questions[0]);
    expect(() => parseQuestionImport(JSON.stringify(pack))).toThrow();
  });
});
describe("Paid exam entitlement", () => {
  const client = (data: unknown, error: unknown = null) =>
    ({
      from: () => ({
        select: () => ({ eq: () => ({ maybeSingle: async () => ({ data, error }) }) }),
      }),
    }) as unknown as SupabaseClient;
  it("blocks missing, expired, canceled, and failed subscriptions", async () => {
    for (const data of [
      null,
      { status: "active", current_period_end: "2000-01-01" },
      { status: "canceled", current_period_end: "2099-01-01" },
    ])
      await expect(requirePro(client(data), "student")).rejects.toThrow("Pro subscription");
    await expect(
      requirePro(client(null, new Error("database failure")), "student"),
    ).rejects.toThrow();
  });
  it("accepts an active paid period", async () => {
    await expect(
      requirePro(client({ status: "active", current_period_end: "2099-01-01" }), "student"),
    ).resolves.toMatchObject({ status: "active", current_period_end: "2099-01-01" });
  });
});
