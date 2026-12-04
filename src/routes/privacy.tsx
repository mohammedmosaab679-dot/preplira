import { pageMeta } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { PREPLIRA_SUPPORT_EMAIL } from "@/components/PolicyLinks";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: pageMeta(
      "Privacy Policy | Preplira",
      "How Preplira collects, uses and protects your data.",
    ),
  }),
});

function PrivacyPage() {
  return (
    <PageShell kicker="Preplira" title="Privacy Policy">
      <div className="max-w-3xl space-y-6 rounded-2xl border border-line bg-card p-6 text-base leading-7">
        <section>
          <h2 className="font-semibold">What Preplira processes</h2>
          <p>
            We use account details such as your email, profile name, and account type to provide
            sign-in and personalize your account. Your answers, scores, and activity support
            progress tracking, streaks, and competitive features. We use browser storage for sign-in
            and preferences.
          </p>
        </section>
        <section>
          <h2 className="font-semibold">What others can see</h2>
          <p>
            Your display name and competitive results can appear on leaderboards. Teachers and
            course members can see information you share with them through classroom features,
            according to their roles.
          </p>
        </section>
        <section>
          <h2 className="font-semibold">Service providers</h2>
          <p>
            Supabase supports sign-in and stores app data. If you choose Google sign-in, Google
            authenticates your account. If you use an AI feature, the information you submit,
            including any attachments, may be sent to OpenAI to generate a response. Avoid including
            private information that the AI tool does not need.
          </p>
          <p className="mt-2">
            When a purchase is made through Paddle, Paddle handles payment details. Preplira uses
            subscription status to provide Pro access. See{" "}
            <a href="https://www.paddle.com/legal/privacy" className="underline">
              Paddle’s privacy notice
            </a>{" "}
            for information about its processing.
          </p>
        </section>
        {PREPLIRA_SUPPORT_EMAIL && (
          <section>
            <h2 className="font-semibold">Privacy questions and requests</h2>
            <p>
              To ask about your data or request access, correction, or deletion, contact{" "}
              <a href={`mailto:${PREPLIRA_SUPPORT_EMAIL}`} className="underline">
                {PREPLIRA_SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>
        )}
      </div>
    </PageShell>
  );
}
