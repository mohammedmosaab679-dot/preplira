import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DrillPlayer } from "@/components/DrillPlayer";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
const questions = ALL_EXAM_QUESTIONS.slice(0, 2);
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
describe("Learning and timed custom drills", () => {
  it("requires an answer, reveals the method only on check, then keeps the answer locked", () => {
    render(
      <DrillPlayer questions={questions} title="Test drill" onFinish={vi.fn()} onExit={vi.fn()} />,
    );
    expect(screen.getByRole("button", { name: "Check answer" })).toBeDisabled();
    const options = within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole(
      "button",
    );
    fireEvent.click(options[0]!);
    expect(screen.queryByText(questions[0]!.explanation)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
    expect(screen.getByText(questions[0]!.explanation)).toBeVisible();
    expect(options[0]).toBeDisabled();
  });
  it("lets a timed answer change and withholds reasoning until submission", () => {
    const finish = vi.fn();
    render(
      <DrillPlayer
        questions={questions}
        title="Timed drill"
        timed
        onFinish={finish}
        onExit={vi.fn()}
      />,
    );
    const options = within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole(
      "button",
    );
    fireEvent.click(options[0]!);
    fireEvent.click(options[1]!);
    expect(options[1]).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByText(questions[0]!.explanation)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Next question" }));
    fireEvent.click(screen.getByRole("button", { name: "Finish session" }));
    expect(finish).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toHaveTextContent("1 unanswered");
    fireEvent.click(screen.getByRole("button", { name: "Finish and see my report" }));
    expect(finish).toHaveBeenCalledOnce();
    expect(finish.mock.calls[0]![0][0].value).toBe("1");
  });
  it("ends a timed drill once using wall-clock time and preserves numeric zero", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-10T12:00:00Z"));
    const q = ALL_EXAM_QUESTIONS.find((q) => q.input === "number")!,
      finish = vi.fn();
    render(
      <DrillPlayer questions={[q]} title="Math timed" timed onFinish={finish} onExit={vi.fn()} />,
    );
    fireEvent.change(screen.getByLabelText("Your numeric answer"), { target: { value: "0" } });
    act(() => {
      vi.advanceTimersByTime(75000);
    });
    expect(finish).toHaveBeenCalledOnce();
    expect(finish.mock.calls[0]![0][0].value).toBe("0");
    expect(finish.mock.calls[0]![0][0].seconds).toBe(75);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(finish).toHaveBeenCalledOnce();
  });
});
