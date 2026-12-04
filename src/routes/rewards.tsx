import { NO_INDEX } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { InviteFriends } from "@/components/InviteFriends";
import { RewardsSection } from "@/components/RewardsSection";
export const Route = createFileRoute("/rewards")({
  component: FeaturePage,
  head: () => ({ meta: [{ title: "Credits & rewards | Preplira" }, NO_INDEX] }),
});
function FeaturePage() {
  return (
    <div className="arcade-world">
      <div className="arcade-sparks" aria-hidden="true" />
      <PageShell kicker="Competitive" title="Credits & rewards">
        <RewardsSection />
        <InviteFriends className="mt-6" />
      </PageShell>
    </div>
  );
}
