import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CompetitivePractice } from "@/components/CompetitivePractice";
import { LiveClassGame } from "@/components/LiveClassGame";
import { PageShell } from "@/components/PageShell";
import type { ArenaMode } from "@/lib/competitive";
export const Route = createFileRoute("/competitive")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { room?: string; invite?: string; classGame?: string; mode?: ArenaMode } => ({
    ...(search["mode"] === "rain" || search["mode"] === "full" ? { mode: search["mode"] } : {}),
    ...(typeof search["room"] === "string" && /^[0-9a-f-]{36}$/i.test(search["room"])
      ? { room: search["room"] }
      : {}),
    ...(typeof search["invite"] === "string" ? { invite: search["invite"].slice(0, 24) } : {}),
    ...(typeof search["classGame"] === "string" &&
    /^(join|LIVE-[A-Z2-9]{6})$/i.test(search["classGame"])
      ? { classGame: search["classGame"] }
      : {}),
  }),
  component: CompetitivePage,
  head: () => ({ meta: [{ title: "Competitive Practice & Question Rain | Preplira" }] }),
});
function CompetitivePage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  return (
    <div className="arcade-world">
      <div className="arcade-sparks" aria-hidden="true" />
      {search.classGame ? (
        <PageShell kicker="Classroom arcade" title="Join a live game">
          <LiveClassGame key={search.classGame} initialCode={search.classGame} />
          <Link to="/competitive" className="lab-button-secondary mt-5">
            Back to the arcade
          </Link>
        </PageShell>
      ) : (
        <CompetitivePractice
          mode={search.mode}
          roomId={search.room}
          invite={search.invite}
          onSelectMode={(mode) =>
            void navigate({
              to: "/competitive",
              search: { mode, ...(search.invite && { invite: search.invite }) },
            })
          }
          onOpenRoom={(id) =>
            void navigate({
              to: "/competitive",
              search: { room: id, ...(search.mode && { mode: search.mode }) },
            })
          }
        />
      )}
    </div>
  );
}
