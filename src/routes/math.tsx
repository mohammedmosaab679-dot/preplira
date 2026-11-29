import { createFileRoute } from "@tanstack/react-router";
import { SubjectHub } from "@/components/SubjectHub";
export const Route = createFileRoute("/math")({
  validateSearch: (search: Record<string, unknown>): { assistant?: true } =>
    search["assistant"] === true ? { assistant: true } : {},
  component: MathHub,
  head: () => ({ meta: [{ title: "Math Hub | Preplira" }] }),
});

function MathHub() {
  const { assistant } = Route.useSearch();
  return <SubjectHub subject="math" openAssistant={assistant === true} />;
}
