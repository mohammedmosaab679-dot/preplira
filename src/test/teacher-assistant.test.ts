import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createTeacherDraft } from "@/lib/teacher-assistant.functions";
const mocks = vi.hoisted(() => ({
  role: "teacher",
  owned: true,
  quota: true,
  generate: vi.fn(),
  rpc: vi.fn(),
  tables: vi.fn(),
  saved: vi.fn(),
}));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    const builder = {
      middleware: () => builder,
      validator: () => builder,
      handler: (handler: unknown) => handler,
    };
    return builder;
  },
}));
vi.mock("@/integrations/supabase/auth-middleware", () => ({ requireSupabaseAuth: {} }));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    rpc: async (...args: unknown[]) => {
      mocks.rpc(...args);
      return { data: mocks.quota, error: null };
    },
    from: () => ({
      insert: (data: unknown) => {
        mocks.saved(data);
        return {
          select: () => ({
            single: async () => ({ data: { id: "draft", ...(data as object) }, error: null }),
          }),
        };
      },
    }),
  },
}));
vi.mock("@/lib/ai-gateway.server", () => ({
  generateText: mocks.generate,
  extractJson: JSON.parse,
}));
const run = createTeacherDraft as unknown as (
  args: unknown,
) => Promise<{ error?: string; draft?: unknown }>;
const courseId = "10000000-0000-4000-8000-000000000001",
  fileId = "30000000-0000-4000-8000-000000000001";
const client = {
  from: (table: string) => {
    mocks.tables(table);
    const result = () => ({
      data:
        table === "account_roles"
          ? { account_type: mocks.role }
          : table === "classrooms"
            ? { id: courseId, title: "Grammar", teacher_id: "teacher" }
            : [{ id: fileId, title: "notes.pdf", folder: "General", file_path: "test.pdf" }],
      error: table === "classrooms" && !mocks.owned ? { message: "denied" } : null,
    });
    const builder = {
      select: () => builder,
      eq: () => builder,
      order: () => builder,
      limit: () => builder,
      in: () => builder,
      single: async () => result(),
      then: (resolve: (value: unknown) => unknown) => Promise.resolve(result()).then(resolve),
    };
    return builder;
  },
};
const args = (task = "announcement") => ({
  data: { classId: courseId, task, prompt: "Prepare a useful class update", fileIds: [] },
  context: { userId: "teacher", supabase: client },
});
beforeEach(() => {
  mocks.role = "teacher";
  mocks.owned = true;
  mocks.quota = true;
  mocks.generate.mockResolvedValue(
    JSON.stringify({ kind: "announcement", title: "Class update", body: "Bring your workbook." }),
  );
});
afterEach(() => {
  vi.clearAllMocks();
});
describe("Teacher assistant server checks", () => {
  it("blocks student accounts before spending any AI credits", async () => {
    mocks.role = "student";
    expect((await run(args())).error).toContain("Only teacher accounts");
    expect(mocks.generate).not.toHaveBeenCalled();
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it("rejects courses the teacher does not own", async () => {
    mocks.owned = false;
    expect((await run(args())).error).toContain("course you own");
    expect(mocks.generate).not.toHaveBeenCalled();
  });
  it("keeps the teacher assistant free and saves a draft without publishing", async () => {
    expect((await run(args())).draft).toBeDefined();
    expect(mocks.tables).not.toHaveBeenCalledWith("pro_subscriptions");
    expect(mocks.saved).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "announcement", teacher_id: "teacher", class_id: courseId }),
    );
    expect(mocks.rpc).toHaveBeenCalledWith(
      "consume_ai_quota",
      expect.objectContaining({ _daily_limit: 10 }),
    );
    expect(mocks.tables).not.toHaveBeenCalledWith("classroom_announcements");
  });
  it("stops at the daily limit before model generation", async () => {
    mocks.quota = false;
    expect((await run(args())).error).toContain("10 requests per 24 hours");
    expect(mocks.generate).not.toHaveBeenCalled();
  });
  it("rejects model attempts to change the requested action", async () => {
    mocks.generate.mockResolvedValue(
      JSON.stringify({ kind: "announcement", title: "Wrong action", body: "No sort" }),
    );
    expect((await run(args("sort"))).error).toContain("wrong draft type");
    expect(mocks.saved).not.toHaveBeenCalled();
  });
  it("does not accept unknown file IDs in an organization plan", async () => {
    mocks.generate.mockResolvedValue(
      JSON.stringify({
        kind: "sort",
        title: "Organize files",
        files: [
          { id: "30000000-0000-4000-8000-000000000099", title: "Unknown", folder: "Grammar" },
        ],
      }),
    );
    expect((await run(args("sort"))).error).toContain("unavailable files");
    expect(mocks.saved).not.toHaveBeenCalled();
  });
});
