import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuestionAttempt } from "@/components/DrillPlayer";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";

const title = "Desmos graphing calculator";
const savedGraph = JSON.stringify({ expressions: [{ id: "working", latex: "y=2x+1" }] });

function graphFrame() {
  return screen.getByTitle(title) as HTMLIFrameElement;
}

function sendState(frame: HTMLIFrameElement, origin: string) {
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", {
        origin,
        source: frame.contentWindow,
        data: { type: "desmos:state", value: savedGraph },
      }),
    );
  });
}

beforeEach(() => {
  localStorage.clear();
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
    const frame = (await screen.findByTitle(title)) as HTMLIFrameElement;
    expect(frame).toHaveAttribute("sandbox", "allow-scripts");
    expect(screen.getByRole("complementary", { name: "Desmos calculator" })).toBeVisible();
    sendState(frame, "https://other.example");
    expect(localStorage.getItem("test:math-working")).toBeNull();
    sendState(frame, "null");
    expect(localStorage.getItem("test:math-working")).toBe(savedGraph);
    fireEvent.click(screen.getByRole("button", { name: "Collapse Desmos calculator" }));
    fireEvent.click(screen.getByRole("button", { name: "Show Desmos" }));
    rerender(<QuestionAttempt question={questions[1]!} {...props} />);
    expect(graphFrame()).toBe(frame);
    cleanup();
    render(<QuestionAttempt question={questions[1]!} {...props} />);
    const restored = (await screen.findByTitle(title)) as HTMLIFrameElement;
    const post = vi.spyOn(restored.contentWindow!, "postMessage");
    fireEvent.load(restored);
    expect(post).toHaveBeenCalledWith(expect.objectContaining({ state: savedGraph }), "*");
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
    await waitFor(() => expect(graphFrame()).toHaveAttribute("src", "/desmos-frame"));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
