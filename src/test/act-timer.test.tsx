import { fireEvent, render } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { QuestionSet } from "@/components/track/QuestionSet";

vi.mock("@tanstack/react-router", () => ({ Link: () => null }));
vi.mock("@/components/track/TrackAiExplain", () => ({ TrackAiExplain: () => null }));
vi.mock("@/lib/track", () => ({ saveAttempt: vi.fn() }));

it("guards only active ACT attempts, including retries, and clears on exit", () => {
  const active = vi.fn();
  const view = render(
    <QuestionSet
      questions={[
        {
          id: "test",
          skill: "Arithmetic",
          prompt: "What is 2 + 2?",
          choices: ["1", "2", "3", "4"],
          answer: 3,
          explanation: "Two pairs make four.",
        },
      ]}
      track="act"
      area="math"
      areaLabel="Math"
      timeLimitSeconds={60}
      onTimedActive={active}
    />,
  );
  expect(active).not.toHaveBeenCalled();
  fireEvent.click(view.getByText("Start the timer"));
  expect(active).toHaveBeenLastCalledWith(true);
  fireEvent.click(view.getByText("Submit"));
  expect(active).toHaveBeenLastCalledWith(false);
  fireEvent.click(view.getByText("Try again"));
  expect(active).toHaveBeenLastCalledWith(true);
  view.unmount();
  expect(active).toHaveBeenLastCalledWith(false);
});
