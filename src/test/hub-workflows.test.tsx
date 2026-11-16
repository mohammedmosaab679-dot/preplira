import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { StudentClassroom } from "@/components/StudentClassroom";
import { SocialPlanner } from "@/components/SocialPlanner";
import { socialAccountSchema, socialPlanSchema } from "@/lib/social-planner";
const mocks = vi.hoisted(() => ({
  rows: {} as Record<string, Record<string, unknown>[]>,
  writes: vi.fn(),
  rpc: vi.fn(),
  generate: vi.fn(),
  copy: vi.fn(),
}));
const course = "10000000-0000-4000-8000-000000000001",
  accountId = "40000000-0000-4000-8000-000000000001";
const user = { id: "student", user_metadata: { full_name: "Sam" } } as unknown as User;
const account = {
  id: accountId,
  teacher_id: user.id,
  platform: "Instagram",
  display_name: "Sam teaches SAT",
  profile_url: "https://www.instagram.com/example/",
  audience: "SAT students",
  voice: "Clear and warm",
  goal: "Teach and welcome new students",
};
const plan = {
  id: "plan",
  account_id: accountId,
  title: "A week of useful SAT posts",
  status: "draft",
  created_at: "2026-11-16",
  content: {
    title: "A week of useful SAT posts",
    strategy: "Lead with useful explanations.",
    recommendations: ["Use a clear visual example.", "Invite students to explain their reasoning."],
    posts: [1, 2, 3].map((day) => ({
      day,
      format: "Carousel",
      hook: `Useful idea ${day}`,
      caption: "Explain the rule with an original example.",
      visual: "Slide 1: a question. Slide 2: the rule.",
      callToAction: "Save this for your next practice session.",
      hashtags: ["SAT", "SATPrep"],
    })),
  },
};
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user, loading: false }) }));
vi.mock("@/hooks/use-account-role", () => ({
  useAccountRole: () => ({ role: "student", roleLoading: false, roleError: "" }),
}));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: ReactNode; to: string }) => <a href={to}>{children}</a>,
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => mocks.generate }));
vi.mock("@/lib/social-planner.functions", () => ({ createSocialPlan: vi.fn() }));
vi.mock("@/components/PageShell", () => ({
  PageShell: ({ children, title }: { children: ReactNode; title: string }) => (
    <main>
      <h1>{title}</h1>
      {children}
    </main>
  ),
  LoginGate: () => null,
}));
vi.mock("@/hooks/use-teacher-workspace", () => ({
  checkHub: (error: { message: string } | null) => {
    if (error) throw new Error(error.message);
  },
  openHubFile: vi.fn(),
  hubDb: () => ({
    rpc: mocks.rpc,
    from: (table: string) => {
      let inserted: Record<string, unknown> | null = null;
      const filters: Record<string, unknown> = {};
      const query = {
        select: () => query,
        eq: (key: string, value: unknown) => {
          filters[key] = value;
          return query;
        },
        order: () => query,
        limit: () => query,
        insert: (data: Record<string, unknown>) => {
          mocks.writes(table, data);
          inserted = {
            id:
              table === "teacher_social_accounts"
                ? "40000000-0000-4000-8000-000000000001"
                : `item-${(mocks.rows[table] ?? []).length}`,
            ...data,
          };
          (mocks.rows[table] ??= []).push(inserted);
          return query;
        },
        update: (data: Record<string, unknown>) => {
          mocks.writes(table, data);
          return query;
        },
        single: async () => ({ data: inserted, error: null }),
        then: (resolve: (value: unknown) => unknown) =>
          Promise.resolve({
            data: (mocks.rows[table] ?? []).filter((row) =>
              Object.entries(filters).every(([key, value]) => !(key in row) || row[key] === value),
            ),
            error: null,
          }).then(resolve),
      };
      return query;
    },
  }),
}));
beforeEach(() => {
  mocks.rows = {
    classrooms: [
      { id: course, title: "Grammar course", description: "Build a method", status: "published" },
    ],
    classroom_assignments: [
      {
        id: "hw",
        class_id: course,
        title: "Explain your answer",
        instructions: "Show your reasoning",
        points: 100,
        due_at: null,
        material_id: null,
      },
    ],
    classroom_announcements: [
      { id: "news", class_id: course, title: "Welcome to class", body: "Bring your workbook." },
    ],
  };
  mocks.rpc.mockResolvedValue({
    data: [
      { id: course, title: "Grammar course", description: "Build a method", teacher_name: "Maya" },
    ],
    error: null,
  });
  mocks.generate.mockResolvedValue({ plan });
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: mocks.copy.mockResolvedValue(undefined) },
  });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.clearAllMocks();
});
describe("Student Hub", () => {
  it("browses listed courses and opens an enrolled course with homework and announcements", async () => {
    render(<StudentClassroom />);
    expect(await screen.findByText("Welcome to class")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Browse courses" }));
    expect(await screen.findByRole("button", { name: "Open my course" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Open my course" }));
    expect(await screen.findByText("Bring your workbook.")).toBeVisible();
    expect(screen.getByLabelText("Your response")).toBeVisible();
  });
  it("submits homework and lets enrolled students ask a course question", async () => {
    render(<StudentClassroom />);
    fireEvent.change(await screen.findByLabelText("Your response"), {
      target: { value: "I used the contrast between the ideas." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Submit homework/ }));
    await waitFor(() =>
      expect(mocks.writes).toHaveBeenCalledWith(
        "classroom_submissions",
        expect.objectContaining({
          student_id: user.id,
          body: "I used the contrast between the ideas.",
        }),
      ),
    );
    fireEvent.change(screen.getByLabelText("Course question title"), {
      target: { value: "Why is this a contrast?" },
    });
    fireEvent.change(screen.getByLabelText("Course question details"), {
      target: { value: "I thought it was an example." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Ask the course/ }));
    await waitFor(() =>
      expect(mocks.writes).toHaveBeenCalledWith(
        "course_questions",
        expect.objectContaining({
          class_id: course,
          author_id: user.id,
          title: "Why is this a contrast?",
        }),
      ),
    );
  });
  it("preserves an unfinished homework response when course information refreshes", async () => {
    render(<StudentClassroom />);
    fireEvent.change(await screen.findByLabelText("Your response"), {
      target: { value: "My unfinished explanation" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Refresh" }));
    await act(async () => {
      await Promise.resolve();
    });
    expect(screen.getByLabelText("Your response")).toHaveValue("My unfinished explanation");
  });
});
describe("Social content planner", () => {
  it("saves a profile URL and private brand details", async () => {
    render(<SocialPlanner user={user} />);
    fireEvent.change(screen.getByLabelText("Account name"), { target: { value: "My SAT page" } });
    fireEvent.change(screen.getByLabelText("Profile URL"), {
      target: { value: account.profile_url },
    });
    fireEvent.click(screen.getByRole("button", { name: /Save account details/ }));
    await waitFor(() =>
      expect(mocks.writes).toHaveBeenCalledWith(
        "teacher_social_accounts",
        expect.objectContaining({ profile_url: account.profile_url, teacher_id: user.id }),
      ),
    );
  });
  it("prepares a creative plan and copies captions without posting to an external app", async () => {
    mocks.rows["teacher_social_accounts"] = [account];
    render(<SocialPlanner user={user} />);
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Create content plan/ })).toBeEnabled(),
    );
    fireEvent.change(screen.getByLabelText("Social content brief"), {
      target: { value: "Create three engaging SAT tips." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Create content plan/ }));
    expect(await screen.findByText("Useful idea 1")).toBeVisible();
    expect(mocks.generate).toHaveBeenCalledWith({
      data: { accountId, brief: "Create three engaging SAT tips." },
    });
    fireEvent.click(screen.getAllByRole("button", { name: "Copy caption" })[0]!);
    await waitFor(() =>
      expect(mocks.copy).toHaveBeenCalledWith(expect.stringContaining("#SAT #SATPrep")),
    );
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it("rejects unsafe profile URLs and invalid content calendars", () => {
    expect(
      socialAccountSchema.safeParse({ ...account, profile_url: "javascript:alert(1)" }).success,
    ).toBe(false);
    expect(
      socialAccountSchema.safeParse({ ...account, profile_url: "https://user:secret@example.com" })
        .success,
    ).toBe(false);
    const invalid = {
      ...plan.content,
      posts: plan.content.posts.map((post) => ({ ...post, day: 1 })),
    };
    expect(socialPlanSchema.safeParse(invalid).success).toBe(false);
  });
});
