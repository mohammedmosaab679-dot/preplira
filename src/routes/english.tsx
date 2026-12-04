import { pageMeta } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SubjectHub } from "@/components/SubjectHub";
export const Route = createFileRoute("/english")({
  validateSearch: (search: Record<string, unknown>): { assistant?: true } =>
    search["assistant"] === true ? { assistant: true } : {},
  component: EnglishHub,
  head: () => ({
    meta: pageMeta(
      "SAT Reading and Writing Practice | Preplira",
      "Free SAT Reading and Writing practice: every question type on the digital SAT, with explanations, lessons, timed sets and an AI tutor.",
    ),
  }),
});

function EnglishHub() {
  const { assistant } = Route.useSearch();
  return <SubjectHub subject="rw" openAssistant={assistant === true} />;
}
