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
          <h2 className="font-semibold">About Preplira</h2>
          <p>
            Preplira (preplira.fyi) is an SAT practice website with lessons, practice questions,
            full-length mock exams, score estimates, competitive games and classes run by teachers.
            This policy explains what data the site collects, why, who can see it and how to have it
            deleted.
          </p>
        </section>
        <section>
          <h2 className="font-semibold">Google sign-in</h2>
          <p>
            If you choose “Continue with Google”, Google shares your name, email address and profile
            picture with Preplira. We use them only to create your account, sign you in and show
            your name in your account. Preplira does not ask for access to your Gmail, Drive,
            Calendar, contacts or other Google data.
          </p>
          <p className="mt-2">
            We do not sell Google account data, use it for advertising or use it to train AI models.
            It is stored with your account by our sign-in provider, Supabase, until you ask us to
            delete the account.
          </p>
        </section>
        <section>
          <h2 className="font-semibold">What Preplira collects and why</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Account details, such as your email, profile name and account type, to sign you in and
              personalize your account.
            </li>
            <li>
              Answers, scores and study activity, to show your progress, estimate scores, keep
              streaks and run competitive features.
            </li>
            <li>
              Classroom content, such as assignments, submissions and messages, to run classes
              between teachers and students.
            </li>
            <li>Anything you send to an AI feature, to answer you and apply usage limits.</li>
            <li>Subscription status, to give you Pro access.</li>
            <li>
              Anonymous visit counts (which page, on which day), to see what is used. They are not
              linked to you or your device.
            </li>
            <li>
              Your ACT, AP and EST practice results when you are signed in, including the questions
              you missed, so your progress and AI study tools work on any device. Clear results on
              the Progress page deletes them.
            </li>
            <li>
              If you turn on streak reminders, the notification address your browser gives us, so we
              can send them. Turning reminders off deletes it.
            </li>
          </ul>
          <p className="mt-2">
            We use browser storage to keep you signed in, save unfinished tests and remember your
            preferences.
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
        <section>
          <h2 className="font-semibold">Storage, security and deletion</h2>
          <p>
            Account and study data is stored in Supabase, and the website is hosted on Cloudflare,
            which processes technical request data such as IP addresses to deliver and protect the
            site. Data is sent over encrypted connections, and access rules limit each account to
            the data it is allowed to see. We keep your data while your account exists. You can ask
            us to delete your account and its data using the contact below.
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
