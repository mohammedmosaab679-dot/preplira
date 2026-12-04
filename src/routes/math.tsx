import { pageMeta } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SubjectHub } from "@/components/SubjectHub";
export const Route = createFileRoute("/math")({
  validateSearch: (search: Record<string, unknown>): { assistant?: true } =>
    search["assistant"] === true ? { assistant: true } : {},
  component: MathHub,
  head: () => ({
    meta: pageMeta(
      "SAT Math Practice | Preplira",
      "Free SAT Math practice for algebra, advanced math, data analysis and geometry, with step-by-step explanations and Desmos help.",
    ),
  }),
});

function MathHub() {
  const { assistant } = Route.useSearch();
  return <SubjectHub subject="math" openAssistant={assistant === true} />;
}
