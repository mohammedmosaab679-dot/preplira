import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Calculator, FlaskConical, NotebookPen, PenLine } from "lucide-react";
import { TrackFrame } from "@/components/track/TrackFrame";
import { Marked, TryQuestion } from "@/components/track/TryQuestion";
import { ACT_SAMPLE, ACT_SECTIONS } from "@/lib/act-content";
import { pageMeta } from "@/lib/seo";
import { REPLAY_EVENT } from "@/lib/welcome-tour";

export const Route = createFileRoute("/act/")({
  head: () => ({
    meta: pageMeta(
      "ACT Practice, Lessons and Timed Tests | Preplira",
      "Free ACT prep: English, Math, Reading and Science practice with explanations, a timed test, strategies and a scoring guide.",
    ),
  }),
  component: ActHome,
});

const ICONS = {
  english: PenLine,
  math: Calculator,
  reading: BookOpen,
  science: FlaskConical,
  writing: NotebookPen,
} as const;

/** The sentence from the English passage that holds underlined portion 3. */
const SAMPLE_SENTENCE =
  "She had expected dry lists of wind speeds and tide times. Instead, she found [[3|that the keepers had wrote]] about storms that lasted for days.";

function ActHome() {
  return (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-14 pb-14 md:grid-cols-[1.1fr_1fr] md:pt-20 md:pb-20">
        <div>
          <p className="track-rise font-mono text-xs uppercase tracking-[0.18em] text-tomato">
            Preplira for ACT
          </p>
          <h1 className="track-rise mt-4 font-display text-[clamp(2.6rem,6.4vw,4.6rem)] leading-[0.98] font-semibold tracking-tight text-balance [animation-delay:60ms]">
            Practice the ACT <span className="track-gradient-text">the way it’s written.</span>
          </h1>
          <p className="track-rise mt-5 max-w-[44ch] text-pretty text-lg leading-8 text-muted-foreground [animation-delay:110ms]">
            English, Math, Reading and Science in the real layout, with an explanation for every
            answer.
          </p>
          <div className="track-rise mt-8 flex flex-wrap gap-3 [animation-delay:160ms]">
            <Link
              to="/act/practice"
              className="rounded-full bg-tomato px-6 py-3 text-[15px] font-semibold text-tomato-ink transition-[opacity,transform] hover:-translate-y-0.5 hover:opacity-95"
            >
              Start practicing
            </Link>
            <Link
              to="/act/exams"
              className="rounded-full border border-line px-6 py-3 text-[15px] font-semibold transition-colors hover:border-tomato hover:text-tomato"
            >
              ACT 1 full exams
            </Link>
            <Link
              to="/act/exams"
              search={{ subject: "math1" }}
              className="rounded-full border border-line px-6 py-3 text-[15px] font-semibold hover:text-tomato"
            >
              ACT 2 subject tests
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(REPLAY_EVENT))}
              className="px-3 py-3 text-[15px] font-semibold text-muted-foreground hover:text-tomato"
            >
              Take the tour
            </button>
          </div>
        </div>
        <TryQuestion
          track="act"
          label="ACT English · Question 3"
          stem={<Marked text={SAMPLE_SENTENCE} />}
          question={ACT_SAMPLE}
          more={{ to: "/act/practice", label: "More practice" }}
        />
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold tracking-tight">The tests</h2>
            <Link
              to="/act/learn"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-tomato"
            >
              How the ACT is scored
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ACT_SECTIONS.map((section, i) => {
              const Icon = ICONS[section.id];
              return (
                <Link
                  key={section.id}
                  to="/act/$section"
                  params={{ section: section.id }}
                  data-tone={section.id}
                  className="track-card track-rise group flex flex-col px-5 py-4"
                  style={{ animationDelay: `${200 + i * 40}ms` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="track-tone-chip">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <ArrowRight
                      size={15}
                      className="track-tone-text transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold">{section.name}</h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {section.id === "writing" ? "1 essay" : `${section.questions} q`} ·{" "}
                    {section.minutes} min{section.optional ? " · optional" : ""}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </TrackFrame>
  );
}
