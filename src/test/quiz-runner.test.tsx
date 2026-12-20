import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import { afterEach, describe, it, expect, vi } from "vitest";
import { QuizRunner } from "@/components/QuizRunner";
const questions = [
  {
    skill: "Standard English",
    passage: "Each student ___ a book.",
    question: "Which verb fits?",
    answer: 1,
    options: [
      { text: "have", why: "Each is singular." },
      { text: "has", why: "Has agrees with each." },
    ],
  },
];
afterEach(cleanup);
describe("QuizRunner", () => {
  it("keeps timed practice and review outside the animated page container", () => {
    const { unmount } = render(
      <div className="animate-rise">
        <QuizRunner questions={questions} feedback="none" timeLimit={285} onFinish={vi.fn()} />
      </div>,
    );
    const workspace = screen.getByTestId("exam-workspace");
    expect(workspace.parentElement).toBe(document.body);
    fireEvent.click(screen.getByRole("button", { name: "Review answers" }));
    expect(within(workspace).getByText("Check your work")).toBeVisible();
    expect(within(workspace).getByText(/5 minutes or less remain/)).toBeVisible();
    unmount();
    expect(document.body).not.toContainElement(workspace);
  });

  it("reveals reasoning, locks the learning answer, and submits the original choice", () => {
    const finish = vi.fn();
    render(<QuizRunner questions={questions} onFinish={finish} />);
    fireEvent.click(screen.getByRole("button", { name: /A have/ }));
    expect(screen.getByText("Has agrees with each.")).toBeVisible();
    expect(screen.getByRole("button", { name: /B has/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Finish" }));
    expect(finish).toHaveBeenCalledWith(expect.objectContaining({ answers: [0], correct: 0 }));
  });
  it("uses the exam workspace and scores answers in the original order", () => {
    const finish = vi.fn();
    const vocabulary = {
      ...questions[0]!,
      skill: "Vocabulary",
      passage: "The answer was clear.",
      question: "Which word means clear?",
      answer: 0,
    };
    render(<QuizRunner questions={[...questions, vocabulary]} feedback="none" onFinish={finish} />);
    expect(screen.getByTestId("exam-workspace")).toBeVisible();
    expect(screen.getByRole("heading", { name: vocabulary.question })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Answer A: have" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Answer A: have" }));
    fireEvent.click(screen.getByRole("button", { name: "Answer B: has" }));
    expect(screen.queryByText("Has agrees with each.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Review answers" }));
    fireEvent.click(screen.getByRole("button", { name: "Submit test" }));
    expect(finish).not.toHaveBeenCalled();
    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", { name: "Submit test" }),
    );
    expect(finish).toHaveBeenCalledWith(expect.objectContaining({ answers: [1, 0], correct: 2 }));
  });
});
