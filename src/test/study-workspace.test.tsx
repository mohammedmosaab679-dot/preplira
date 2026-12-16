import { act, cleanup, fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { QuestionAttempt } from "@/components/DrillPlayer";
import { VocabularyWorkshop } from "@/components/VocabularyWorkshop";
import { ChallengeDrill } from "@/components/ChallengeDrill";
import { TestDayRehearsal } from "@/components/TestDayRehearsal";
import { StudentSidebar } from "@/components/StudentSidebar";
import { FREE_FULL_TESTS } from "@/lib/exam-engine";
import { ExamLibrary } from "@/components/ExamLibrary";
import { TutorNetwork } from "@/components/TutorNetwork";
import { SchoolCommandCenter } from "@/components/SchoolCommandCenter";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
import { CONTEXT_WORDS, readVocabulary } from "@/lib/vocabulary";
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to,
    search,
    ...rest
  }: {
    children: ReactNode;
    to: string;
    search?: Record<string, string | number>;
  }) => (
    <a
      {...rest}
      href={
        to +
        (search
          ? "?" +
            new URLSearchParams(Object.entries(search).map(([key, value]) => [key, String(value)]))
          : "")
      }
    >
      {children}
    </a>
  ),
}));
vi.mock("@/components/CalculatorDock", () => ({ CalculatorDock: () => null }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@/hooks/use-pro-access", () => ({
  useProAccess: () => ({ allowed: true, checking: false }),
}));
vi.mock("@/lib/pro-exams.functions", () => ({
  getProPapers: async () => (await import("@/lib/exam-library")).OFFICIAL_PAPERS,
}));
beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});
const q = ALL_EXAM_QUESTIONS.find((q) => q.id === "rw-agreement-0")!;

