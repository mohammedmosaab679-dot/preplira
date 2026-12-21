import { createFileRoute, Link } from "@tanstack/react-router";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { ACT_SCORING, ACT_SECTIONS } from "@/lib/act-content";
import { ACT2_SUBJECTS } from "@/lib/act2/subjects";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/act/learn")({
  head: () => ({
    meta: pageMeta(
      "ACT Strategies, Scoring and Test-Day Guide | Preplira",
      "How the ACT is scored, a strategy for every section and a test-day checklist.",
    ),
  }),
  component: ActLearn,
});

const TEST_DAY = [
  "Admission ticket and an acceptable photo ID.",
  "Sharpened No. 2 pencils and an eraser, if you test on paper.",
  "A permitted calculator with fresh batteries; check the ACT calculator policy first.",
  "A watch without an alarm or internet connection.",
  "Water and a snack for the break.",
  "Arrive early: late arrivals may not be admitted.",
];

function ActLearn() {
  return (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="Learn the ACT"
          title="Know the test before test day."
          intro="How scores are built, what each section rewards and what to bring."
        />
        <section id="scoring" className="scroll-mt-28">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Scoring</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACT_SCORING.map((item, i) => (
              <div
                key={item.label}
                className="track-card track-rise p-5"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-3xl font-semibold text-tomato">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-[70ch] text-sm leading-6 text-muted-foreground">
            Your raw score (questions right) becomes a 1–36 scale score for each section. Wrong
            answers cost nothing, so answer every question, even with a guess.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Section strategies</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {ACT_SECTIONS.map((section) => (
              <div key={section.id} className="track-card p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">{section.name}</h3>
                  <Link
                    to="/act/$section"
                    params={{ section: section.id }}
                    className="text-sm font-semibold text-tomato"
                  >
                    Practice →
                  </Link>
                </div>
                <ul className="mt-3 grid gap-2">
                  {section.strategies.map((tip) => (
                    <li key={tip} className="flex gap-2.5 text-sm leading-6">
                      <span
                        className="mt-2 size-1.5 flex-none rounded-full bg-tomato"
                        aria-hidden="true"
                      />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold tracking-tight">ACT 2 study notes</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACT2_SUBJECTS.map((subject) => (
              <Link
                key={subject.id}
                to="/act/study/$subject"
                params={{ subject: subject.id }}
                className="track-card p-5"
              >
                <h3 className="font-display text-xl font-semibold">{subject.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {subject.parts * subject.questionsPerPart} questions in{" "}
                  {subject.parts * subject.minutesPerPart} minutes
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section id="test-day" className="mt-14 scroll-mt-28">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Test-day checklist</h2>
          <ul className="track-card mt-5 grid gap-1 p-4 sm:grid-cols-2">
            {TEST_DAY.map((item) => (
              <li key={item}>
                <label className="flex cursor-pointer gap-3 rounded-lg p-2.5 text-sm leading-6 hover:bg-accent">
                  <input type="checkbox" className="mt-1 size-4 accent-[var(--tomato)]" />
                  {item}
                </label>
              </li>
            ))}
          </ul>
        </section>
      </TrackSection>
    </TrackFrame>
  );
}
