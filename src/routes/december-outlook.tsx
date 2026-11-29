import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { DECEMBER_FORECAST_FORM } from "@/lib/dated-practice-content";

export const Route = createFileRoute("/december-outlook")({
  component: DecemberOutlook,
  head: () => ({ meta: [{ title: "Free December 2026 SAT Forecast | Preplira" }] }),
});

const sources = {
  date: "https://satsuite.collegeboard.org/dates/december-5-2026-sat-test-date",
  structure: "https://satsuite.collegeboard.org/sat/whats-on-the-test/structure",
  reading: "https://satsuite.collegeboard.org/k12-educators/about/alignment/reading",
  math: "https://satsuite.collegeboard.org/k12-educators/about/alignment/math",
  october: "https://thetestadvantage.com/blog/october-3-2026-international-sat-reddit-discussion",
  november:
    "https://www.reddit.com/r/Sat/comments/1xpy26s/official_november_7_2026_international_sat/",
  difficulty:
    "https://www.reddit.com/r/Sat/comments/1xqbztb/compared_to_august_sat_and_october_sat_how_was/",
};

const priorities = [
  {
    title: "Reading & Writing",
    link: "/english",
    official: sources.reading,
    blueprint:
      "Craft and Structure and Information and Ideas together account for roughly 54% of scored questions. Conventions and Expression of Ideas make up the rest.",
    items: [
      "For inference and evidence questions, separate what the study found from what the authors suggest. Practice choosing the claim the evidence actually supports.",
      "For vocabulary in context, predict the meaning from the sentence before looking at the choices. Practice on science and humanities passages.",
      "Keep practicing sentence boundaries, transitions, and student notes. Start each notes question by reading the student’s goal.",
    ],
  },
  {
    title: "Math",
    link: "/math",
    official: sources.math,
    blueprint:
      "Algebra and Advanced Math each make up about 35% of scored questions. Data analysis and geometry each make up about 15%.",
    items: [
      "Spend most of your Math prep on linear systems, equivalent expressions, and nonlinear models. Check how many solutions a quadratic or system can have.",
      "Practice reading function tables and calculating a mean from frequencies. In Desmos, use tables for data and intersections for systems.",
      "Give yourself a few timed questions on similar triangles and circles, including ones that take more than one step.",
    ],
  },
] as const;

function DecemberOutlook() {
  return (
    <PageShell
      kicker="Free · International SAT prep"
      title="December 2026 SAT Forecast"
      intro="A practice forecast for December 5, 2026. College Board’s published test blueprint guides the topic mix, and public student reports inform which skills to drill under time pressure."
    >
      <section className="lab-card mb-6 flex flex-wrap items-center justify-between gap-5 p-6">
        <div>
          <h2 className="font-display text-2xl">Take the free forecast exam</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            98 questions across four timed modules. Includes a harder second module in both
            subjects, worked solutions, and an estimated score.
          </p>
        </div>
        <Link
          to="/mock-exam"
          search={{ dated: DECEMBER_FORECAST_FORM.id }}
          hash="dated-practice"
          className="lab-button"
        >
          Open the forecast exam
        </Link>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        {priorities.map((section) => (
          <section key={section.title} className="teacher-panel">
            <h2 className="font-display text-2xl">{section.title}</h2>
            <p className="mt-3 text-sm leading-6">{section.blueprint}</p>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
              <Link to={section.link} className="text-tomato">
                Practice this subject
              </Link>
              <a href={section.official} className="underline">
                Official specifications
              </a>
            </div>
          </section>
        ))}
      </div>

      <section className="teacher-panel mt-6">
        <h2 className="font-display text-2xl">What the recent sittings suggest</h2>
        <p className="mt-3 text-sm leading-6">
          October and November reports described time pressure on dense Reading & Writing passages
          and multi-step Math questions. Students disagreed over which sitting felt harder. The
          useful takeaway is to practice dense passages and a mixed set of late-module Math
          questions with a timer.
        </p>
        <p className="mt-3 text-sm leading-6">
          The published format and domain mix are the strongest evidence. Student reports are
          informal and can vary by form and adaptive route. Exact December questions, passage
          topics, and relative difficulty are unknown.
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <a href={sources.date} className="underline">
            Official test date
          </a>
          <a href={sources.structure} className="underline">
            Official test format
          </a>
          <a href={sources.october} className="underline">
            October international recap
          </a>
          <a href={sources.november} className="underline">
            November international discussion
          </a>
          <a href={sources.difficulty} className="underline">
            Student difficulty comparisons
          </a>
        </div>
      </section>

      <section className="teacher-panel mt-6">
        <h2 className="font-display text-2xl">What other forecasts recommend</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6">
          <li>
            Strategic Test Prep suggests preparing for harder nonlinear Math and text-completion
            questions in Module 2.{" "}
            <a
              href="https://www.strategictestprep.com/post/december-sat-predictions-2026-10-question-types-to-review-before-test-day"
              className="underline"
            >
              Strategic Test Prep forecast
            </a>
          </li>
          <li>
            PrepGenix uses the official domain proportions and recommends prioritizing algebra and
            advanced math.{" "}
            <a
              href="https://prepgenix.com/blog/december-2026-sat-predictions/"
              className="underline"
            >
              PrepGenix forecast
            </a>
          </li>
          <li>
            The Test Advantage’s review of its own Math archive highlights equations, including
            linear systems and quadratics.{" "}
            <a
              href="https://thetestadvantage.com/blog/december-2026-sat-math-prediction"
              className="underline"
            >
              The Test Advantage forecast
            </a>
          </li>
        </ul>
        <p className="mt-3 text-sm">
          We use those recommendations to choose practice drills. College Board’s published topic
          mix is the better guide to how much time to spend on each domain.
        </p>
      </section>
      <section className="teacher-panel mt-6">
        <h2 className="font-display text-2xl">Your final week</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6">
          <li>Take the forecast in one sitting and mark guesses as you go.</li>
          <li>
            Review missed questions and correct guesses. Pick the two skills that cost you the most
            points or time.
          </li>
          <li>
            Do a short timed drill for each skill. In the last two days, check Bluebook and revisit
            your pacing plan.
          </li>
        </ol>
      </section>
    </PageShell>
  );
}
