import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import type { PdfQuestionSet } from "@/lib/pdf-exam";

const ask = vi.fn(async () => ({
  status: "ready",
  subject: "math",
  skill: "Linear equations in one variable",
  steps: ["Subtract 3 from both sides."],
  takeaway: "Undo operations in reverse order.",
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => ask }));
vi.mock("@/lib/ai-coach.functions", () => ({ askQuestionAssistant: {} }));

const { PdfFreeMode } = await import("@/components/PdfFreeMode");

function q(id: string, difficulty: ExamQuestion["difficulty"], prompt: string): ExamQuestion {
  return {
    id,
    section: "math",
    skill: "Linear equations in one variable",
    difficulty,
    passage: "",
    prompt,
    input: "choice",
    choices: ["1", "2", "3", "4"],
    answer: "1",
    explanation: "Because 2 works.",
  } as ExamQuestion;
}

const set = {
  id: "s1",
  title: "My math PDF",
  createdAt: "2026-12-06",
  questions: [
    q("a", "foundation", "Easy question one?"),
    q("b", "advanced", "Hard question two?"),
    q("c", "standard", "Medium question three?"),
  ],
  keyed: 3,
  solved: 0,
  dropped: 0,
  labelledModules: false,
} as unknown as PdfQuestionSet;

describe("PDF free mode", () => {
  it("shows level labels, filters to Hard only, checks answers and asks the tutor", async () => {
    render(<PdfFreeMode set={set} onStart={vi.fn()} onExit={vi.fn()} />);
    fireEvent.click(screen.getByText("Open the question bank"));
    expect(screen.getByText("Easy question one?")).toBeTruthy();
    expect(screen.getAllByText("Easy").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByText("Easy · 1"));
    fireEvent.click(screen.getByText("Medium · 1"));
    expect(screen.getByText("Hard question two?")).toBeTruthy();
    expect(screen.getByText(/Question 1 of 1/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /^B\s*2$/ }));
    fireEvent.click(screen.getByText("Check answer"));
    expect(screen.getByText("Correct")).toBeTruthy();

    fireEvent.click(screen.getByText("Hard · 1"));
    fireEvent.click(screen.getByText("Easy · 1"));
    fireEvent.click(screen.getByText("Hard · 1"));
    fireEvent.click(screen.getByRole("button", { name: /^A\s*1$/ }));
    fireEvent.click(screen.getByText("Check answer"));
    fireEvent.click(screen.getByText("Redo my misses · 1"));
    expect(screen.getByText("Easy question one?")).toBeTruthy();
    expect(screen.getByText(/Question 1 of 1/)).toBeTruthy();
    expect(screen.getByText("Check answer")).toBeTruthy();
    fireEvent.click(screen.getByText("Back to all questions"));
    fireEvent.click(screen.getByText("Hard · 1"));
    fireEvent.click(screen.getByText("Easy · 1"));

    fireEvent.click(screen.getByText("Explain the steps"));
    expect(await screen.findByText("Subtract 3 from both sides.")).toBeTruthy();
    expect(ask).toHaveBeenCalledWith({
      data: expect.objectContaining({ subject: "math", mode: "explain" }),
    });
  });

  it("starts Module 1 untimed when asked", () => {
    const onStart = vi.fn();
    const big = {
      ...set,
      questions: Array.from({ length: 12 }, (_, i) => q(`m${i}`, "standard", `Question ${i}?`)),
    } as PdfQuestionSet;
    render(<PdfFreeMode set={big} onStart={onStart} onExit={vi.fn()} />);
    fireEvent.click(screen.getByText("Module 1 and Module 2"));
    fireEvent.click(screen.getByText("Start Module 1"));
    expect(onStart).toHaveBeenCalledWith(expect.objectContaining({ untimed: true, stage: 3 }));
  });
});
