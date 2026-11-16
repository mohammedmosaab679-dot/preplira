import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
export const Route = createFileRoute("/december-outlook")({
  component: DecemberOutlook,
  head: () => ({ meta: [{ title: "Free December SAT Study Outlook | Preplira" }] }),
});
function DecemberOutlook() {
  return (
    <PageShell
      kicker="Free for everyone · December 2026"
      title="A clearer plan for December."
      intro="An editorial preparation outlook, published November 16, 2026. These are study priorities based on the published SAT skill domains, not predictions of actual exam questions."
    >
      <section className="rounded-2xl bg-moss/10 p-6">
        <h2 className="font-display text-2xl">What we know—and what we can prepare.</h2>
        <p className="mt-3 text-sm leading-7">
          The test covers published Reading & Writing and Math domains. No reliable source can tell
          us which unreleased questions you will receive. Use your recent mistakes to decide where
          to spend extra practice time.
        </p>
      </section>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {[
          {
            title: "Reading & Writing",
            to: "/english" as const,
            items: [
              "Revisit sentence boundaries, agreement, and punctuation.",
              "Practice using evidence for inference and main-idea questions.",
              "Explain the relationship before choosing a transition.",
              "Review vocabulary in context and rhetorical purpose.",
            ],
            source: "https://satsuite.collegeboard.org/sat/whats-on-the-test/reading-writing",
          },
          {
            title: "Math",
            to: "/math" as const,
            items: [
              "Check your algebra: linear equations, systems, and functions.",
              "Review nonlinear relationships and equivalent expressions.",
              "Practice ratios, percentages, data analysis, and probability.",
              "Revisit geometry, trigonometry, and efficient calculator use.",
            ],
            source: "https://satsuite.collegeboard.org/sat/whats-on-the-test/math",
          },
        ].map((section) => (
          <section key={section.title} className="teacher-panel">
            <h2 className="font-display text-2xl">{section.title}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold">
              <Link to={section.to} className="text-tomato">
                Open the subject hub ↗
              </Link>
              <a
                href={section.source}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Official topic outline
              </a>
            </div>
          </section>
        ))}
      </div>
      <section className="teacher-panel mt-6">
        <h2 className="font-display text-2xl">Your final-week routine</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7">
          <li>Start with a timed practice sitting, then review every uncertain answer.</li>
          <li>Choose two recurring weaknesses and do a short focused set each day.</li>
          <li>Revisit missed questions without looking at the explanations first.</li>
          <li>In the final days, check your Bluebook setup, pacing, and test-day plan.</li>
        </ol>
        <p className="mt-5 text-xs leading-6 text-muted-foreground">
          This page is free and already available in the local site. Updates should be based on new
          verified public information, not rumors, leaked questions, or promises of a score
          increase.
        </p>
      </section>
    </PageShell>
  );
}
