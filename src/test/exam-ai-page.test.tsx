import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ExamAiLab } from "@/components/track/ai/ExamAiLab";
import { loadEstBank } from "@/lib/est/load";
import { AI_EXAMS } from "@/lib/exam-ai/profile";
import type { AiTool } from "@/lib/exam-ai/tools";

const ask = vi.hoisted(() => vi.fn(async () => ({ answer: "Try the first step." })));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a href="/">{children}</a>,
}));
vi.mock("@/hooks/use-auth", () => ({
  useAuth: () => ({ user: { id: "student" }, loading: false }),
}));
vi.mock("@/components/AiUsageMeter", () => ({ AiUsageMeter: () => <p>Allowance</p> }));
vi.mock("@/components/ProFeatureGate", () => ({
  ProFeatureGate: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
vi.mock("@/integrations/supabase/client", () => {
  const rows = Promise.resolve({ data: [], error: null });
  const query: Record<string, unknown> = { then: rows.then.bind(rows) };
  for (const name of ["select", "eq", "gte", "order", "limit"]) query[name] = () => query;
  return { supabase: { from: () => query } };
});
vi.mock("@/lib/exam-ai.functions", () => ({
  askExamTutor: ask,
  askExamQuestion: ask,
  generateExamDrill: ask,
  generateExamPlan: ask,
  analyzeExamCheck: ask,
  readExamPdf: ask,
}));

const TOOLS: AiTool[] = ["chat", "question", "check", "mistakes", "plan", "pdf"];
const HEADING: Record<AiTool, string> = {
  chat: "What are we studying",
  question: "Hint first",
  check: "Quick check",
  mistakes: "No missed questions here yet",
  plan: "The plan needs your results first",
  pdf: "Practice your own PDF",
};
const SUBJECT = { act: "math", ap: "biology", est: "math" } as const;
afterEach(cleanup);

describe("AI page when signed in", () => {
  for (const exam of AI_EXAMS)
    it(`opens every tool for ${exam}`, async () => {
      for (const tool of TOOLS) {
        const view = render(
          <ExamAiLab
            exam={exam}
            subject={SUBJECT[exam]}
            tool={tool}
            onChange={() => {}}
            loadBank={exam === "est" ? loadEstBank : async () => []}
          />,
        );
        await waitFor(() => expect(view.container.textContent).not.toContain("Loading"));
        const text = view.container.textContent!;
        expect(text).toContain("Allowance");
        expect(text).toContain(HEADING[tool]);
        expect(text).not.toMatch(/a (ACT|AP|EST)/);
        view.unmount();
      }
    });
});
