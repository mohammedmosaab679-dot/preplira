import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { RewardsSection } from "@/components/RewardsSection";
export const Route = createFileRoute("/rewards")({ component: FeaturePage, head: () => ({ meta: [{ title: "Credits & rewards | Preplira" }] }) });
function FeaturePage() { return <PageShell kicker="Preplira" title="Credits & rewards"><RewardsSection /></PageShell>; }
