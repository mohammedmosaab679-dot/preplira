import { pageMeta } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/refund-policy")({
  component: RefundPolicyPage,
  head: () => ({ meta: pageMeta("Refund Policy | Preplira", "Preplira Pro refund terms.") }),
});

function RefundPolicyPage() {
  return (
    <PageShell kicker="Preplira Pro" title="Refund policy">
      <div className="max-w-3xl space-y-5 rounded-2xl border border-line bg-card p-6 text-sm leading-7">
        <section>
          <h2 className="text-base font-semibold">Canceling your subscription</h2>
          <p>
            You can cancel anytime to stop future charges. Your Pro access continues until the end
            of the period you already paid for. Canceling does not automatically issue a refund.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold">Refund eligibility</h2>
          <p>
            Preplira Pro payments are generally non-refundable, including unused time in a billing
            period. Your statutory consumer rights still apply. Paddle may also approve a refund
            under its refund policy.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold">Manage a purchase made through Paddle</h2>
          <p>
            Use the link in your Paddle receipt or visit{" "}
            <a href="https://paddle.net/" className="font-semibold text-tomato underline">
              Paddle buyer support
            </a>{" "}
            to cancel or request an eligible refund. See the full{" "}
            <a
              href="https://www.paddle.com/legal/refund-policy"
              className="font-semibold text-tomato underline"
            >
              Paddle refund policy
            </a>{" "}
            for details.
          </p>
        </section>
        <Link to="/pro" className="inline-block font-semibold text-tomato underline">
          Back to Preplira Pro
        </Link>
      </div>
    </PageShell>
  );
}
