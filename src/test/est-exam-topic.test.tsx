import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { QuestionSet } from "@/components/track/QuestionSet";

vi.mock("@tanstack/react-router", () => ({ Link: () => null }));
vi.mock("@/components/track/TrackAiExplain", () => ({ TrackAiExplain: () => null }));
afterEach(cleanup);

const questions = [
  {
    id: "q",
    skill: "Diffraction",
    prompt: "Which wave behavior is this?",
    choices: ["Bending", "Spreading", "Bouncing", "Absorbing", "Fading"],
    answer: 1,
    explanation: "The wave spreads past the gap.",
  },
];

it("hides the topic during a full EST test and shows it in practice", () => {
  const test = render(
    <QuestionSet
      questions={questions}
      track="est"
      area="est-physics-1"
      areaLabel="EST II Physics"
      timeLimitSeconds={60}
      startLabel="Start the test"
    />,
  );
  fireEvent.click(test.getByText("Start the test"));
  expect(test.container.textContent).toContain("Question 1");
  expect(test.container.textContent).not.toContain("Diffraction");
  test.unmount();
  const practice = render(
    <QuestionSet
      questions={questions}
      track="est"
      area="physics"
      areaLabel="EST II Physics"
      practice
    />,
  );
  expect(practice.container.textContent).toContain("Diffraction");
});
