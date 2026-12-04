import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { PREPLIRA_SUPPORT_EMAIL } from "@/components/PolicyLinks";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About Preplira: How Our SAT Practice Tests Are Made",
      "Preplira is an independent, mostly free digital SAT prep site. How the practice tests are written and checked, what is free, and how to reach us.",
    ),
  }),
  component: AboutPage,
});

const sections = [
  {
    title: "What Preplira is",
    body: "An independent site for digital SAT prep: full-length practice tests, lessons for every Reading and Writing skill, Math practice with Desmos, a question bank and an AI tutor. Most of it is free, and you don't need an account to start.",
  },
  {
    title: "Why Preplira exists",
    body: "Good SAT practice should not depend on what a family can pay. Preplira is built and run independently, with one goal: give every student realistic full-length tests, clear lessons that explain why an answer is right, and honest feedback on what to study next. That is why the core of the site is free, and why we keep improving the tests based on what students tell us.",
  },
  {
    title: "How the practice tests are made",
    body: "Questions are written for Preplira; some Reading passages are excerpts from public-domain literature, as on the real test. Tests follow the digital SAT's format: two timed modules per subject, the same question types and skill areas, and the same calculator and reference sheet in Math. We never copy real or leaked SAT questions.",
  },
  {
    title: "How we keep them realistic",
    body: "Each new version of the tests is reviewed for difficulty, question type, wording, passage length and variety before it goes live, and automated checks stop the same questions from repeating too often across tests. Reading and Writing passages run long and hard, and Math questions take several steps, as on the real test.",
  },
  {
    title: "What your score means",
    body: "Scores are estimates based on how many questions you answer correctly and how hard they are. They show your progress and where to focus, but they are not official College Board scores.",
  },
  {
    title: "What's free and what's Pro",
    body: "Free: over a thousand practice tests, 50 adaptive tests, every lesson, the question bank and a monthly AI tutor allowance. Pro adds the rest of the adaptive tests and AI that explains your mistakes and plans your study.",
  },
];

function AboutPage() {
  return (
    <PageShell
      kicker="About"
      title="SAT practice you can trust."
      intro="Why Preplira exists, how the tests are made, and what to expect from them."
    >
      <div className="grid max-w-3xl gap-4">
        {sections.map((section) => (
          <section key={section.title} className="lab-card p-6">
            <h2 className="font-display text-2xl">{section.title}</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">{section.body}</p>
          </section>
        ))}
        <section className="lab-card p-6">
          <h2 className="font-display text-2xl">Independent</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Preplira is not affiliated with or endorsed by College Board. SAT is a registered
            trademark of College Board.
          </p>
        </section>
        <section className="lab-card p-6">
          <h2 className="font-display text-2xl">Get in touch</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Found a mistake in a question, or have an idea? Email{" "}
            <a href={`mailto:${PREPLIRA_SUPPORT_EMAIL}`} className="font-semibold underline">
              {PREPLIRA_SUPPORT_EMAIL}
            </a>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/mock-exam" className="lab-button">
              Take a free practice test
            </Link>
            <Link to="/learn" className="lab-button-secondary">
              Browse the lessons
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
