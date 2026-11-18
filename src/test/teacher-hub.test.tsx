import { fireEvent, render, screen, cleanup, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { mkdirSync, writeFileSync } from "node:fs";
import { TeachersHub, TeacherWorkspace } from "@/components/TeachersHub";
import { TeacherDraftReview } from "@/components/TeacherAssistant";

const mocks = vi.hoisted(() => ({
  role: "teacher",
  user: true,
  insert: vi.fn(),
  update: vi.fn(),
  rpc: vi.fn(),
  reload: vi.fn(),
  notice: vi.fn(),
  generate: vi.fn(),
  setSelected: vi.fn(),
}));
const course = {
  id: "10000000-0000-4000-8000-000000000001",
  teacher_id: "teacher",
  title: "SAT Reading & Writing · December cohort",
  description: "Clear methods, thoughtful practice, and a confident next step.",
  join_code: "DEC2026A",
  status: "draft",
  enrollment_open: false,
};
const user = {
  id: "teacher",
  email: "teacher@example.test",
  user_metadata: { full_name: "Maya Hassan" },
} as unknown as User;
vi.mock("@/hooks/use-auth", () => ({
  useAuth: () => ({ user: mocks.user ? user : null, loading: false }),
}));
vi.mock("@/hooks/use-account-role", () => ({
  useAccountRole: () => ({ role: mocks.role, roleLoading: false, roleError: "" }),
}));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, ...props }: { children: ReactNode; to: string }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => mocks.generate }));
vi.mock("@/lib/teacher-assistant.functions", () => ({ createTeacherDraft: vi.fn() }));
vi.mock("@/lib/class-game.functions", () => ({
  hostClassGame: vi.fn(),
  enterClassGame: vi.fn(),
  getClassGame: vi.fn(),
  controlClassGame: vi.fn(),
  submitClassAnswer: vi.fn(),
}));
vi.mock("@/lib/social-planner.functions", () => ({ createSocialPlan: vi.fn() }));
vi.mock("@/components/PageShell", () => ({
  PageShell: ({
    children,
    title,
    kicker,
    intro,
  }: {
    children: ReactNode;
    title: string;
    kicker: string;
    intro: string;
  }) => (
    <div className="min-h-screen bg-paper font-body text-ink">
      <header className="border-b border-line px-6 py-5 font-display text-xl">
        Preplira · Teachers Hub
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <p className="lab-eyebrow text-tomato">{kicker}</p>
        <h1 className="mt-4 font-display text-5xl">{title}</h1>
        <p className="mb-9 mt-4 text-sm text-muted-foreground">{intro}</p>
        {children}
      </main>
    </div>
  ),
  LoginGate: () => <p>Log in with a teacher account</p>,
}));
vi.mock("@/hooks/use-teacher-workspace", () => {
  const chain = (table: string) => {
    const result = {
      data: [
        "teacher_posts",
        "teacher_replies",
        "teacher_social_accounts",
        "teacher_content_plans",
        "course_questions",
        "course_question_replies",
      ].includes(table)
        ? []
        : { id: "new-course" },
      error: null,
    };
    const query = {
      select: () => query,
      single: async () => result,
      order: () => query,
      limit: () => query,
      in: () => query,
      eq: () => query,
      insert: (data: unknown) => {
        mocks.insert(table, data);
        return query;
      },
      update: (data: unknown) => {
        mocks.update(table, data);
        return query;
      },
      then: (resolve: (value: unknown) => unknown) => Promise.resolve(result).then(resolve),
    };
    return query;
  };
  return {
    hubDb: () => ({ from: chain, rpc: mocks.rpc }),
    checkHub: (error: { message: string } | null) => {
      if (error) throw new Error(error.message);
    },
    openHubFile: vi.fn(),
    uploadHubFile: vi.fn(),
    useTeacherWorkspace: () => ({
      courses: [course],
      selected: course.id,
      course,
      files: [
        {
          id: "30000000-0000-4000-8000-000000000001",
          title: "Sentence boundaries.pdf",
          folder: "Grammar",
          file_path: "file.pdf",
          created_at: "2026-11-16",
          class_id: course.id,
        },
      ],
      assignments: [
        {
          id: "homework",
          title: "Transitions · explain your choice",
          instructions: "Solve each question and explain the relationship.",
          points: 100,
          due_at: null,
        },
      ],
      announcements: [],
      drafts: [],
      roster: [],
      submissions: [],
      names: {},
      loading: false,
      busy: false,
      notice: "",
      setNotice: mocks.notice,
      setSelected: mocks.setSelected,
      reload: mocks.reload,
      run: async (work: () => Promise<void>) => {
        await work();
        return true;
      },
    }),
  };
});
beforeEach(() => {
  mocks.role = "teacher";
  mocks.user = true;
  mocks.rpc.mockResolvedValue({ error: null, data: "published" });
  mocks.generate.mockResolvedValue({ error: "AI credits unavailable" });
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
describe("Teachers Hub flows", () => {
  it("blocks student accounts from teacher tools", () => {
    mocks.role = "student";
    render(<TeachersHub />);
    expect(screen.getByText(/Your student account can join courses/)).toBeVisible();
    expect(screen.queryByRole("tab")).toBeNull();
    expect(screen.queryByRole("button", { name: "Open teaching assistant" })).toBeNull();
  });
  it("asks signed-out visitors to log in", () => {
    mocks.user = false;
    render(<TeachersHub />);
    expect(screen.getByText("Log in with a teacher account")).toBeVisible();
  });
  it("creates a private draft course, then explicitly opens student enrollment", async () => {
    render(<TeacherWorkspace user={user} />);
    fireEvent.click(screen.getByRole("button", { name: "Create a course" }));
    fireEvent.change(screen.getByLabelText("Course name"), {
      target: { value: "My grammar course" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Create draft course/ }));
    await waitFor(() =>
      expect(mocks.insert).toHaveBeenCalledWith(
        "classrooms",
        expect.objectContaining({
          title: "My grammar course",
          status: "draft",
          enrollment_open: false,
        }),
      ),
    );
    fireEvent.click(screen.getByRole("button", { name: /Publish & open enrollment/ }));
    await waitFor(() =>
      expect(mocks.update).toHaveBeenCalledWith("classrooms", {
        status: "published",
        enrollment_open: true,
      }),
    );
  });
  it("attaches a selected course resource to homework", async () => {
    render(<TeacherWorkspace user={user} />);
    fireEvent.change(screen.getByLabelText("Homework title"), {
      target: { value: "Grammar drill" },
    });
    fireEvent.change(screen.getByLabelText("Instructions"), {
      target: { value: "Explain every answer." },
    });
    fireEvent.change(screen.getByLabelText("Attach a course resource"), {
      target: { value: "30000000-0000-4000-8000-000000000001" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Save homework to course/ }));
    await waitFor(() =>
      expect(mocks.insert).toHaveBeenCalledWith(
        "classroom_assignments",
        expect.objectContaining({
          title: "Grammar drill",
          material_id: "30000000-0000-4000-8000-000000000001",
        }),
      ),
    );
  });
  it("opens the free teacher assistant and keeps failures as visible errors", async () => {
    render(<TeacherWorkspace user={user} />);
    fireEvent.click(screen.getByRole("button", { name: "Open teaching assistant" }));
    expect(screen.getByText(/Free for teacher accounts/)).toBeVisible();
    fireEvent.change(screen.getByLabelText("Ask your teaching assistant"), {
      target: { value: "Make 5 questions on grammar." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Prepare draft/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("AI credits unavailable");
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it("opens the teachers-only social tab", async () => {
    render(<TeacherWorkspace user={user} />);
    fireEvent.click(screen.getByRole("tab", { name: /Social/ }));
    expect(screen.getByLabelText("Your teacher post")).toBeVisible();
    expect(screen.getByRole("tab", { name: /Social/ })).toHaveAttribute("aria-selected", "true");
    await screen.findByText("Start a useful conversation.");
  });
  it("does not publish an AI draft before the teacher chooses Publish", async () => {
    render(
      <TeacherDraftReview
        draft={{
          id: "draft",
          title: "Class update",
          kind: "announcement",
          content: { kind: "announcement", title: "Class update", body: "Bring your workbook." },
          published_at: null,
          created_at: "2026-11-16",
        }}
        onClose={vi.fn()}
        onPublished={vi.fn()}
      />,
    );
    expect(mocks.rpc).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /Publish to this course/ }));
    await waitFor(() =>
      expect(mocks.rpc).toHaveBeenCalledWith("publish_teacher_draft", {
        _draft_id: "draft",
        _due_at: null,
      }),
    );
  });
  it("can export a clearly labeled fixture preview for visual review", () => {
    const { container } = render(<TeacherWorkspace user={user} />);
    expect(screen.getByRole("tab", { name: /Educational/ })).toBeVisible();
    if (process.env["GENERATE_HUB_PREVIEW"] === "1") {
      mkdirSync(".preview", { recursive: true });
      writeFileSync(
        ".preview/teachers-hub.html",
        `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/src/styles.css?direct"><title>Teachers Hub design preview</title></head><body><div style="padding:10px;text-align:center;background:#e9d78c;color:#18271f;font:12px sans-serif">DESIGN PREVIEW · Sample course only · Sign in to use real teacher tools</div>${container.innerHTML}</body></html>`,
      );
    }
  });
});
