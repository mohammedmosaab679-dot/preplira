import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuestionAttempt } from "@/components/DrillPlayer";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";

const { graph, create } = vi.hoisted(() => {
  const graph = {
    destroy: vi.fn(),
    setExpression: vi.fn(),
    setMathBounds: vi.fn(),
    getState: vi.fn(),
    setState: vi.fn(),
    observeEvent: vi.fn(),
    resize: vi.fn(),
  };
  return { graph, create: vi.fn(() => graph) };
});
vi.mock("@/lib/desmos", () => ({ loadDesmos: async () => ({ GraphingCalculator: create }) }));
beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
  graph.getState.mockReturnValue({ expressions: [{ id: "working", latex: "y=2x+1" }] });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Calculator alongside practice", () => {
  it("keeps graph working through collapse and a new question, and restores it on return", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ ...window.matchMedia(""), matches: true });
    const questions = ALL_EXAM_QUESTIONS.filter((q) => q.section === "math");
    const props = { value: "", onAnswer: vi.fn(), calculatorKey: "test:math-working" };
    const { rerender } = render(<QuestionAttempt question={questions[0]!} {...props} />);
    await waitFor(() => expect(create).toHaveBeenCalledOnce());
    expect(screen.getByRole("complementary", { name: "Desmos calculator" })).toBeVisible();
    const change = graph.observeEvent.mock.calls.find(
      (call) => call[0] === "change",
    )![1] as () => void;
    act(() => change());
    expect(JSON.parse(localStorage.getItem("test:math-working")!)).toEqual(graph.getState());
    fireEvent.click(screen.getByRole("button", { name: "Collapse Desmos calculator" }));
    fireEvent.click(screen.getByRole("button", { name: "Show Desmos" }));
    rerender(<QuestionAttempt question={questions[1]!} {...props} />);
    expect(create).toHaveBeenCalledOnce();
    expect(graph.destroy).not.toHaveBeenCalled();
    cleanup();
    expect(graph.destroy).toHaveBeenCalledOnce();
    render(<QuestionAttempt question={questions[1]!} {...props} />);
    await waitFor(() => expect(graph.setState).toHaveBeenCalledWith(graph.getState()));
  });
  it("offers a collapsed calculator on a small screen without blocking numeric answers", async () => {
    const q = ALL_EXAM_QUESTIONS.find((q) => q.section === "math" && q.input === "number")!;
    const onAnswer = vi.fn();
    render(<QuestionAttempt question={q} value="" onAnswer={onAnswer} />);
    expect(screen.queryByRole("complementary", { name: "Desmos calculator" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show Desmos" }));
    expect(screen.getByRole("complementary", { name: "Desmos calculator" })).toBeVisible();
    fireEvent.change(screen.getByLabelText("Your numeric answer"), { target: { value: "3/2" } });
    expect(onAnswer).toHaveBeenCalledWith("3/2");
    await waitFor(() => expect(create).toHaveBeenCalledOnce());
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
