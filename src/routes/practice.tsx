import { pageMeta } from "@/lib/seo";
import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { HubTabs } from "@/components/HubTabs";
import { TrainingRoom } from "@/components/pages/TrainingRoom";
import { QuestionBank } from "@/components/pages/QuestionBank";
import type { ExamSection } from "@/lib/exam-bank";

export const Route = createFileRoute("/practice")({
  component: PracticePage,
  validateSearch: (
    search: Record<string, unknown>,
  ): { view?: string; ids?: string; subject?: ExamSection; source?: "adapted" } => ({
    ...(search["source"] === "adapted" ? { source: "adapted" } : {}),
    ...(search["view"] === "bank" ? { view: "bank" } : {}),
    ...(search["subject"] === "rw" || search["subject"] === "math"
      ? { subject: search["subject"] }
      : {}),
    ...(typeof search["ids"] === "string" ? { ids: search["ids"].slice(0, 2500) } : {}),
  }),
  head: () => ({
    meta: pageMeta(
      "SAT Practice Questions by Skill | Preplira",
      "Practice digital SAT questions by skill, with timed sets, a searchable question bank, daily drills and instant explanations.",
    ),
  }),
});
function PracticePage() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { view = "daily", ids, subject, source } = Route.useSearch();
  const navigate = useNavigate({ from: "/practice" });
  if (pathname.replace(/\/$/, "") !== "/practice") return <Outlet />;
  return (
    <PageShell
      kicker="Practice studio"
      title="Your practice, in one place."
      intro="Let your recent answers guide today’s session, or choose the questions yourself. Every attempt feeds your progress and revision."
    >
      <HubTabs
        to="/practice"
        active={view}
        label="Practice options"
        items={[
          { value: "daily", label: "Daily training" },
          { value: "bank", label: "Question bank" },
        ]}
      />
      {view === "bank" ? (
        <QuestionBank
          key="bank"
          embedded
          initialIds={ids}
          initialSource={source}
          activeSection={subject}
          onSectionChange={(next) =>
            void navigate({ search: (previous) => ({ ...previous, subject: next }) })
          }
        />
      ) : (
        <TrainingRoom key="daily" embedded />
      )}
    </PageShell>
  );
}
