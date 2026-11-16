import { createFileRoute } from "@tanstack/react-router";
import { SubjectHub } from "@/components/SubjectHub";
export const Route = createFileRoute("/math")({
  component: () => <SubjectHub subject="math" />,
  head: () => ({ meta: [{ title: "Math Hub | Preplira" }] }),
});
