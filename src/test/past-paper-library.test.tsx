import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ExamLibrary } from "@/components/ExamLibrary";
import { FREE_FULL_TESTS } from "@/lib/exam-engine";

vi.mock("virtual:preplira-private-pack", async () => {
  const { readFileSync } = await import("node:fs");
  return { default: JSON.parse(readFileSync("src/data/published-question-pack.json", "utf8")) };
});
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: ReactNode; to: string }) => <a href={to}>{children}</a>,
}));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user: undefined, loading: false }) }));

afterEach(cleanup);

describe("Past papers in the exam library", () => {
  it("lists papers in All, filters them by date and opens the complete paper", () => {
    const start = vi.fn();
    render(<ExamLibrary onStartPast={start} />);
    expect(screen.getByRole("status")).toHaveTextContent(`${FREE_FULL_TESTS + 16} tests`);
    fireEvent.change(screen.getByRole("textbox", { name: "Search practice tests" }), {
      target: { value: "October 2026" },
    });
    expect(screen.getByRole("status")).toHaveTextContent("3 tests");
    expect(screen.getByText("October 2026 · Form A")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Past Papers" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Search practice tests" }), {
      target: { value: "" },
    });
    expect(screen.getByRole("status")).toHaveTextContent("16 tests");
    const card = screen.getByText("October 2026 · Form A").closest("article")!;
    expect(within(card).getByRole("button", { name: "Print / Save PDF" })).toBeVisible();
    fireEvent.click(within(card).getByRole("button", { name: /Start past paper/ }));
    expect(start).toHaveBeenCalledOnce();
    const exam = start.mock.calls[0]![0];
    expect(exam.privatePaper).toBe("October 2026 · Form A");
    expect(Object.values(exam.modules).flat()).toHaveLength(98);
  });
});
