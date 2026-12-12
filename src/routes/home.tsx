import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/LabNavigation";
import { PolicyLinks } from "@/components/PolicyLinks";
import { HomeStudyCard } from "@/components/HomeStudyCard";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "Preplira | SAT Mock Exams and Practice" },
      {
        name: "description",
        content: "Preplira: diagnostics, adaptive timed tests, AI drills, and friend competitions.",
      },
      { property: "og:title", content: "Preplira | SAT Mock Exams and Practice" },
      {
        property: "og:description",
        content:
          "Diagnostics, adaptive timed tests, AI drills and friend competitions at Preplira.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <SiteHeader />
      <main id="main-content">
        <section className="relative mx-auto max-w-6xl overflow-hidden px-6 pt-12 pb-16 md:pt-16 md:pb-20">
          <div className="absolute -top-24 -right-24 -z-10 size-[420px] rounded-full bg-butter/30" />
          <div className="absolute -bottom-28 -left-20 -z-10 size-[320px] rounded-full bg-tomato/15" />
          <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
            <div>
              <h1 className="animate-rise font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.9] font-bold tracking-tight text-balance">
                Preplira
              </h1>
              <p className="animate-rise mt-6 max-w-[42ch] text-pretty text-lg text-muted-foreground [animation-delay:120ms]">
                SAT practice, lessons and full mock exams, with a score estimate.
              </p>
              <div className="animate-rise mt-8 flex flex-wrap gap-3 [animation-delay:180ms]">
                <Link
                  to={user ? "/training" : "/practice"}
                  className="rounded-full bg-tomato px-6 py-3 text-base font-semibold text-tomato-ink transition-colors hover:bg-ink"
                >
                  {user ? "Continue your next session →" : "Start practicing →"}
                </Link>
                <Link
                  to="/mock-exam"
                  className="rounded-full border border-ink px-6 py-3 text-base font-semibold transition-colors hover:bg-ink hover:text-paper"
                >
                  Take a mock exam
                </Link>
              </div>
              {user && (
                <p className="mt-3 max-w-[42ch] text-sm text-muted-foreground">
                  Today’s set is picked from the questions you recently missed or guessed.
                </p>
              )}
              <GuestSignUp />
            </div>
            <HomeStudyCard />
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <dl className="grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Practice", "English and Math questions with an explanation for every answer."],
              [
                "Mock exams",
                "Full-length adaptive tests that follow the real test's format and timing.",
              ],
              ["Lessons", "Short lessons on every skill, with worked examples."],
              ["Progress", "Your score estimate and the skills to work on next."],
            ].map(([title, text]) => (
              <div key={title}>
                <dt className="font-display text-xl font-semibold">{title}</dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 lg:flex-row">
          <div className="flex items-center gap-3">
            <img src="/preplira-logo.png" alt="" className="size-12 rounded-full" />
            <div>
              <div className="font-display text-xl font-semibold tracking-tight">Preplira</div>
              <p className="mt-1 text-sm text-muted-foreground">
                Your SAT study system. Built for real progress.
              </p>
              <a
                className="mt-2 inline-block text-xs underline"
                href="https://satsuite.collegeboard.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                Independent platform · Not affiliated with College Board
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold">
            <Link to="/dashboard">My dashboard</Link>
            <Link to="/learn" search={{ view: "resources" }}>
              Resources
            </Link>
            <Link to="/pro" className="text-tomato">
              Pro · $9.99/month
            </Link>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-8 text-xs text-muted-foreground">
          <PolicyLinks />
        </div>
      </footer>
    </div>
  );
}

/** For visitors who are not signed in: what a free account adds, one step from the homepage. */
function GuestSignUp() {
  const { user, loading } = useAuth();
  if (loading || user) return null;
  return (
    <p className="mt-5 text-sm text-muted-foreground">
      Free account: save your scores, take 50 adaptive tests and use the AI tutor.{" "}
      <Link
        to="/auth"
        search={{ returnTo: undefined }}
        className="font-semibold text-tomato underline"
      >
        Create one free
      </Link>
    </p>
  );
}
