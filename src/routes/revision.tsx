import { createFileRoute, redirect } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { RevisionRoom } from "@/components/RevisionRoom";
export const Route = createFileRoute("/revision")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard", search: { view: "revision" } });
  },
  component: () => (
    <PageShell
      kicker="Your recall collection"
      title="Make it stick."
      intro="A personal revision loop built from your actual answers. Try the question again, explain the method, and space out your next review."
    >
      <RevisionRoom />
    </PageShell>
  ),
  head: () => ({ meta: [{ title: "Smart Revision | Preplira" }] }),
});
