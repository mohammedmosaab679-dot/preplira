import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { RewardsSection } from "@/components/RewardsSection";
export const Route = createFileRoute("/rewards")({
  component: FeaturePage,
  head: () => ({ meta: [{ title: "Credits & rewards | Preplira" }] }),
});
function FeaturePage() {
  return (
    <div className="arcade-world">
      <div className="arcade-sparks" aria-hidden="true" />
      <PageShell kicker="Competitive" title="Credits & rewards">
        <RewardsSection />
      </PageShell>
    </div>
  );
}
