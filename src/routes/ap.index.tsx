import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { TrackFrame } from "@/components/track/TrackFrame";
import { TryQuestion } from "@/components/track/TryQuestion";
import { AP_SAMPLE, AP_SUBJECTS, apTone, getApSubject, POPULAR_AP } from "@/lib/ap-content";
import { pageMeta } from "@/lib/seo";
import { REPLAY_EVENT } from "@/lib/welcome-tour";

export const Route = createFileRoute("/ap/")({
  head: () => ({
    meta: pageMeta(
      "AP Exam Prep for Every Subject | Preplira",
      "Every AP course in one place: units, exam formats, practice questions with explanations and a study plan.",
    ),
  }),
  component: ApHome,
});

function ApHome() {
  const popular = POPULAR_AP.map((slug) => getApSubject(slug)!);
  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-14 pb-14 md:grid-cols-[1.1fr_1fr] md:pt-20 md:pb-20">
        <div>
          <p className="track-rise font-mono text-xs uppercase tracking-[0.18em] text-tomato">
            Preplira for AP
          </p>
          <h1 className="track-rise mt-4 font-display text-[clamp(2.6rem,6.4vw,4.6rem)] leading-[0.98] font-semibold tracking-tight text-balance [animation-delay:60ms]">
            Every AP subject. <span className="track-gradient-text">Aim for the 5.</span>
          </h1>
          <p className="track-rise mt-5 max-w-[44ch] text-pretty text-lg leading-8 text-muted-foreground [animation-delay:110ms]">
            Units and exam formats for all {AP_SUBJECTS.length} courses, with practice built like
            the real exam.
          </p>
          <div className="track-rise mt-8 flex flex-wrap gap-3 [animation-delay:160ms]">
            <Link
              to="/ap/subjects"
              className="rounded-full bg-tomato px-6 py-3 text-[15px] font-semibold text-tomato-ink transition-[opacity,transform] hover:-translate-y-0.5 hover:opacity-95"
            >
              Find your subject
            </Link>
            <Link
              to="/ap/practice"
              className="rounded-full border border-line px-6 py-3 text-[15px] font-semibold transition-colors hover:border-tomato hover:text-tomato"
            >
              Practice questions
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
          track="ap"
          label="AP Biology · Gene expression"
          stem={AP_SAMPLE.prompt}
          question={AP_SAMPLE}
          more={{ to: "/ap/practice", label: "More practice" }}
        />
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Popular subjects</h2>
            <Link
              to="/ap/subjects"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-tomato"
            >
              All {AP_SUBJECTS.length} subjects
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((subject, i) => (
              <Link
                key={subject.slug}
                to="/ap/$subject"
                params={{ subject: subject.slug }}
                data-tone={apTone(subject.category)}
                className="track-card track-rise group flex items-center justify-between gap-4 px-5 py-4"
                style={{ animationDelay: `${200 + i * 40}ms` }}
              >
                <span className="track-tone-chip font-display text-sm font-semibold">
                  {subject.name.slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-semibold leading-tight">
                    AP {subject.name}
                  </h3>
                  <p className="track-tone-text mt-1 text-xs font-medium">{subject.category}</p>
                </div>
                <ArrowRight
                  size={16}
                  className="flex-none text-tomato transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </TrackFrame>
  );
}
