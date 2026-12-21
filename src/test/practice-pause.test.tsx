import { act, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuestionSet } from "@/components/track/QuestionSet";
import { QuizRunner } from "@/components/QuizRunner";
import { DrillPlayer } from "@/components/DrillPlayer";
import { apAllUnits, apPracticeUnitOf, apUnitTotal, buildApUnitSet } from "@/lib/ap-units";
import { apPracticeUnits } from "@/lib/ap-unit-extra";
import { AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { getApSubject } from "@/lib/ap-content";
import type { ExamQuestion } from "@/lib/exam-bank";

vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  Link: ({ children }: { children: ReactNode }) => <a href="/">{children}</a>,
}));

const wait = (seconds: number) => act(() => vi.advanceTimersByTime(seconds * 1000));
const press = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));

describe("pausing practice", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const questions = [
    {
      id: "a",
      skill: "S",
      prompt: "First?",
      choices: ["1", "2", "3", "4"],
      answer: 0,
      explanation: "Because.",
    },
  ];
  const set = (practice: boolean) => (
    <QuestionSet
      questions={questions}
      track="ap"
      area="biology"
      areaLabel="AP"
      timeLimitSeconds={60}
      practice={practice}
    />
  );

  it("stops an AP practice clock and keeps the question open to answer", () => {
    render(set(true));
    wait(10);
    expect(screen.getByRole("timer").textContent).toContain("0:50");
    press(/pause/i);
    wait(300);
    expect(screen.getByRole("timer").textContent).toContain("0:50");
    fireEvent.click(screen.getAllByRole("radio")[1]!);
    expect(screen.getAllByRole("radio")[1]!.getAttribute("aria-checked")).toBe("true");
    expect(screen.queryByText(/✓ Correct/)).toBeNull();
    press(/resume/i);
    wait(5);
    expect(screen.getByRole("timer").textContent).toContain("0:45");
    expect(screen.getByRole("radiogroup")).toBeTruthy();
  });

  it.each([
    [true, undefined],
    [true, 60],
    [false, undefined],
    [false, 60],
  ])("correction %s works with a time limit of %s", (correction, limit) => {
    render(
      <QuestionSet
        questions={questions}
        track="ap"
        area="biology"
        areaLabel="AP"
        timeLimitSeconds={limit}
        practice
        correction={correction}
      />,
    );
    fireEvent.click(screen.getAllByRole("radio")[1]!);
    expect(Boolean(screen.queryByText(/✓ Correct/))).toBe(correction);
    press(correction ? /see results/i : /submit/i);
    expect(screen.getByText(/set complete/i)).toBeTruthy();
    expect(screen.getAllByText(/Because\./).length).toBeGreaterThan(0);
  });

  it("leaves exam sections without a pause and with their start screen", () => {
    render(set(false));
    press(/start the timer/i);
    expect(screen.queryByRole("button", { name: /pause/i })).toBeNull();
  });

  it("does not count paused time in a drill", () => {
    const q = {
      id: "d1",
      section: "math",
      skill: "Algebra",
      difficulty: "easy",
      prompt: "What is 1 + 1?",
      choices: ["1", "2", "3", "4"],
      answer: "1",
      input: "choice",
      explanation: "Add.",
    } as unknown as ExamQuestion;
    const onFinish = vi.fn();
    render(
      <DrillPlayer questions={[q]} title="Drill" timed onFinish={onFinish} onExit={() => {}} />,
    );
    wait(10);
    press(/^pause/i);
    wait(600);
    expect(onFinish).not.toHaveBeenCalled();
    press(/resume/i);
    wait(5);
    expect(screen.getByText(/1:00 left/)).toBeTruthy();
    wait(61);
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onFinish.mock.calls[0]![0][0].seconds).toBeGreaterThanOrEqual(74);
    expect(onFinish.mock.calls[0]![0][0].seconds).toBeLessThanOrEqual(77);
  });

  it("pauses timed skill practice only where it is allowed", () => {
    const item = {
      id: 1,
      skill: "Words",
      passage: "P",
      question: "Q?",
      answer: 0,
      options: ["a", "b", "c", "d"].map((text) => ({ text, why: "w" })),
    } as never;
    const onFinish = vi.fn();
    const quiz = (allowPause: boolean) => (
      <QuizRunner
        questions={[item]}
        feedback="none"
        timeLimit={71}
        onFinish={onFinish}
        allowPause={allowPause}
      />
    );
    const first = render(quiz(false));
    expect(screen.queryByRole("button", { name: /^pause/i })).toBeNull();
    first.unmount();
    render(quiz(true));
    wait(10);
    press(/^pause/i);
    wait(300);
    expect(onFinish).not.toHaveBeenCalled();
    press(/resume/i);
    wait(62);
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onFinish.mock.calls[0]![0].totalSeconds).toBeLessThanOrEqual(72);
  });
});

describe("AP practice section", () => {
  it.each([...AP_READY_SUBJECTS])(
    "%s: every listed unit opens, and all units can be mixed",
    async (slug) => {
      const units = await apPracticeUnits(slug);
      getApSubject(slug)!.units.forEach(
        (name, i) =>
          name.includes("(not on the exam)") ||
          expect(
            units.some((u) => u.number === apPracticeUnitOf(slug, i)),
            name,
          ).toBe(true),
      );
      const all = apAllUnits(units);
      expect(apUnitTotal(all)).toBe(units.reduce((sum, unit) => sum + apUnitTotal(unit), 0));
      expect(buildApUnitSet(slug, all, 0, 7).length).toBe(7);
    },
  );
});
