import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import { ACT_ALL_QUESTIONS, ACT_QUESTIONS } from "@/lib/act-content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/act/practice")({
  head: () => ({
    meta: pageMeta(
      "ACT Practice Questions with Explanations | Preplira",
      "Mixed ACT practice across English, Math, Reading and Science, with an explanation for every answer.",
    ),
  }),
  component: ActPractice,
});

const SETS = [
  { id: "mixed", label: "Mixed", questions: ACT_ALL_QUESTIONS },
  { id: "english", label: "English", questions: ACT_QUESTIONS.english },
  { id: "math", label: "Math", questions: ACT_QUESTIONS.math },
  { id: "reading", label: "Reading", questions: ACT_QUESTIONS.reading },
  { id: "science", label: "Science", questions: ACT_QUESTIONS.science },
] as const;

function ActPractice() {
  const [setId, setSetId] = useState<(typeof SETS)[number]["id"]>("mixed");
  const current = SETS.find((item) => item.id === setId) ?? SETS[0];
  return (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="ACT practice"
          title="Practice with an explanation every time."
          intro="Pick a section or mix all four. Each answer is checked right away, and every finished set is saved to Progress."
        />
        <div
          role="tablist"
          aria-label="Practice set"
          className="track-rise mb-6 inline-flex flex-wrap gap-1 rounded-full border border-line bg-card p-1 [animation-delay:160ms]"
        >
          {SETS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === setId}
              onClick={() => setSetId(item.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                item.id === setId ? "bg-tomato text-tomato-ink" : "hover:bg-accent"
              }`}
            >
              {item.label}
              <span className="ml-1.5 font-mono text-xs opacity-70">{item.questions.length}</span>
            </button>
          ))}
        </div>
        <div>
          <QuestionSet
            key={current.id}
            questions={current.questions}
            track="act"
            area={current.id === "mixed" ? "mixed" : current.id}
            areaLabel={current.id === "mixed" ? "ACT mixed practice" : `ACT ${current.label}`}
          />
        </div>
      </TrackSection>
    </TrackFrame>
  );
}
