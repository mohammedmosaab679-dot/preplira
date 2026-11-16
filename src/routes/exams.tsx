import { createFileRoute, redirect } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/exams")({
  beforeLoad: () => {
    throw redirect({ to: "/learn", search: { view: "resources", resource: "official" } });
  },
  head: () => ({
    meta: [
      { title: "Official SAT resources & upcoming dates · Preplira" },
      {
        name: "description",
        content: "Official College Board SAT practice resources and confirmed upcoming test dates.",
      },
      { property: "og:title", content: "Official SAT resources & upcoming dates" },
      {
        property: "og:description",
        content: "Bluebook, official question-bank resources, and confirmed SAT weekend dates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OfficialResources,
});

const PAPERS = [
  {
    name: "Bluebook practice tests",
    note: "Full adaptive Digital SAT practice in College Board's official testing app.",
    href: "https://bluebook.collegeboard.org/students/download-bluebook",
  },
  {
    name: "Linear practice tests (PDF)",
    note: "Printable nonadaptive versions with answer explanations.",
    href: "https://satsuite.collegeboard.org/practice/practice-tests/paper",
  },
  {
    name: "Student Question Bank",
    note: "Filter official questions by domain, skill, and difficulty.",
    href: "https://satsuitequestionbank.collegeboard.org/",
  },
  {
    name: "Khan Academy official prep",
    note: "Free Digital SAT skill practice created with College Board.",
    href: "https://www.khanacademy.org/test-prep/digital-sat",
  },
];

const EXAMS = [
  { date: "November 7, 2026", registration: "October 23, 2026", late: "October 27, 2026" },
  { date: "December 5, 2026", registration: "November 20, 2026", late: "November 24, 2026" },
  { date: "March 6, 2027", registration: "February 19, 2027", late: "February 23, 2027" },
  { date: "May 1, 2027", registration: "April 16, 2027", late: "April 20, 2027" },
  { date: "June 5, 2027", registration: "May 21, 2027", late: "May 25, 2027" },
];

export function OfficialResources({ embedded = false }: { embedded?: boolean } = {}) {
  return (
    <PageShell
      embedded={embedded}
      kicker="Official resources"
      title="Practice with the real tools"
      intro="Use this site for targeted practice and review, then use College Board's official tools for full-length testing and confirmed scheduling information."
    >
      <div className="grid gap-8">
        <section>
          <h2 className="mb-4 font-display text-2xl font-bold">Official practice</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {PAPERS.map((paper) => (
              <a
                key={paper.href}
                href={paper.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-card p-5 outline-1 -outline-offset-1 outline-ink/10 transition-transform hover:-translate-y-0.5"
              >
                <div className="font-display text-xl font-bold">{paper.name}</div>
                <p className="mt-1 text-sm text-muted-foreground">{paper.note}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-tomato">
                  Open official resource ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-bold">Confirmed SAT weekend dates</h2>
            <a
              href="https://satsuite.collegeboard.org/sat/dates-deadlines"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold underline"
            >
              Verify on College Board ↗
            </a>
          </div>
          <div className="grid gap-3">
            {EXAMS.map((exam) => (
              <div
                key={exam.date}
                className="grid gap-2 rounded-2xl bg-card p-5 outline-1 -outline-offset-1 outline-ink/10 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div>
                  <div className="font-display text-xl font-bold">{exam.date}</div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Registration deadline: {exam.registration} · Late/change deadline: {exam.late}
                  </p>
                </div>
                <a
                  href="https://satsuite.collegeboard.org/sat/registration"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="justify-self-start rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper sm:justify-self-end"
                >
                  Registration info ↗
                </a>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl bg-butter/20 p-4 text-sm text-muted-foreground">
            Preplira does not predict which question types will appear on a specific test
            date. Prepare across all Reading &amp; Writing domains and use official practice tests
            to measure readiness.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
