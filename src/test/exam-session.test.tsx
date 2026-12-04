import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { Route } from "@/routes/mock-exam";
import { advanceExam, createExam, examQuestions, type ExamState } from "@/lib/exam-engine";
import { MATH_BANK, selectModule } from "@/lib/exam-bank";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options, useSearch: () => ({}) }),
  Link: ({ children, to }: { children: ReactNode; to: string }) => <a href={to}>{children}</a>,
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@/hooks/use-pro-access", () => ({
  useProAccess: () => ({ allowed: true, checking: false }),
}));
vi.mock("@/lib/pro-exams.functions", () => ({
  startProExam: async ({ data }: { data: { mode: "full" | "rw" | "math" } }) =>
    createExam(data.mode),
  getProPapers: async () => [],
  startFreeAdaptiveExam: async () => ({ ...createExam("full"), freeAdaptive: true }),
}));
vi.mock("@/lib/exam-credits.functions", () => ({ claimExamCredits: vi.fn() }));
vi.mock("@/lib/referrals.functions", () => ({ claimReferral: vi.fn() }));
vi.mock("@/lib/ai-coach.functions", () => ({ extractPdfQuestions: vi.fn() }));
vi.mock("@/components/PageShell", () => ({
  PageShell: ({ children, title }: { children: ReactNode; title: string }) => (
    <div>
      <h1>{title}</h1>
      {children}
    </div>
  ),
}));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user: null }) }));
vi.mock("@/components/DesmosGraph", () => ({ DesmosGraph: () => <div>Graphing workspace</div> }));
const Session = Route.options.component as () => ReactNode;
const renderSession = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <Session />
    </QueryClientProvider>,
  );
