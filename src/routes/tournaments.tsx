import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArenaRoom } from "@/components/CompetitivePractice";
import { SiteHeader } from "@/components/LabNavigation";
import { LoginGate, PageShell } from "@/components/PageShell";
import { TournamentCenter } from "@/components/TournamentCenter";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/tournaments")({
  validateSearch: (search: Record<string, unknown>): { room?: string } =>
    typeof search["room"] === "string" && /^[0-9a-f-]{36}$/i.test(search["room"])
      ? { room: search["room"] }
      : {},
  component: TournamentsPage,
  head: () => ({ meta: [{ title: "Question Rain Tournaments | Preplira" }] }),
});

function TournamentsPage() {
  const { room } = Route.useSearch();
  const navigate = useNavigate({ from: "/tournaments" });
  const { user, loading } = useAuth();
  return (
    <div className="arcade-world">
      <div className="arcade-sparks" aria-hidden="true" />
      {room ? (
        user ? (
          <ArenaRoom key={room} roomId={room} returnTo="/tournaments" />
        ) : (
          <PageShell kicker="Question Rain" title="Tournament lobby">
            {loading ? (
              <p>Checking your account…</p>
            ) : (
              <LoginGate what="open your tournament lobby" returnTo={`/tournaments?room=${room}`} />
            )}
          </PageShell>
        )
      ) : (
        <>
          <SiteHeader />
          <main id="main-content" className="tournament-main mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <TournamentCenter onOpenRoom={(id) => void navigate({ search: { room: id } })} />
          </main>
        </>
      )}
    </div>
  );
}
