import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { TrackFrame } from "@/components/track/TrackFrame";
import { TryQuestion } from "@/components/track/TryQuestion";
import { EST_BLUEPRINTS } from "@/lib/est/blueprint";
import { EST_FORMS, EST_READY_SUBJECTS, estName, estTestTotal } from "@/lib/est/load";
import { pageMeta } from "@/lib/seo";
import type { TrackQuestion } from "@/lib/track-questions";

export const Route = createFileRoute("/est/")({
  head: () => ({
    meta: pageMeta(
      "EST Prep: Free EST I and EST II Practice Tests | Preplira",
      "Free practice for the Egyptian Scholastic Test in the 2026 format: full EST I and EST II tests, practice by topic, explanations and an AI tutor.",
    ),
  }),
  component: EstHome,
});

const SAMPLE: TrackQuestion = {
  id: "est-home-sample",
  skill: "Linear equations",
  prompt:
    "A phone plan costs 90 pounds a month plus 2 pounds for each gigabyte over 10. One month the bill was 126 pounds. How many gigabytes were used?",
  choices: ["18", "28", "36", "46"],
  answer: 1,
  explanation:
    "The extra charge is 126 − 90 = 36 pounds, which pays for 36 ÷ 2 = 18 extra gigabytes. Adding the first 10 gives 28. Stopping at 18 leaves out the gigabytes already in the plan.",
};

function EstHome() {
  const tests = estTestTotal();
  return (
    <TrackFrame homeTo="/est" tagline="EST practice · Standard is free">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-14 pb-14 md:grid-cols-[1.1fr_1fr] md:pt-20 md:pb-20">
        <div>
          <p className="track-rise font-mono text-xs uppercase tracking-[0.18em] text-tomato">
            Preplira for EST
          </p>
          <h1 className="track-rise mt-4 font-display text-[clamp(2.6rem,6.4vw,4.6rem)] leading-[0.98] font-semibold tracking-tight text-balance [animation-delay:60ms]">
            EST I and EST II, <span className="track-gradient-text">in the 2026 format.</span>
          </h1>
          <p className="track-rise mt-5 max-w-[44ch] text-pretty text-lg leading-8 text-muted-foreground [animation-delay:110ms]">
            {tests} full practice test{tests === 1 ? "" : "s"} with the real timing and question
            counts, and an explanation for every answer.
          </p>
          <div className="track-rise mt-8 flex flex-wrap gap-3 [animation-delay:160ms]">
            <Link
              to="/est/exams"
              className="rounded-full bg-tomato px-6 py-3 text-[15px] font-semibold text-tomato-ink transition-[opacity,transform] hover:-translate-y-0.5 hover:opacity-95"
            >
              Take a full test
            </Link>
            <Link
              to="/est/practice"
              className="rounded-full border border-line px-6 py-3 text-[15px] font-semibold transition-colors hover:border-tomato hover:text-tomato"
            >
              Practice by topic
            </Link>
          </div>
        </div>
        <TryQuestion
          track="est"
          label="EST I Math"
          stem={SAMPLE.prompt}
          question={SAMPLE}
          more={{ to: "/est/practice", label: "More practice" }}
        />
      </section>
      <section id="format" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Choose a test</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EST_READY_SUBJECTS.map((id) => {
              const { minutes, questions, choices } = EST_BLUEPRINTS[id];
              const count = EST_FORMS[id].length;
              return (
                <Link
                  key={id}
                  to="/est/exams"
                  search={{ subject: id }}
                  className="track-card group flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-tight">
                      {estName(id)}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {questions} questions · {minutes} min · {choices} choices · {count} test
                      {count === 1 ? "" : "s"}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="flex-none text-tomato transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
          <p className="mt-6 max-w-[70ch] text-sm leading-6 text-muted-foreground">
            EST I is Literacy and Math, with four choices per question. EST II is one subject per
            test, with five choices. Biology, Chemistry and Physics begin with matching sets. Wrong
            answers do not lose marks.
          </p>
        </div>
      </section>
    </TrackFrame>
  );
}