const saved = () => JSON.parse(localStorage.getItem("sel:mock-exam:v1")!) as ExamState;
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-10-09T14:00:00Z"));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Exam sitting lifecycle", () => {
  it("enters the dedicated exam, saves answers, and resumes the exact question", async () => {
    renderSession();
    await act(async () => {
      click("Start full SAT mock");
    });
    expect(screen.getByTestId("exam-workspace")).toBeVisible();
    expect(screen.queryByText("A clear head. A complete test.")).toBeNull();
    click(/^Answer A:/);
    click("Guessed");
    expect(saved().confidence?.[saved().modules[0]![0]!.id]).toBe("guessed");
    click("Next");
    click("Next");
    expect(saved().questionIndex).toBe(2);
    const passage = screen.getByRole("region", { name: "Reading passage" });
    const text = passage.querySelector(".exam-passage-text")!.firstChild!;
    const range = document.createRange();
    range.setStart(text, 0);
    range.setEnd(text, 5);
    window.getSelection()!.removeAllRanges();
    window.getSelection()!.addRange(range);
    click("Highlight");
    click("Annotate");
    fireEvent.change(screen.getByLabelText("Note for highlight 1"), {
      target: { value: "Evidence for the main claim" },
    });
    click("Done");
    click("Save and exit exam");
    click("Save & exit");
    expect(screen.getByRole("button", { name: "Resume exam" })).toBeVisible();
    click("Resume exam");
    expect(screen.getByRole("region", { name: "Question 3" })).toBeVisible();
    click("Annotate");
    expect(screen.getByLabelText("Note for highlight 1")).toHaveValue(
      "Evidence for the main claim",
    );
    click("Done");
    click("Question 3 of 27");
    expect(screen.getByRole("button", { name: "Question 1, answered" })).toBeVisible();
    click("Question 1, answered");
    expect(screen.getByRole("button", { name: "Guessed", pressed: true })).toBeVisible();
    click("Sure");
    expect(saved().confidence?.[saved().modules[0]![0]!.id]).toBe("sure");
  });
  it("automatically submits a timed-out module once and closes its open tool dialog", () => {
    const exam = { ...createExam("rw"), deadline: Date.now() + 1000 };
    localStorage.setItem("sel:mock-exam:v1", JSON.stringify(exam));
    renderSession();
    click("Resume exam");
    click("Directions");
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(saved().stage).toBe(1);
    expect(saved().modules[1]).toHaveLength(27);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Module 2");
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(saved().stage).toBe(1);
    click("Question 1 of 27");
    expect(
      within(screen.getByRole("dialog")).getAllByRole("button", { name: /^Question \d+,/ }),
    ).toHaveLength(27);
    expect(screen.getByRole("dialog")).toHaveTextContent("Only this module is available.");
  });
  it("keeps the deadline running after save-and-exit", async () => {
    renderSession();
    await act(async () => {
      click("Start full SAT mock");
    });
    const deadline = saved().deadline;
    click("Save and exit exam");
    click("Save & exit");
    act(() => {
      vi.advanceTimersByTime(60000);
    });
    click("Resume exam");
    expect(saved().deadline).toBe(deadline);
    expect(screen.getByText("31:00")).toBeVisible();
  });
  it("starts Math automatically when the scheduled break ends", () => {
    const exam = advanceExam(advanceExam(createExam("full")));
    localStorage.setItem(
      "sel:mock-exam:v1",
      JSON.stringify({ ...exam, deadline: Date.now() + 1000 }),
    );
    renderSession();
    click("Resume exam");
    expect(screen.getByRole("heading", { name: "Take a breath." })).toBeVisible();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(saved().stage).toBe(3);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Math: Module 1");
    expect(screen.getByRole("button", { name: "Calculator" })).toBeVisible();
    expect(screen.getByText("35:00")).toBeVisible();
  });
  it("archives the completed sitting once and restores page scrolling", () => {
    const exam = advanceExam(createExam("rw"));
    const question = exam.modules[0]![0]!;
    exam.answers[question.id] = question.answer;
    exam.confidence = { [question.id]: "guessed" };
    exam.times = { [question.id]: 120 };
    localStorage.setItem(
      "sel:mock-exam:v1",
      JSON.stringify({ ...exam, deadline: Date.now() + 1000 }),
    );
    renderSession();
    click("Resume exam");
    expect(document.body.style.overflow).toBe("hidden");
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByRole("heading", { name: "Exam complete. Time to improve." })).toBeVisible();
    const confidenceLink = screen.getByRole("link", { name: "Reading & Writing Module 1, Q1" });
    fireEvent.click(confidenceLink);
    const review = document.getElementById("review-" + question.id)!;
    expect(review).toHaveAttribute("open");
    expect(
      within(review).getByRole("button", { name: "Try a fresh question on this skill" }),
    ).toBeVisible();
    fireEvent.click(within(review).getByRole("button", { name: "Report a question" }));
    fireEvent.change(within(review).getByLabelText("What’s wrong?"), {
      target: { value: "Confusing wording" },
    });
    const draft = within(review)
      .getByRole("link", { name: "Open email draft" })
      .getAttribute("href")!;
    expect(decodeURIComponent(draft)).toContain("Question ID: " + question.id);
    expect(decodeURIComponent(draft)).toContain("Issue: Confusing wording");
    expect(JSON.parse(localStorage.getItem("sel:exam-archive")!)).toHaveLength(1);
    expect(document.body.style.overflow).not.toBe("hidden");
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(JSON.parse(localStorage.getItem("sel:exam-archive")!)).toHaveLength(1);
  });
  it.each([
    ["full", 1600, "1000 / 1600"],
    ["rw", 800, "800 / 800"],
    ["math", 800, "800 / 800"],
  ] as const)("shows estimated %s scores out of %d", (mode, maximum, expected) => {
    let exam = createExam(mode, Date.now(), false, 104729);
    while (exam.stage < (mode === "rw" ? 1 : 4)) exam = advanceExam(exam);
    const questions = examQuestions(exam);
    exam.answers = Object.fromEntries(
      questions.filter((q) => mode !== "full" || q.section === "math").map((q) => [q.id, q.answer]),
    );
    localStorage.setItem(
      "sel:mock-exam:v1",
      JSON.stringify({ ...exam, deadline: Date.now() + 1000 }),
    );
    renderSession();
    click("Resume exam");
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    const score = screen.getByRole("region", { name: "Estimated practice score" });
    expect(score).toHaveTextContent(expected);
    if (maximum === 1600) {
      expect(score).toHaveTextContent("Reading & Writing 200 / 800");
      expect(score).toHaveTextContent("Math 800 / 800");
    }
  });
  it("preserves a local paper's question order and scores its supplied answers", () => {
    const first = createExam("math", Date.now(), false, 104729);
    const second = advanceExam(first);
    const question = {
      ...second.modules[4]![0]!,
      id: "test-imported-question",
      input: "number" as const,
      answer: "72/7",
      acceptedAnswers: ["10.29"],
      artwork: "/__local-question-art/test-imported-question.webp",
    };
    const local = {
      ...first,
      privatePaper: "Local Math paper",
      modules: { ...second.modules, 4: [question, ...second.modules[4]!.slice(1)] },
    };
    local.answers = Object.fromEntries(
      examQuestions(local).map((item) => [
        item.id,
        item.id === question.id ? "10.29" : item.answer,
      ]),
    );
    const started = advanceExam(local);
    expect(started.modules[4]![0]!.id).toBe(question.id);
    localStorage.setItem(
      "sel:mock-exam:v1",
      JSON.stringify({ ...started, deadline: Date.now() + 1000 }),
    );
    renderSession();
    click("Resume exam");
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByRole("region", { name: "Estimated practice score" })).toHaveTextContent(
      "800 / 800",
    );
  });

  it("displays an inscribed circle and formats exponents in a Math sitting", () => {
    const question = MATH_BANK.find((item) => item.id === "module-two-inscribed-circle-1")!;
    const exponent = MATH_BANK.find((item) => item.prompt.includes("^(h/6)"))!;
    const exam = createExam("math");
    exam.modules[3]!.splice(0, 2, question, exponent);
    localStorage.setItem("sel:mock-exam:v1", JSON.stringify(exam));
    const { container } = renderSession();
    click("Resume exam");
    const figure = screen.getByRole("img", { name: /right triangle with an inscribed circle/i });
    expect(figure.querySelector("circle")).toBeInTheDocument();
    expect(figure.querySelector("path")).toBeInTheDocument();
    click("Next");
    expect(Array.from(container.querySelectorAll("sup"), (item) => item.textContent)).toEqual(
      expect.arrayContaining(["(h/6)", "t"]),
    );
  });

  it("includes varied diagrammed geometry on both paths through a Math exam", () => {
    for (let seed = 0; seed < 12; seed++) {
      const first = selectModule("math", 1, seed, []);
      expect(first).toHaveLength(22);
      expect([1, 2]).toContain(first.filter(({ skill }) => /geometry/i.test(skill)).length);
      for (const route of [0, "hard"] as const) {
        const firstIds = first.map(({ id }) => id);
        const second = selectModule("math", 2, seed, firstIds, route);
        expect(second).toHaveLength(22);
        expect(second.filter(({ skill }) => /geometry/i.test(skill)).length).toBeGreaterThanOrEqual(
          2,
        );
        expect(second.some(({ id }) => firstIds.includes(id))).toBe(false);
      }
    }
  });
});
