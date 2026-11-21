import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CompetitivePractice } from "@/components/CompetitivePractice";
import { LiveClassGame } from "@/components/LiveClassGame";
import { PageShell } from "@/components/PageShell";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { CompetitiveTour } from "@/components/CompetitiveTour";
export const Route = createFileRoute("/competitive")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { room?: string; invite?: string; classGame?: string } => ({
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
  const { user, loading } = useAuth();
  const [tour, setTour] = useState(false);
  const regularVisit = !(search.room || search.invite || search.classGame);
  const tourKey = `preplira:arena-tour:${user?.id ?? "guest"}`;
  useEffect(() => {
    if (loading || !regularVisit) return;
    try {
      setTour(localStorage.getItem(tourKey) !== "seen");
    } catch {}
  }, [loading, regularVisit, tourKey]);
  function closeTour() {
    setTour(false);
    try {
      localStorage.setItem(tourKey, "seen");
    } catch {}
  }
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
          roomId={search.room}
          invite={search.invite}
          onOpenRoom={(id) => void navigate({ to: "/competitive", search: { room: id } })}
          onTour={() => setTour(true)}
        />
      )}
      {regularVisit && tour && <CompetitiveTour onDone={closeTour} />}
    </div>
  );
}
