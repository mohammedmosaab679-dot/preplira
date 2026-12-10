import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/LabNavigation";
import { PolicyLinks } from "@/components/PolicyLinks";
import { HomeStudyCard } from "@/components/HomeStudyCard";
import { HomeTrainingStrip } from "@/components/HomeTrainingStrip";
import { LESSONS } from "@/lib/lessons";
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
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <SiteHeader />

      <main id="main-content">
        <section className="relative mx-auto max-w-6xl overflow-hidden px-6 pt-14 pb-20 md:pt-20 md:pb-24">
          <div className="absolute -top-24 -right-24 -z-10 size-[420px] rounded-full bg-butter/30" />
          <div className="absolute -bottom-28 -left-20 -z-10 size-[320px] rounded-full bg-tomato/15" />

          <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="animate-rise font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground [animation-delay:40ms]">
                English & Math · Made to make sense
              </p>
              <h1 className="animate-rise mt-4 font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.9] font-bold tracking-tight text-balance">
                Preplira
              </h1>
              <p className="animate-rise mt-6 max-w-[42ch] text-pretty text-muted-foreground [animation-delay:120ms]">
                Preplira is an SAT practice website for students and teachers: clear lessons,
                focused practice, full-length mock exams with score estimates, and teacher-led
                classes. You can sign in with Google or email to save your progress.
              </p>
              <div className="animate-rise mt-8 flex flex-wrap gap-3 [animation-delay:180ms]">
                <Link
                  to="/mock-exam"
                  className="rounded-full bg-tomato px-6 py-3 text-base font-semibold text-tomato-ink transition-colors hover:bg-ink"
                >
                  Take a full mock exam →
                </Link>
                <a
                  href="/learn"
                  className="rounded-full border border-ink px-6 py-3 text-base font-semibold transition-colors hover:bg-ink hover:text-paper"
                >
                  Explore the lessons
                </a>
              </div>
              <GuestSignUp />
            </div>

            <HomeStudyCard />
          </div>
        </section>

        <HomeTrainingStrip />

        <section id="practice" className="mx-auto max-w-6xl px-6 pb-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Practice resources
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
              01 / practice
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                slug: "craft-structure",
                number: "01",
                title: "Craft & Structure",
                description: "Purpose, transitions, words in context, and how arguments are built.",
                tone: "bg-tomato/8 hover:bg-tomato/15 text-tomato",
              },
              {
                slug: "information-ideas",
                number: "02",
                title: "Information & Ideas",
                description: "Main ideas, inference, evidence, and quantitative reasoning.",
                tone: "bg-butter/15 hover:bg-butter/25 text-moss",
              },
              {
                slug: "standard-english",
                number: "03",
                title: "Standard English",
                description: "Boundaries, agreement, modifiers, punctuation, and usage.",
                tone: "bg-lilac/20 hover:bg-lilac/30 text-ink",
              },
            ].map((item) => (
              <Link
                key={item.slug}
                to="/practice/$skill"
                params={{ skill: item.slug }}
                className={`animate-rise group rounded-[min(4vw,24px)] p-6 outline-1 -outline-offset-1 outline-ink/5 transition-colors ${item.tone}`}
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.15em]">
                  {item.number} · targeted set
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-pretty text-muted-foreground">{item.description}</p>
                <span className="mt-5 inline-block text-sm font-semibold transition-transform group-hover:translate-x-1">
                  Open set →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line p-7 md:p-9">
            <div>
              <span className="lab-eyebrow text-tomato">When you’re ready</span>
              <h2 className="mt-3 font-display text-3xl">Put the pieces together.</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                Full SAT and section mocks live in Exams. Your results, study plan and revision stay
                together in Dashboard.
              </p>
            </div>
            <Link to="/mock-exam" className="lab-button">
              Open Exams →
            </Link>
          </div>
        </section>

        <section id="modules" className="border-y border-line bg-ink text-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1fr_1.3fr]">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-butter">
                03 / learn
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-balance md:text-5xl">
                Study modules built around real R&W skills.
              </h2>
              <p className="mt-4 max-w-[36ch] text-pretty text-paper/60">
                {LESSONS.length} in-depth lessons with clear methods, worked solutions, and practice
                that explains every answer. Understand the reasoning, then solve it yourself.
              </p>
            </div>
            <div className="grid gap-3">
              {LESSONS.slice(0, 4).map((lesson, index) => (
                <Link
                  key={lesson.slug}
                  to="/lesson/$slug"
                  params={{ slug: lesson.slug }}
                  className="flex items-center gap-4 rounded-2xl bg-paper/5 p-4 outline-1 -outline-offset-1 outline-paper/10 transition-colors hover:bg-paper/10"
                >
                  <span className="font-mono text-sm text-butter">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <div className="font-medium">{lesson.title}</div>
                    <div className="text-sm text-paper/50">{lesson.summary}</div>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-paper/40">
                    {lesson.minutes} min
                  </span>
                </Link>
              ))}
              <Link to="/learn" className="pt-3 text-xs font-semibold text-butter">
                Explore all {LESSONS.length} lessons, Rule Lab and Desmos →
              </Link>
            </div>
          </div>
        </section>

        <section id="tips" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Tips that raise your score
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
              04 / strategies
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col justify-between rounded-[min(4vw,24px)] bg-tomato p-8 text-tomato-ink">
              <p className="font-display text-2xl leading-snug font-semibold text-balance md:text-3xl">
                Name the skill. Find the evidence. Explain your choice.
              </p>
              <p className="mt-4 leading-relaxed">
                Identify what the question tests, then use the passage or a specific grammar rule to
                justify your answer. Eliminate choices you cannot prove.
              </p>
              <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.15em] opacity-80">
                Your solving routine
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-[min(4vw,24px)] bg-paper p-6 outline-1 -outline-offset-1 outline-ink/5">
                <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-moss">
                  Tip 02
                </div>
                <p className="mt-2 text-pretty">
                  Never pick the first answer that sounds smart. The test rewards the one the text
                  supports.
                </p>
              </div>
              <div className="rounded-[min(4vw,24px)] bg-paper p-6 outline-1 -outline-offset-1 outline-ink/5">
                <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-tomato">
                  Tip 03
                </div>
                <p className="mt-2 text-pretty">
                  Drill boundaries until commas, semicolons, and dashes become reflex.
                </p>
              </div>
            </div>
          </div>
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
