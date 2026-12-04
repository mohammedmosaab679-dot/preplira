import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { QuestionBank } from "@/components/pages/QuestionBank";
import { RuleLab } from "@/components/pages/RuleLab";
import { TrainingRoom } from "@/components/pages/TrainingRoom";
import { RevisionRoom } from "@/components/RevisionRoom";
import { StudyPlanner } from "@/components/StudyPlanner";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
import { readHistory } from "@/lib/study-history";
import { readReviewProgress, saveDrill } from "@/lib/training";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options, useSearch: () => ({ ids: "" }) }),
  Link: ({
    children,
    to,
    params,
  }: {
    children: ReactNode;
    to: string;
    params?: Record<string, string>;
  }) => (
    <a
      href={Object.entries(params ?? {}).reduce(
        (s, [key, value]) => s.replace(`$${key}`, value),
        to,
      )}
    >
      {children}
    </a>
  ),
}));
vi.mock("@/components/PageShell", () => ({
  PageShell: ({ children, title }: { children: ReactNode; title: string }) => (
    <main>
      <h1>{title}</h1>
      {children}
    </main>
  ),
}));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user: null, loading: false }) }));
vi.mock("@/components/DesmosGraph", () => ({ DesmosGraph: () => <p>Desmos workspace</p> }));
beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
describe("Student journeys", () => {
  it("shows the underlined text in both question previews and topic drills", () => {
    render(<QuestionBank />);
    fireEvent.change(screen.getByLabelText("Practice focus"), { target: { value: "underlined" } });
    expect(screen.getByText("5 matching questions")).toBeVisible();
    fireEvent.click(screen.getAllByRole("button", { name: "Try question ↗" })[0]!);
    const dialog = screen.getByRole("dialog");
    expect(dialog.querySelector("u")?.textContent).toBeTruthy();
    fireEvent.keyDown(dialog, { key: "Escape" });
    fireEvent.click(screen.getByText("Practice by topic"));
    click("Start practicing");
    const drill = screen.getByRole("region", { name: "Active topic practice" });
    expect(drill.querySelector("u")?.textContent).toBeTruthy();
  });
  it("filters questions, saves one, and returns to the saved view", () => {
    render(<QuestionBank />);
    const q = ALL_EXAM_QUESTIONS[0]!;
    click(`Save ${q.id}`);
    fireEvent.change(screen.getByLabelText("Your history"), { target: { value: "Saved" } });
    expect(screen.getAllByRole("button", { name: "Try question ↗" })).toHaveLength(1);
    click(`Unsave ${q.id}`);
    expect(screen.getByText("No matches yet.")).toBeVisible();
  });
  it("searches a passage and preserves selections through filters", () => {
    render(<QuestionBank />);
    const q = ALL_EXAM_QUESTIONS[0]!;
    click(`Add ${q.id} to drill`);
    click(/^Math question bank/);
    expect(screen.getByRole("button", { name: /^Math question bank/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByText("1 question selected")).toBeVisible();
    fireEvent.change(screen.getByLabelText("Search questions"), {
      target: { value: "unfindablexyz" },
    });
    expect(screen.getByText("No matches yet.")).toBeVisible();
    expect(screen.getByRole("button", { name: "Start my drill" })).toBeEnabled();
  });
  it("runs an open-ended drill from selected English and Math topics at the chosen difficulty", () => {
    render(<QuestionBank />);
    click(`Add ${ALL_EXAM_QUESTIONS[0]!.id} to drill`);
    fireEvent.click(screen.getByText("Practice by topic"));
    const english = within(screen.getByRole("group", { name: "English topics" }));
    const math = within(screen.getByRole("group", { name: "Math topics" }));
    fireEvent.click(english.getByLabelText("Words in Context"));
    fireEvent.click(math.getByLabelText("Advanced Math"));
    fireEvent.click(screen.getByLabelText("Easy", { selector: "input" }));
    fireEvent.click(screen.getByLabelText("Medium", { selector: "input" }));
    fireEvent.click(screen.getByLabelText("Hard", { selector: "input" }));
    expect(screen.getByRole("button", { name: "Start practicing" })).toBeDisabled();
    fireEvent.click(screen.getByLabelText("Hard", { selector: "input" }));
    click("Start practicing");
    const drill = within(screen.getByRole("region", { name: "Active topic practice" }));
    expect(drill.getByText("Your topic drill")).toBeVisible();
    expect(drill.getByText(/English · Words in Context · Hard/)).toBeVisible();
    for (let index = 0; index < 21; index++) {
      const numeric = drill.queryByRole("textbox", { name: "Your numeric answer" });
      if (numeric) fireEvent.change(numeric, { target: { value: "1" } });
      else
        fireEvent.click(
          within(drill.getByRole("group", { name: "Answer choices" })).getAllByRole("button")[0]!,
        );
      click("Check answer");
      if (index === 0) expect(drill.getByText(/1 answered/)).toBeVisible();
      click("Next question");
      if (index === 0) expect(drill.getByText(/Math · Advanced Math · Hard/)).toBeVisible();
    }
    expect(drill.getByText(/21 answered/)).toBeVisible();
    expect(drill.getByText("Estimated total")).toBeVisible();
    click("End practice");
    expect(drill.getByText("Topic drill results")).toBeVisible();
    expect(readHistory().flatMap((record) => record.items)).toHaveLength(21);
    click("Back to Question Bank");
    expect(screen.getByText("1 question selected")).toBeVisible();
  });
  it("completes a custom drill and puts a correct guess into revision", () => {
    render(<QuestionBank />);
    const q = ALL_EXAM_QUESTIONS[0]!;
    click(`Add ${q.id} to drill`);
    click("Start my drill");
    fireEvent.click(
      within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole("button")[
        Number(q.answer)
      ]!,
    );
    click("Guessed");
    click("Check answer");
    click("Finish session");
    expect(readHistory()[0]!.items[0]!.ok).toBe(true);
    expect(readHistory()[0]!.items[0]!.confidence).toBe("guessed");
    cleanup();
    render(<RevisionRoom />);
    expect(screen.getByText(/Uncertain answer/)).toBeVisible();
    fireEvent.click(
      within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole("button")[
        Number(q.answer)
      ]!,
    );
    click("Check my recall");
    fireEvent.change(screen.getByLabelText("My rule for next time"), {
      target: { value: "Find the evidence before comparing choices." },
    });
    click("I can explain this now");
    expect(readReviewProgress()[q.id]!.level).toBe(1);
    expect(readReviewProgress()[q.id]!.note).toBe("Find the evidence before comparing choices.");
    expect(screen.getByText("Your queue can rest.")).toBeVisible();
  });
  it("opens a Training Room mission using the saved time budget and completes its questions", () => {
    localStorage.setItem("sel:goal", JSON.stringify({ minutes: 10 }));
    render(<TrainingRoom />);
    click("Start today’s training");
    for (let i = 0; i < 5; i++) {
      fireEvent.click(
        within(screen.getByRole("group", { name: "Answer choices" })).getAllByRole("button")[0]!,
      );
      click("Check answer");
      click(i === 4 ? "Finish session" : "Next question");
    }
    expect(readHistory()[0]!.source).toBe("Daily training");
    expect(readHistory()[0]!.items).toHaveLength(5);
    expect(screen.getByText("You did the work.")).toBeVisible();
  });
  it("saves a plan task and restores it on a return visit", () => {
    render(<StudyPlanner />);
    const checkbox = screen.getAllByRole("checkbox")[0]!;
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    cleanup();
    render(<StudyPlanner />);
    expect(screen.getAllByRole("checkbox")[0]).toBeChecked();
  });
  it("automatically checks today’s training in the planner after a recorded session", () => {
    const q = ALL_EXAM_QUESTIONS[0]!;
    saveDrill("Daily training", [q], [{ value: q.answer, confidence: "sure", seconds: 10 }]);
    render(<StudyPlanner />);
    expect(screen.getAllByRole("checkbox")[1]).toBeChecked();
  });
  it("demonstrates that changing the subject changes the correct verb", () => {
    render(<RuleLab />);
    click("provides");
    expect(screen.getByText("The subject and verb agree.")).toBeVisible();
    click("Make the subject plural");
    click("provides");
    expect(screen.getByText("The nearby noun “maps” is a distraction.")).toBeVisible();
    click("provide");
    expect(screen.getByText("The subject and verb agree.")).toBeVisible();
  });
  it("shows why a dependent clause cannot follow a semicolon", () => {
    render(<RuleLab />);
    fireEvent.click(screen.getByRole("tab", { name: "Boundaries" }));
    expect(screen.getByText("This boundary works.")).toBeVisible();
    fireEvent.change(screen.getByLabelText("Second clause type"), {
      target: { value: "dependent" },
    });
    expect(screen.getByText("The “because” clause cannot stand alone.")).toBeVisible();
    fireEvent.change(screen.getByLabelText("Sentence boundary"), { target: { value: " " } });
    expect(screen.getByText("This boundary works.")).toBeVisible();
  });
});
