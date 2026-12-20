import { useState } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ExamWorkspace } from "@/components/ExamWorkspace";
import { advanceExam, createExam, type ExamState } from "@/lib/exam-engine";

vi.mock("@/components/DesmosGraph", () => ({ DesmosGraph: () => <div>Graphing workspace</div> }));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function Harness({
  initial = createExam("rw", 100000000),
  initialIndex = 0,
  remaining = 1000,
  submit = vi.fn(),
  exit = vi.fn(),
}: {
  initial?: ExamState;
  initialIndex?: number;
  remaining?: number;
  submit?: () => void;
  exit?: () => void;
}) {
  const [exam, setExam] = useState(initial),
    [index, setIndex] = useState(initialIndex);
  return (
    <>
      <ExamWorkspace
        exam={exam}
        index={index}
        remaining={remaining}
        onChange={setExam}
        onNavigate={setIndex}
        onSubmit={submit}
        onExit={exit}
      />
      <output data-testid="state">{JSON.stringify(exam)}</output>
    </>
  );
}
const state = () => JSON.parse(screen.getByTestId("state").textContent!) as ExamState;
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

describe("Dedicated exam workspace", () => {
  it("keeps the math calculator beside the question and alive when collapsed or navigating", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ ...window.matchMedia(""), matches: true });
    render(<Harness initial={createExam("math", 100000000)} />);
    const dock = screen.getByRole("complementary", { name: "Desmos calculator" });
    const graph = within(dock).getByText("Graphing workspace");
    expect(screen.queryByRole("dialog")).toBeNull();
    click("Next");
    expect(
      within(screen.getByRole("complementary", { name: "Desmos calculator" })).getByText(
        "Graphing workspace",
      ),
    ).toBe(graph);
    click("Collapse Desmos calculator");
    expect(dock).not.toBeVisible();
    click("Calculator");
    expect(dock).toBeVisible();
    expect(within(dock).getByText("Graphing workspace")).toBe(graph);
  });
  it("keeps selected answers and review marks when navigating away and back", () => {
    render(<Harness />);
    click(/^Answer A:/);
    click("Mark for Review");
    click("Next");
    click("Back");
    expect(screen.getByRole("button", { name: /^Answer A:/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Marked for Review" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    click("Question 1 of 27");
    expect(
      screen.getByRole("button", { name: "Question 1, answered, marked for review" }),
    ).toBeVisible();
    expect(screen.getByRole("button", { name: "Question 2, unanswered" })).toBeVisible();
  });
  it("eliminates without choosing an answer, and restores an eliminated choice when selected", () => {
    render(<Harness />);
    click("Toggle answer elimination");
    click("Eliminate answer A");
    expect(state().answers).toEqual({});
    expect(screen.getByRole("button", { name: "Restore answer A" })).toBeVisible();
    click(/^Answer A:/);
    expect(state().excluded[state().modules[0]![0]!.id]).toEqual([]);
    expect(screen.getByRole("button", { name: /^Answer A:/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
  it("clears an answer and shows the question as unanswered", () => {
    render(<Harness />);
    click(/^Answer A:/);
    click("Clear answer");
    click("Question 1 of 27");
    expect(state().answers).toEqual({});
    expect(screen.getByRole("button", { name: "Question 1, unanswered" })).toBeVisible();
  });
  it("keeps notes with their question", () => {
    render(<Harness />);
    click("Annotate");
    fireEvent.change(screen.getByLabelText("Your working and reminders"), {
      target: { value: "Check the subject, not the nearest noun." },
    });
    click("Done");
    click("Next");
    click("Back");
    click("Annotate");
    expect(screen.getByLabelText("Your working and reminders")).toHaveValue(
      "Check the subject, not the nearest noun.",
    );
  });
  it("keeps imported underlining visible across a student highlight", () => {
    const exam = createExam("rw", 100000000);
    const [original, ...rest] = exam.modules[0]!;
    const question = {
      ...original!,
      passage: "Read the marked words carefully.",
      underlinedText: "marked words",
    };
    exam.modules[0] = [question, ...rest];
    exam.highlights[question.id] = [{ area: "passage", start: 4, end: 17 }];
    const { container } = render(<Harness initial={exam} />);
    const passage = container.querySelector(".exam-passage-text")!;
    expect(passage.textContent).toBe(question.passage);
    expect(passage.querySelector("mark u")).toHaveTextContent("marked w");
    expect([...passage.querySelectorAll("u")].map((node) => node.textContent).join("")).toBe(
      question.underlinedText,
    );
  });
  it("keeps each marked phrase when a passage repeats the same words", () => {
    const exam = createExam("rw", 100000000);
    const [original, ...rest] = exam.modules[0]!;
    const question = {
      ...original!,
      passage: "A bird, a fish, and a bird.",
      underlinedParts: ["bird", "fish", "bird"],
    };
    exam.modules[0] = [question, ...rest];
    const { container } = render(<Harness initial={exam} />);
    const passage = container.querySelector(".exam-passage-text")!;
    expect(passage.textContent).toBe(question.passage);
    expect([...passage.querySelectorAll("u")].map((node) => node.textContent)).toEqual(
      question.underlinedParts,
    );
  });
  it("saves multiple highlights with separate notes and lets students remove one", () => {
    const { container } = render(<Harness />);
    const passage = container.querySelector(".exam-passage-text")!;
    const selection = window.getSelection()!,
      range = document.createRange();
    range.setStart(passage.firstChild!, 0);
    range.setEnd(passage.firstChild!, 5);
    selection.removeAllRanges();
    selection.addRange(range);
    click("Annotate");
    expect(passage.querySelector("mark")).toHaveTextContent(passage.textContent!.slice(0, 5));
    expect(screen.getByLabelText("Note for highlight 1")).toBeVisible();
    click("Done");
    const prompt = container.querySelector(".exam-prompt")!;
    range.setStart(prompt.firstChild!, 0);
    range.setEnd(prompt.firstChild!, 5);
    selection.addRange(range);
    click("Annotate");
    expect(prompt.querySelector("mark")).toHaveTextContent(prompt.textContent!.slice(0, 5));
    fireEvent.change(screen.getByLabelText("Note for highlight 2"), {
      target: { value: "Track the author’s claim." },
    });
    click("Done");
    click("Next");
    click("Back");
    click("Annotate");
    expect(screen.getByLabelText("Note for highlight 2")).toHaveValue("Track the author’s claim.");
    click("Remove highlight 2");
    click("Done");
    expect(prompt.querySelector("mark")).toBeNull();
    expect(passage.querySelector("mark")).not.toBeNull();
    click("Clear highlights");
    expect(passage.querySelector("mark")).toBeNull();
    // With nothing selected, Annotate just opens the notes.
    click("Annotate");
    expect(screen.getByLabelText("Your working and reminders")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Highlight" })).toBeNull();
  });
  it("requires module review and confirmation before submitting", () => {
    const submit = vi.fn();
    render(<Harness initialIndex={26} submit={submit} />);
    click("Review module");
    expect(screen.getByRole("heading", { name: "Check your work" })).toBeVisible();
    click("Submit module");
    expect(screen.getByRole("dialog")).toHaveTextContent("27 questions are unanswered.");
    expect(submit).not.toHaveBeenCalled();
    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", { name: "Submit module" }),
    );
    expect(submit).toHaveBeenCalledOnce();
  });
  it("returns from module review to a chosen question", () => {
    render(<Harness initialIndex={26} />);
    click("Review module");
    click("Question 4, unanswered");
    expect(screen.getByRole("region", { name: "Question 4" })).toBeVisible();
    expect(screen.queryByRole("heading", { name: "Check your work" })).toBeNull();
  });
  it("forces a hidden timer back into view for the last five minutes", () => {
    const { rerender } = render(<Harness remaining={600} />);
    click("Hide");
    expect(screen.queryByText("10:00")).toBeNull();
    rerender(<Harness remaining={300} />);
    expect(screen.getByText("5:00")).toBeVisible();
    expect(screen.getByRole("button", { name: "Time remaining" })).toBeDisabled();
    expect(
      screen.getByText("5 minutes or less remain in this module. The timer stays visible."),
    ).toBeVisible();
  });
  it("accepts a fractional student-produced response and clears it without making zero", () => {
    const exam = createExam("math", 100000000),
      index = exam.modules[3]!.findIndex((q) => q.input === "number");
    expect(index).toBeGreaterThanOrEqual(0);
    render(<Harness initial={exam} initialIndex={index} />);
    fireEvent.change(screen.getByLabelText("Numeric response"), { target: { value: "3/2" } });
    expect(state().answers[exam.modules[3]![index]!.id]).toBe("3/2");
    click("Clear answer");
    expect(state().answers).toEqual({});
  });
  it("opens the math reference with an accessible dialog and restores focus", () => {
    render(<Harness initial={createExam("math", 100000000)} />);
    click("Reference");
    const reference = screen.getByRole("dialog", { name: "Mathematics reference sheet" });
    expect(within(reference).getAllByRole("img")).toHaveLength(11);
    expect(reference).toHaveTextContent("c² = a² + b²");
    expect(reference).toHaveTextContent("s, s, s√2");
    expect(reference).toHaveTextContent("V = ⅓ℓwh");
    expect(reference).toHaveTextContent("180°");
    click("Close");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("shows save-and-exit confirmation before leaving", () => {
    const exit = vi.fn();
    render(<Harness exit={exit} />);
    click("Save and exit exam");
    expect(exit).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toHaveTextContent("timer continues while you are away");
    click("Keep testing");
    expect(exit).not.toHaveBeenCalled();
    click("Save and exit exam");
    click("Save & exit");
    expect(exit).toHaveBeenCalledOnce();
  });
  it("closes module-one review and tools when the next module starts", () => {
    const exam = createExam("rw", 100000000);
    const props = {
      index: 26,
      remaining: 800,
      onChange: vi.fn(),
      onNavigate: vi.fn(),
      onSubmit: vi.fn(),
      onExit: vi.fn(),
    };
    const { rerender } = render(<ExamWorkspace exam={exam} {...props} />);
    click("Review module");
    click("Submit module");
    rerender(<ExamWorkspace exam={advanceExam(exam)} {...props} index={0} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.queryByText("Check your work")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Module 2");
  });
  it("requests browser fullscreen only when the user chooses it", async () => {
    const request = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(document.documentElement, "requestFullscreen", {
      configurable: true,
      value: request,
    });
    render(<Harness />);
    expect(request).not.toHaveBeenCalled();
    await act(async () => click("Enter fullscreen"));
    expect(request).toHaveBeenCalledOnce();
  });
});
