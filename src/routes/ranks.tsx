import { pageMeta } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Leaderboard } from "@/components/Leaderboard";
import { RankLadder } from "@/components/CompetitivePractice";
export const Route = createFileRoute("/ranks")({
  component: Ranks,
  head: () => ({
    meta: pageMeta(
      "Global SAT Practice Rankings | Preplira",
      "See how your SAT practice ranks against other Preplira students.",
    ),
  }),
});
function Ranks() {
  return (
    <div className="arcade-world">
      <div className="arcade-sparks" aria-hidden="true" />
      <PageShell
        kicker="Competitive"
        title="Rankings & Ranks"
        intro="Global standings use lifetime earned credits. Redeeming a reward reduces your wallet, while your rank stays with you. Rank titles are practice milestones, not SAT scores."
      >
        <Link to="/competitive" className="lab-button mb-7">
          Compete in full-length practice or Question Rain →
        </Link>
        <Leaderboard />
        <div className="mt-10">
          <RankLadder />
        </div>
      </PageShell>
    </div>
  );
}
