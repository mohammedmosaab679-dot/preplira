import { pageMeta } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { PREPLIRA_SUPPORT_EMAIL } from "@/components/PolicyLinks";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: pageMeta(
      "Terms of Service | Preplira",
      "The terms for using Preplira's SAT practice site.",
    ),
  }),
});

function TermsPage() {
  return (
    <PageShell kicker="Preplira" title="Terms of Service">
      <div className="max-w-3xl space-y-6 rounded-2xl border border-line bg-card p-6 text-base leading-7">
        <section>
          <h2 className="font-semibold">Using Preplira</h2>
          <p>
            Preplira provides independent SAT practice, study tools, and classroom features. It is
            unaffiliated with College Board. Practice scores are estimates, and AI responses can
            contain errors. Check important answers as part of your study.
          </p>
        </section>
        <section>
          <h2 className="font-semibold">Accounts and classroom materials</h2>
          <p>
            Keep your sign-in details private. Upload and share only materials you have permission
            to use. Respect other students and teachers. Cheating, harassment, and attempts to
            disrupt the site may result in account or competition restrictions.
          </p>
        </section>
        <section>
          <h2 className="font-semibold">Preplira Pro</h2>
          <p>
            Pro is an optional subscription. The checkout shows the price and billing period before
            you pay. Subscriptions renew until canceled. If you subscribe through Paddle, you can
            cancel through the link in your Paddle receipt. See our{" "}
            <Link to="/refund-policy" className="underline">
              Refund Policy
            </Link>{" "}
            for details. Your statutory consumer rights apply.
          </p>
        </section>
        {PREPLIRA_SUPPORT_EMAIL && (
          <section>
            <h2 className="font-semibold">Contact</h2>
            <a href={`mailto:${PREPLIRA_SUPPORT_EMAIL}`} className="underline">
              {PREPLIRA_SUPPORT_EMAIL}
            </a>
          </section>
        )}
      </div>
    </PageShell>
  );
}
