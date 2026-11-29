import { createFileRoute } from "@tanstack/react-router";
import { SubjectHub } from "@/components/SubjectHub";
export const Route = createFileRoute("/english")({
  validateSearch: (search: Record<string, unknown>): { assistant?: true } =>
    search["assistant"] === true ? { assistant: true } : {},
  component: EnglishHub,
  head: () => ({ meta: [{ title: "English Hub | Preplira" }] }),
});

function EnglishHub() {
  const { assistant } = Route.useSearch();
  return <SubjectHub subject="rw" openAssistant={assistant === true} />;
}
