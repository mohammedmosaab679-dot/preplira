import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import { AP_PRACTICE_SLUGS, AP_QUESTIONS, getApSubject } from "@/lib/ap-content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ap/practice")({
  head: () => ({
    meta: pageMeta(
      "AP Practice Questions with Explanations | Preplira",
      "Original AP practice questions for Calculus, Biology, Chemistry, U.S. History, Psychology, Statistics and more.",
    ),
  }),
  component: ApPractice,
});

function ApPractice() {
  const [slug, setSlug] = useState(AP_PRACTICE_SLUGS[0]!);
  const subject = getApSubject(slug);
  const questions = AP_QUESTIONS[slug] ?? [];
  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP practice"
          title="Pick a subject. Learn from every answer."
          intro="Each question is checked as you go with a short explanation. Finished sets are saved to Progress."
        />
        <div
          role="tablist"
          aria-label="Subject"
          className="track-rise mb-6 flex flex-wrap gap-2 [animation-delay:160ms]"
        >
          {AP_PRACTICE_SLUGS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={item === slug}
              onClick={() => setSlug(item)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                item === slug
                  ? "border-tomato bg-tomato text-tomato-ink"
                  : "border-line bg-card hover:border-tomato hover:text-tomato"
              }`}
            >
              {getApSubject(item)?.name ?? item}
            </button>
          ))}
        </div>
        <div className="max-w-3xl">
          <QuestionSet
            key={slug}
            questions={questions}
            track="ap"
            area={slug}
            areaLabel={`AP ${subject?.name ?? slug}`}
          />
        </div>
      </TrackSection>
    </TrackFrame>
  );
}