describe("Connected study workspace", () => {
  it("analyzes an imported real cohort file without persisting student rows", async () => {
    render(<SchoolCommandCenter />);
    const file = new File(["results"], "cohort.csv", { type: "text/csv" });
    Object.assign(file, {
      text: async () =>
        "Student,Skill,Correct,Total,Seconds\nA,Transitions,1,2,100\nB,Transitions,8,8,500",
    });
    fireEvent.change(screen.getByLabelText("Import cohort CSV"), { target: { files: [file] } });
    await waitFor(() => expect(screen.getAllByText("90%")).toHaveLength(2));
    expect(screen.getByText(/9\/10 correct/)).toBeInTheDocument();
    expect(localStorage.length).toBe(0);
  });
  it("saves a tutor draft locally and clearly keeps it out of the public directory", () => {
    const { container } = render(<TutorNetwork />);
    fireEvent.change(screen.getByLabelText("Display name"), { target: { value: "Example tutor" } });
    fireEvent.change(screen.getByLabelText("Teaching approach"), {
      target: {
        value: "I teach a clear method and use independent practice to check understanding.",
      },
    });
    fireEvent.change(screen.getByLabelText("Experience & qualifications"), {
      target: { value: "Five years of teaching" },
    });
    fireEvent.change(screen.getByLabelText("Availability"), { target: { value: "Weekends" } });
    fireEvent.click(screen.getByRole("button", { name: /Save local draft/ }));
    expect(JSON.parse(localStorage.getItem("sel:tutor-draft")!).display_name).toBe("Example tutor");
    expect(screen.getByRole("status")).toHaveTextContent("not a public listing");
    expect(container.querySelectorAll("article")).toHaveLength(0);
  });
  it("crosses out an answer without submitting it and permits restoring the choice", () => {
    const answer = vi.fn();
    const { rerender } = render(<QuestionAttempt question={q} value="0" onAnswer={answer} />);
    fireEvent.click(screen.getByRole("button", { name: "Eliminate choices" }));
    fireEvent.click(screen.getByRole("button", { name: "Cross out choice A" }));
    expect(answer).toHaveBeenLastCalledWith("");
    const options = within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole(
      "button",
    );
    expect(options[0]).toBeDisabled();
    expect(options[1]).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Restore choice A" }));
    expect(options[0]).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Cross out choice A" }));
    rerender(<QuestionAttempt question={ALL_EXAM_QUESTIONS[0]!} value="" onAnswer={answer} />);
    expect(
      within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole("button")[0],
    ).toBeEnabled();
  });
  it("finishes five context words and saves spaced reviews, not instant mastery", () => {
    render(<VocabularyWorkshop />);
    fireEvent.click(screen.getByRole("button", { name: /Learn 5 new words/ }));
    for (const word of CONTEXT_WORDS.slice(0, 5)) {
      fireEvent.click(
        within(screen.getByRole("group", { name: "Word meanings" })).getAllByRole("button")[
          word.answer
        ]!,
      );
      expect(screen.getByText(word.clue)).toBeVisible();
      fireEvent.click(screen.getByRole("button", { name: /I understood the clue/ }));
    }
    expect(screen.getByText("5 of 5 meanings found.")).toBeVisible();
    expect(Object.keys(readVocabulary())).toHaveLength(5);
    expect(
      Object.values(readVocabulary()).every(
        (r) => r.level === 1 && Date.parse(r.dueAt) > Date.now(),
      ),
    ).toBe(true);
  });
  it("counts correct guesses as words to revisit rather than confident recall", () => {
    render(<VocabularyWorkshop />);
    fireEvent.click(screen.getByRole("button", { name: /Learn 5 new words/ }));
    const word = CONTEXT_WORDS[0]!;
    fireEvent.click(
      within(screen.getByRole("group", { name: "Word meanings" })).getAllByRole("button")[
        word.answer
      ]!,
    );
    fireEvent.click(screen.getByRole("button", { name: /I guessed/ }));
    expect(readVocabulary()[word.id]!.level).toBe(0);
  });
  it("adds over 5,000 distinct, quizzable words and ranks exact matches first", () => {
    expect(CONTEXT_WORDS.length).toBeGreaterThan(5000);
    expect(new Set(CONTEXT_WORDS.map(({ id }) => id)).size).toBe(CONTEXT_WORDS.length);
    expect(
      CONTEXT_WORDS.every(
        (word) => word.choices.length === 4 && word.choices[word.answer]?.text === word.meaning,
      ),
    ).toBe(true);
    render(<VocabularyWorkshop />);
    fireEvent.change(screen.getByRole("textbox", { name: "Find a vocabulary word" }), {
      target: { value: "PREREQUISITE" },
    });
    expect(
      screen
        .getAllByRole("heading", { level: 3 })
        .find((heading) => heading.textContent === "prerequisite"),
    ).toBeVisible();
    const card = screen.getByRole("heading", { name: "prerequisite" }).parentElement!;
    expect(within(card).getByText("Noun")).toBeVisible();
    const speak = vi.fn();
    vi.stubGlobal("speechSynthesis", { speak, cancel: vi.fn() });
    vi.stubGlobal(
      "SpeechSynthesisUtterance",
      class {
        constructor(public text: string) {}
      },
    );
    try {
      fireEvent.click(
        within(card).getByRole("button", { name: "Hear pronunciation of prerequisite" }),
      );
      expect(speak).toHaveBeenCalledWith(
        expect.objectContaining({ text: "prerequisite", lang: "en-US" }),
      );
    } finally {
      vi.unstubAllGlobals();
    }
    fireEvent.click(within(card).getByRole("button", { name: "Practice question" }));
    expect(screen.getByRole("group", { name: "Word meanings" })).toBeVisible();
  });
  it("can quiz a searched dictionary word", () => {
    render(<VocabularyWorkshop />);
    fireEvent.change(screen.getByRole("textbox", { name: "Find a vocabulary word" }), {
      target: { value: "vitriolic" },
    });
    expect(screen.getByRole("heading", { name: "vitriolic" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Practice question" }));
    expect(screen.getByRole("group", { name: "Word meanings" })).toBeVisible();
  });
  it("automatically checks a time-bank timeout once and preserves a selected answer", () => {
    vi.useFakeTimers();
    const finish = vi.fn();
    render(<ChallengeDrill questions={[q]} mode="time-bank" onExit={vi.fn()} onFinish={finish} />);
    fireEvent.click(
      within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole("button")[
        Number(q.answer)
      ]!,
    );
    act(() => vi.advanceTimersByTime(71000));
    expect(screen.getByText(q.explanation)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: /Finish session/ }));
    expect(finish).toHaveBeenCalledOnce();
    expect(finish.mock.calls[0]![0][0].value).toBe(q.answer);
  });
  it("keeps confidence stakes virtual and records the selected stake", () => {
    const finish = vi.fn();
    render(<ChallengeDrill questions={[q]} mode="confidence" onExit={vi.fn()} onFinish={finish} />);
    fireEvent.click(screen.getByRole("button", { name: /3 · Fairly sure/ }));
    fireEvent.click(
      within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole("button")[
        Number(q.answer)
      ]!,
    );
    fireEvent.click(screen.getByRole("button", { name: /Check answer/ }));
    expect(screen.getByText("23 practice points")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: /Finish session/ }));
    expect(finish.mock.calls[0]![0][0]).toMatchObject({
      stake: 3,
      pointChange: 3,
      confidence: "sure",
    });
  });
  it("starts and completes the rehearsal without requiring the checklist or camera", () => {
    vi.useFakeTimers();
    render(<TestDayRehearsal />);
    const start = screen.getByRole("button", { name: "Start rehearsal" });
    expect(start).toBeEnabled();
    fireEvent.click(start);
    act(() => vi.advanceTimersByTime(120000));
    expect(screen.getByRole("status")).toHaveTextContent("Rehearsal finished.");
    expect(screen.queryByLabelText("Local camera mirror")).toBeNull();
  });
  it("has one left-side section navigation with a selected current section", () => {
    render(<StudentSidebar active="plan" />);
    const nav = screen.getByRole("navigation", { name: "Student dashboard sections" });
    expect(within(nav).getAllByRole("link")).toHaveLength(4);
    expect(within(nav).getByRole("link", { name: /Study plan/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
  it("opens internal free tests, preserves completion by collection and paginates in numeric order", async () => {
    const { container } = render(<ExamLibrary />);
    expect(screen.getAllByRole("link", { name: /Start free test/ })).toHaveLength(12);
    expect(container.querySelector('a[href^="http"]')).toBeNull();
    await waitFor(() => expect(screen.getAllByRole("checkbox")[0]).toBeEnabled());
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);
    expect(JSON.parse(localStorage.getItem("sel:practice-collections-complete")!)).toEqual([
      "full:1",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Full-length Practice Test 13")).toBeVisible();
    fireEvent.change(screen.getByLabelText("Test type"), { target: { value: "math" } });
    expect(screen.getByRole("status")).toHaveTextContent("300 tests");
    expect(screen.getAllByRole("checkbox")[0]).not.toBeChecked();
    fireEvent.change(screen.getByLabelText("Test order"), { target: { value: "reverse" } });
    expect(screen.getAllByRole("heading", { level: 3 })[0]).toHaveTextContent(
      "Math Practice Test 300",
    );
    fireEvent.change(screen.getByLabelText("Test type"), { target: { value: "adaptive" } });
    expect(screen.getAllByRole("link", { name: /Start adaptive/ })).toHaveLength(12);
    expect(screen.getByRole("status")).toHaveTextContent("200 tests");
    for (const [label, mode] of [
      ["English", "rw"],
      ["Math", "math"],
    ] as const) {
      fireEvent.change(screen.getByLabelText("Test type"), {
        target: { value: "adaptive-" + mode },
      });
      expect(screen.getByRole("status")).toHaveTextContent("100 tests");
      expect(screen.getAllByRole("link", { name: /Start adaptive/ })[0]).toHaveAttribute(
        "href",
        expect.stringContaining("mode=" + mode),
      );
    }
    fireEvent.change(screen.getByLabelText("Test type"), { target: { value: "fresh" } });
    expect(screen.getByRole("status")).toHaveTextContent("200 tests");
    expect(screen.getAllByRole("heading", { level: 3 })[0]).toHaveTextContent("New Questions Exam");
    expect(screen.getAllByRole("link", { name: /Start free test/ })[0]).toHaveAttribute(
      "href",
      expect.stringContaining("/mock-exam"),
    );
    fireEvent.change(screen.getByLabelText("Test type"), { target: { value: "full" } });
    fireEvent.change(screen.getByLabelText("Test order"), { target: { value: "reverse" } });
    expect(screen.getAllByRole("heading", { level: 3 })[0]).toHaveTextContent(
      "Full-length Practice Test " + FREE_FULL_TESTS,
    );
  });
});
