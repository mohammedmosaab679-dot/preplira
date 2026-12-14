import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExamPacingReplay } from "@/components/ExamPacingReplay";
import { createFreeExam } from "@/lib/exam-engine";
import { pacingNotes, pacingReplay } from "@/lib/exam-pacing";

const mathModule = () => {
  const exam = createFreeExam("math", 151, 0);
  const questions = exam.modules[3]!;
  exam.times = Object.fromEntries(questions.map((q) => [q.id, 90]));
  for (const q of questions) exam.answers[q.id] = q.answer;
  return { exam, questions };
};

describe("time summary after an exam", () => {
  it("names the slowest question and gives a tip", () => {
    const { exam, questions } = mathModule();
    exam.times![questions[11]!.id] = 250;
    exam.answers[questions[11]!.id] = "999";
    const notes = pacingNotes(pacingReplay(exam));
    expect(notes[0]).toBe(
      "Your longest question was Q12 in Math Module 1: 4:10, about 2.6 times the average of 1:35, and it was still missed.",
    );
    expect(notes.at(-1)).toMatch(/^Next time, when a question passes about 2:23, mark it/);
  });

  it("notices blanks and a rush at the end of a module", () => {
    const blanks = mathModule();
    for (const q of blanks.questions.slice(-3)) delete blanks.exam.answers[q.id];
    expect(pacingNotes(pacingReplay(blanks.exam))[0]).toBe(
      "You left 3 of the last 5 questions blank in Math Module 1.",
    );
    const rush = mathModule();
    for (const q of rush.questions.slice(-5)) rush.exam.times![q.id] = 20;
    expect(pacingNotes(pacingReplay(rush.exam))[0]).toBe(
      "You sped up at the end of Math Module 1: the last 5 questions took 0:20 each, against 1:30 earlier.",
    );
  });

  it("says the pace was steady when nothing stands out, and stays silent without timing", () => {
    expect(pacingNotes(pacingReplay(mathModule().exam))).toEqual([
      "Your pace was steady: no question took much longer than the average, and nothing was rushed at the end.",
    ]);
    const untimed = mathModule().exam;
    untimed.times = {};
    expect(pacingNotes(pacingReplay(untimed))).toEqual([]);
  });
  it("shows the summary above the chart on the results page", () => {
    const { exam, questions } = mathModule();
    exam.times![questions[11]!.id] = 250;
    render(<ExamPacingReplay replay={pacingReplay(exam)} />);
    const list = screen.getByRole("list", { name: "Time summary" });
    expect(within(list).getAllByRole("listitem")[0]).toHaveTextContent(
      "Your longest question was Q12 in Math Module 1",
    );
  });
});
