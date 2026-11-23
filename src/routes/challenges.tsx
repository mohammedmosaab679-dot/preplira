import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { FriendCompetitions } from "@/components/FriendCompetitions";
export const Route = createFileRoute("/challenges")({
  component: FeaturePage,
  head: () => ({ meta: [{ title: "Friend challenges | Preplira" }] }),
});
function FeaturePage() {
  return (
    <div className="arcade-world">
      <div className="arcade-sparks" aria-hidden="true" />
      <PageShell kicker="Competitive" title="Friend challenges">
        <FriendCompetitions />
      </PageShell>
    </div>
  );
}
