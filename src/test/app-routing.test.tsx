import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
import * as auth from "@/hooks/use-auth";
import * as account from "@/hooks/use-account-role";
import { LESSON_CONTENT } from "@/lib/lesson-content";

import { routeTree } from "@/routeTree.gen";
vi.mock("@/components/DesmosGraph", () => ({
  DesmosGraph: ({ slider }: { slider?: { start: number } }) => (
    <div>{slider ? "Slider k = " + slider.start : "Graphing workspace"}</div>
  ),
}));

Object.assign(routeTree.options, {
  shellComponent: ({ children }: { children: import("react").ReactNode }) => <>{children}</>,
});

async function renderAt(path: string) {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  return { ...render(<RouterProvider router={router} />), router };
}
beforeEach(() => localStorage.clear());

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// The test harness renders client routes without the server document shell.
describe("App routing", () => {
  it("opens a blank Desmos coach and reveals one calculator entry at a time", async () => {
    await renderAt("/desmos-practice?section=Tilde%20Trick");
    fireEvent.click(await screen.findByRole("button", { name: "Start Desmos Coach" }));
    expect(screen.getByText("Graphing workspace")).toBeVisible();
    expect(screen.queryByText(/Enter .* on its own line/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next hint" }));
    expect(screen.getByText("x₁=[-2,-1,0,1,2]")).toBeVisible();
    expect(screen.queryByRole("heading", { name: "Worked solution" })).not.toBeInTheDocument();
  });
  it("opens a slider setup without initializing it at the solution", async () => {
    await renderAt("/desmos-practice?section=Slider%20Intersections");
    expect(await screen.findByRole("heading", { name: "Touch the vertex" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Open slider setup" }));
    expect(screen.getByText("Slider k = 0")).toBeVisible();
    fireEvent.change(screen.getByRole("textbox", { name: "Your answer" }), {
      target: { value: "-3.5" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
    expect(screen.getByText("Correct.")).toBeVisible();
  });

  it("opens directly to 100 source adaptations and keeps their topic drills in scope", async () => {
    await renderAt("/practice?view=bank&subject=math&source=adapted");
    expect(await screen.findByText("100 matching questions")).toBeVisible();
    expect(screen.getByLabelText("Question source")).toHaveValue("adapted");
    fireEvent.click(screen.getByText("Practice by topic"));
    expect(screen.getByText("This drill draws from the source adaptations.")).toBeVisible();
  });
  it("opens the updated classroom tools after the account check finishes", async () => {
    await renderAt("/classroom");
    fireEvent.click(await screen.findByText("Explore our school and teaching tools"));
    await waitFor(() => expect(screen.getByText("School & cohort command center")).toBeVisible());
    expect(screen.getByText("Tutor network & partnership profiles")).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Good homework starts with a clear goal." }),
    ).toBeVisible();
  });
  it("opens progress and backup inside the same student sidebar", async () => {
    await renderAt("/dashboard?view=progress");
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "New device. Same momentum." })).toBeVisible(),
    );
    expect(screen.getByRole("link", { name: /Progress & backup/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("button", { name: /Download my backup/ })).toBeVisible();
  });
  it("opens the share link on the public homepage", async () => {
    const { router } = await renderAt("/");
    expect(router.state.location.pathname).toBe("/home");
  });

  it("offers log in with a create-account option", async () => {
    await renderAt("/auth");
    expect(screen.getByRole("heading", { name: "Welcome back" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Create an account" }));
    expect(screen.getByRole("heading", { name: "Create your account" })).toBeVisible();
  });

  it("renders nested practice with an actual start action", async () => {
    await renderAt("/practice/standard-english");
    expect(screen.getByRole("button", { name: "Start practice" })).toBeVisible();
  });
  it("renders guided lessons with a check question", async () => {
    await renderAt("/lesson/agreement");
    expect(screen.getByRole("heading", { name: "Check your understanding" })).toBeVisible();
  });
  it("teaches the solution, explains wrong choices, and requires both correct checks for completion", async () => {
    const { container, router } = await renderAt("/lesson/agreement");
    const complete = screen.getByRole("button", { name: "Mark lesson complete" });
    expect(complete).toBeDisabled();
    const worked = container.querySelector("#examples details")!;
    fireEvent.click(within(worked as HTMLElement).getByText("Show the step-by-step solution"));
    expect(worked).toHaveAttribute("open");
    expect(within(worked as HTMLElement).getByText("Why each answer works or fails")).toBeVisible();
    const checks = container.querySelectorAll("#practice section");
    const first = within(checks[0] as HTMLElement);
    fireEvent.click(first.getAllByRole("radio")[0]!);
    fireEvent.click(first.getByRole("button", { name: "Check answer" }));
    expect(first.getByText("Not quite. Here’s the deciding clue.")).toBeVisible();
    expect(first.getByText("Each is singular even though proposals is plural.")).toBeVisible();
    expect(complete).toBeDisabled();
    fireEvent.click(first.getByRole("button", { name: "Try this question again" }));
    fireEvent.click(first.getAllByRole("radio")[LESSON_CONTENT["agreement"]!.checks[0]!.answer]!);
    fireEvent.click(first.getByRole("button", { name: "Check answer" }));
    expect(screen.getByText("1 of 2 checks solved")).toBeVisible();
    expect(complete).toBeDisabled();
    const second = within(checks[1] as HTMLElement);
    fireEvent.click(second.getAllByRole("radio")[LESSON_CONTENT["agreement"]!.checks[1]!.answer]!);
    fireEvent.click(second.getByRole("button", { name: "Check answer" }));
    expect(complete).toBeEnabled();
    fireEvent.click(complete);
    expect(JSON.parse(localStorage.getItem("sel:lessons")!)).toContain("agreement");
    fireEvent.click(screen.getByRole("link", { name: "All lessons" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/learn"));
    expect(screen.getByText("1 of 18 completed")).toBeVisible();
  });
  it("resumes solved checks and resets answers when moving to a different lesson", async () => {
    localStorage.setItem("sel:lesson-checks:v2", JSON.stringify({ agreement: [0] }));
    const { container, router } = await renderAt("/lesson/agreement");
    expect(screen.getByText("1 of 2 checks solved")).toBeVisible();
    fireEvent.click(container.querySelector<HTMLInputElement>('#practice input[type="radio"]')!);
    fireEvent.click(screen.getByRole("link", { name: "Next: Verb tense & sentence structure" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/lesson/verb-forms"));
    expect(screen.getByText("0 of 2 checks solved")).toBeVisible();
    expect(container.querySelectorAll("#practice input:checked")).toHaveLength(0);
  });
  it("keeps the resource shelf and search free of videos and redirects old video links to lessons", async () => {
    const { router } = await renderAt("/videos");
    expect(router.state.location.pathname).toBe("/learn");
    expect(screen.queryByText("Video library")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Resources" }));
    await waitFor(() => expect(screen.getByText("Test-day strategies")).toBeVisible());
    expect(screen.queryByText("Video library")).not.toBeInTheDocument();
    expect(document.querySelector('iframe[src*="youtube"]')).toBeNull();
  });
  it("filters grammar lessons without creating additional navigation tabs", async () => {
    await renderAt("/learn");
    fireEvent.click(screen.getByRole("button", { name: "Grammar" }));
    expect(screen.getByRole("heading", { name: "Modifiers & logical comparisons" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Pronouns & possession" })).toBeVisible();
    expect(
      screen.queryByRole("heading", { name: "Cross-text connections" }),
    ).not.toBeInTheDocument();
    expect(
      within(screen.getByRole("navigation", { name: "Primary" })).getAllByRole("button"),
    ).toHaveLength(4);
  });
  it("explains all four graphing strategies and resets independent practice between them", async () => {
    await renderAt("/learn?view=math");
    const strategies = [
      ["Find an intersection", "The intersection is (2, 5). So x = 2 and y = 5.", 1],
      ["Read the roots", "The roots are x = 2 and x = 3.", 2],
      ["Build an exponential model", "P(4) ≈ 128.145. About 128 organisms in this model.", 0],
      ["Evaluate a function", "f(−2) = 21.", 3],
    ] as const;
    for (const [title, result, correctIndex] of strategies) {
      fireEvent.click(screen.getByRole("button", { name: new RegExp(title) }));
      expect(document.querySelectorAll('input[type="radio"]:checked')).toHaveLength(0);
      fireEvent.click(screen.getByRole("button", { name: "Check the result" }));
      expect(screen.getByText(result)).toBeVisible();
      expect(screen.getByRole("heading", { name: "Verify it with algebra" })).toBeVisible();
      fireEvent.click(screen.getAllByRole("radio")[correctIndex]!);
      fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
      expect(screen.getByText("Correct. Now check your reasoning.")).toBeVisible();
    }
  });
  it("opens global keyboard search and finds a focused lesson without opening Explore", async () => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    const scroll = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = () => {};
    await renderAt("/home");
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(screen.getByRole("dialog", { name: "Find your next step." })).toBeVisible();
    fireEvent.change(screen.getByRole("combobox", { name: "Search pages and lessons" }), {
      target: { value: "Subject–verb agreement" },
    });
    await waitFor(() =>
      expect(screen.getByRole("option", { name: /Subject–verb agreement/ })).toBeVisible(),
    );
    fireEvent.click(screen.getByRole("option", { name: /Subject–verb agreement/ }));
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "Check your understanding" })).toBeVisible(),
    );
    HTMLElement.prototype.scrollIntoView = scroll;
    vi.unstubAllGlobals();
  });
  it("renders all new study destinations through the actual route tree", async () => {
    for (const [path, heading] of [
      ["/training", "Your practice, in one place."],
      ["/question-bank", "Your practice, in one place."],
      ["/revision", "Turn mistakes into progress."],
      ["/rule-lab", "See the rule in action."],
      ["/review-plan", "A plan you can follow."],
      ["/vocab", "Vocab"],
    ]) {
      await renderAt(path!);
      expect(screen.getByRole("heading", { level: 1, name: heading! })).toBeVisible();
      cleanup();
    }
  });
  it("groups study destinations under Prep and routes directly to competitive modes", async () => {
    const { router } = await renderAt("/home");
    const primary = within(screen.getByRole("navigation", { name: "Primary" }));
    const prep = primary.getByRole("button", { name: "Prep" });
    const competitiveButton = primary.getByRole("button", { name: "Competitive" });
    const pro = primary.getByRole("link", { name: "Pro" });
    expect(competitiveButton.nextElementSibling).toBe(pro);
    expect(pro).toHaveAttribute("href", "/pro");
    fireEvent.keyDown(prep, { key: "Enter" });
    const prepMenu = within(await screen.findByRole("menu"));
    expect(prepMenu.queryByRole("menuitem", { name: "AI Question Assistant" })).toBeNull();
    for (const label of ["English", "Math", "Vocab", "Question Bank"]) {
      expect(prepMenu.getByRole("menuitem", { name: new RegExp(`^${label}`) })).toBeVisible();
    }
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    fireEvent.keyDown(primary.getByRole("button", { name: "Exam Center" }), { key: "Enter" });
    const exams = within(await screen.findByRole("menu"));
    for (const label of ["Exam Center", "Hard Module 2", "PDF to exam", "Practice exams"]) {
      expect(exams.getByRole("menuitem", { name: new RegExp(`^${label}`) })).toBeVisible();
    }
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    fireEvent.keyDown(primary.getByRole("button", { name: "AI Tools" }), { key: "Enter" });
    const ai = within(await screen.findByRole("menu"));
    for (const label of ["AI Chatbot", "Score Boost"]) {
      expect(ai.getByRole("menuitem", { name: new RegExp(`^${label}`) })).toBeVisible();
    }
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    fireEvent.keyDown(primary.getByRole("button", { name: "Competitive" }), { key: "Enter" });
    const competitive = within(await screen.findByRole("menu"));
    expect(competitive.getByRole("menuitem", { name: /^Tournaments/ })).toHaveAttribute(
      "href",
      "/tournaments",
    );
    expect(competitive.getByRole("menuitem", { name: /^Credit Store/ })).toHaveAttribute(
      "href",
      "/credit-store",
    );
    fireEvent.click(competitive.getByRole("menuitem", { name: /^Full-length Face-off/ }));
    expect(
      await screen.findByRole("heading", { level: 1, name: "Full-length Face-off" }),
    ).toBeVisible();
    expect(router.state.location.search).toMatchObject({ mode: "full" });
    const sidebar = within(screen.getByRole("navigation", { name: "Site sections" }));
    expect(sidebar.getByRole("link", { name: /^Full-length Face-off/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
  it("opens the student-only Question Assistant from AI Tools", async () => {
    vi.spyOn(auth, "useAuth").mockReturnValue({
      user: { id: "student-test", user_metadata: {} } as NonNullable<
        ReturnType<typeof auth.useAuth>["user"]
      >,
      loading: false,
      session: null,
    });
    vi.spyOn(account, "useAccountRole").mockReturnValue({
      role: "student",
      roleError: "",
      roleLoading: false,
    });
    const { router } = await renderAt("/home");
    const prep = within(screen.getByRole("navigation", { name: "Primary" })).getByRole("button", {
      name: "AI Tools",
    });
    fireEvent.keyDown(prep, { key: "Enter" });
    const assistant = within(await screen.findByRole("menu")).getByRole("menuitem", {
      name: "AI Question Assistant",
    });
    fireEvent.keyDown(assistant, { key: "ArrowRight" });
    fireEvent.click(await screen.findByRole("menuitem", { name: "Math" }));
    await waitFor(() => expect(router.state.location.search).toMatchObject({ assistant: true }));
    expect(router.state.location.pathname).toBe("/math");
    await waitFor(() =>
      expect(document.querySelector("#ai-question-assistant details")).toHaveAttribute("open"),
    );
  });
  it("switches daily training and question bank inside a single practice page", async () => {
    const { router } = await renderAt("/practice");
    expect(screen.getByRole("button", { name: "Start today’s training" })).toBeVisible();
    fireEvent.click(
      within(screen.getByRole("navigation", { name: "Practice options" })).getByRole("link", {
        name: "Question bank",
      }),
    );
    await waitFor(() => expect(screen.getByLabelText("Search questions")).toBeVisible());
    expect(router.state.location.pathname).toBe("/practice");
    expect(router.state.location.search).toMatchObject({ view: "bank" });
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("navigation", { name: "Primary" })).toHaveLength(1);
  });
  it("preserves selected questions in a legacy shared drill link", async () => {
    const id = ALL_EXAM_QUESTIONS[0]!.id;
    const { router } = await renderAt(`/question-bank?ids=${id},unknown,${id}`);
    await waitFor(() => expect(screen.getByText("1 question selected")).toBeVisible());
    expect(router.state.location.pathname).toBe("/practice");
    expect(router.state.location.search).toMatchObject({
      view: "bank",
      ids: `${id},unknown,${id}`,
    });
    expect(screen.getByRole("button", { name: "Start my drill" })).toBeEnabled();
  });
  it("merges Mistake Lab into Dashboard revision and keeps its AI coach", async () => {
    const { router } = await renderAt("/mistake-lab");
    expect(router.state.location.pathname).toBe("/dashboard");
    expect(router.state.location.search).toMatchObject({ view: "revision" });
    expect(screen.getByText("Bring another question to the AI coach +")).toBeInTheDocument();
    const prep = within(screen.getByRole("navigation", { name: "Primary" })).getByRole("button", {
      name: "Prep",
    });
    fireEvent.keyDown(prep, { key: "Enter" });
    expect(
      within(await screen.findByRole("menu")).getByRole("menuitem", { name: /^Dashboard/ }),
    ).toHaveAttribute("aria-current", "page");
  });
  it("keeps Desmos strategies inside Learn and opens a separate guarded Teachers Hub", async () => {
    const math = await renderAt("/math-lab");
    expect(math.router.state.location.pathname).toBe("/learn");
    expect(screen.getByRole("heading", { name: "Find an intersection" })).toBeVisible();
    cleanup();
    const teacher = await renderAt("/teacher");
    expect(teacher.router.state.location.pathname).toBe("/teacher");
    expect(await screen.findByRole("heading", { name: "The Teachers Hub." })).toBeVisible();
    expect(screen.getAllByRole("navigation", { name: "Primary" })).toHaveLength(1);
  });
  it("closes the mobile navigation with Escape and restores focus", async () => {
    await renderAt("/home");
    const toggle = screen.getByRole("button", { name: "Open navigation" });
    fireEvent.click(toggle);
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).toBeNull();
    expect(toggle).toHaveFocus();
  });
  it("opens an old official-resource link at the right expanded shelf", async () => {
    const { router } = await renderAt("/exams");
    expect(router.state.location.pathname).toBe("/learn");
    expect(router.state.location.search).toMatchObject({ view: "resources", resource: "official" });
    expect(screen.getByRole("heading", { name: "Official practice" })).toBeVisible();
    expect(screen.queryByText("Video library")).not.toBeInTheDocument();
  });
  it("opens the English reading set with all eight credited passages selected", async () => {
    const { router } = await renderAt("/english");
    fireEvent.click(screen.getByRole("link", { name: "Open the reading set" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/practice"));
    await waitFor(() => expect(screen.getByText("8 questions selected")).toBeVisible());
    fireEvent.click(screen.getByRole("button", { name: "Start my drill" }));
    expect(await screen.findByText("Jane Austen, Pride and Prejudice (1813)")).toBeVisible();
  });
  it("renders the not-found route", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => undefined);

    const { container } = await renderAt("/this-route-does-not-exist");

    await waitFor(() => expect(screen.getByRole("heading", { level: 1 })).toBeVisible());
  });
});
