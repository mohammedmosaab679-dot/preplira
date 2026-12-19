import { createFileRoute } from "@tanstack/react-router";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { AP_SCORES } from "@/lib/ap-content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ap/learn")({
  head: () => ({
    meta: pageMeta(
      "How AP Exams Are Scored and How to Prepare | Preplira",
      "AP scoring from 1 to 5, multiple-choice and free-response strategies, and a month-by-month study plan.",
    ),
  }),
  component: ApLearn,
});

const PLAN = [
  {
    when: "September–December",
    what: "Keep up with class. Check off each unit as you finish it and fix gaps right away.",
  },
  {
    when: "January–February",
    what: "Review the first units again. Start timed multiple-choice sets once a week.",
  },
  { when: "March", what: "Practise free-response questions with the official scoring guidelines." },
  {
    when: "April",
    what: "Take a full timed practice exam. Spend the next week on your weakest units.",
  },
  {
    when: "May",
    what: "Light review, rest and sleep. Know your exam time, room and what to bring.",
  },
];

const STRATEGIES = [
  {
    title: "Multiple choice",
    tips: [
      "There is no penalty for guessing: answer every question.",
      "Work through once and mark the slow ones to return to.",
      "Cross out choices you can rule out; two good eliminations make a guess worth it.",
      "For stimulus-based questions, read the question before the source.",
    ],
  },
  {
    title: "Free response",
    tips: [
      "Answer exactly the task verb: identify, describe, explain and justify ask for different things.",
      "Label each part (a), (b), (c) so readers can find your points.",
      "In math and science, show work and include units; partial credit is real.",
      "In essays, put a clear, defensible claim in the first paragraph.",
    ],
  },
];

function ApLearn() {
  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="Learn AP"
          title="How AP works, and how to prepare."
          intro="What the scores mean, how to approach each section and a simple plan for the year."
        />
        <section id="scoring" className="scroll-mt-28">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Scoring</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-5">
            {AP_SCORES.map((item, i) => (
              <div
                key={item.score}
                className="track-card track-rise p-5 text-center"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <p className="font-display text-5xl font-semibold text-tomato">{item.score}</p>
                <p className="mt-2 text-sm leading-5 text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-[70ch] text-sm leading-6 text-muted-foreground">
            Multiple-choice and free-response sections are combined into a composite, which is
            converted to the 1–5 score. Colleges set their own credit policies, often for a 3, 4 or
            5.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Strategies</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {STRATEGIES.map((group) => (
              <div key={group.title} className="track-card p-6">
                <h3 className="font-display text-xl font-semibold">{group.title}</h3>
                <ul className="mt-3 grid gap-2">
                  {group.tips.map((tip) => (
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

        <section id="plan" className="mt-14 scroll-mt-28">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            Study plan by month
          </h2>
          <ol className="relative mt-6 grid gap-4 border-l-2 border-line pl-6">
            {PLAN.map((step, i) => (
              <li
                key={step.when}
                className="track-card track-rise relative p-5"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span
                  className="absolute top-6 -left-[33px] size-3.5 rounded-full border-2 border-paper bg-tomato"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-tomato">
                  {step.when}
                </p>
                <p className="mt-1.5 text-sm leading-6">{step.what}</p>
              </li>
            ))}
          </ol>
        </section>
      </TrackSection>
    </TrackFrame>
  );
}
