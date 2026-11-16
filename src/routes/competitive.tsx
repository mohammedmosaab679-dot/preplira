import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CompetitivePractice } from "@/components/CompetitivePractice";
export const Route = createFileRoute("/competitive")({
  validateSearch: (search: Record<string, unknown>): { room?: string; invite?: string } => ({
    ...(typeof search["room"] === "string" && /^[0-9a-f-]{36}$/i.test(search["room"])
      ? { room: search["room"] }
      : {}),
    ...(typeof search["invite"] === "string" ? { invite: search["invite"].slice(0, 24) } : {}),
  }),
  component: CompetitivePage,
  head: () => ({ meta: [{ title: "Competitive Practice & Question Rain | Preplira" }] }),
});
function CompetitivePage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  return (
    <CompetitivePractice
      roomId={search.room}
      invite={search.invite}
      onOpenRoom={(id) => void navigate({ to: "/competitive", search: { room: id } })}
    />
  );
}
