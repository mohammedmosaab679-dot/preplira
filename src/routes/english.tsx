import { createFileRoute } from "@tanstack/react-router";
import { SubjectHub } from "@/components/SubjectHub";
export const Route = createFileRoute("/english")({
  component: () => <SubjectHub subject="rw" />,
  head: () => ({ meta: [{ title: "English Hub | Preplira" }] }),
});
