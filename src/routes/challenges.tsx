import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { FriendCompetitions } from "@/components/FriendCompetitions";
export const Route = createFileRoute("/challenges")({ component: FeaturePage, head: () => ({ meta: [{ title: "Friend challenges | Preplira" }] }) });
function FeaturePage() { return <PageShell kicker="Preplira" title="Friend challenges"><FriendCompetitions /></PageShell>; }
