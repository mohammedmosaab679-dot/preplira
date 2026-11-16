import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { HubTabs } from "@/components/HubTabs";
import { TrainingRoom } from "@/routes/training";
import { QuestionBank } from "@/routes/question-bank";

export const Route = createFileRoute("/practice")({
  component: PracticePage,
  validateSearch: (search: Record<string, unknown>): { view?: string; ids?: string } => ({
    ...(search["view"] === "bank" ? { view: "bank" } : {}),
    ...(typeof search["ids"] === "string" ? { ids: search["ids"].slice(0, 2500) } : {}),
  }),
  head: () => ({ meta: [{ title: "Practice Studio | Preplira" }] }),
});
function PracticePage() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { view = "daily", ids } = Route.useSearch();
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
        <QuestionBank key="bank" embedded initialIds={ids} />
      ) : (
        <TrainingRoom key="daily" embedded />
      )}
    </PageShell>
  );
}
