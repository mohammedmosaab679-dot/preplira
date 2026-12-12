import { useMemo } from "react";
import { estimateSat, MIN_ESTIMATE_QUESTIONS, type ScoredQuestion } from "@/lib/sat-estimate";
import type { StudyAttempt } from "@/lib/study-history";

export function SatScoreEstimate({
  history,
  liveAnswers,
}: {
  history: StudyAttempt[];
  liveAnswers?: readonly ScoredQuestion[];
}) {
  const estimate = useMemo(() => estimateSat(history, liveAnswers), [history, liveAnswers]);
  return (
    <section className="lab-card my-5 p-5" aria-label="SAT score estimate">
      <h2 className="font-display text-xl font-semibold">SAT score estimate</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {(["rw", "math"] as const).map((section) => {
          const { score, low, high, questions, topics, tests } = estimate[section];
          return (
            <div key={section} className="rounded-xl border border-line p-3">
              <h3 className="text-sm font-semibold">
                {section === "rw" ? "Reading & Writing" : "Math"}
              </h3>
              <p className="mt-1 text-lg font-semibold text-moss">
                {score === null ? "More practice needed" : `${score} / 800`}
              </p>
              {score !== null && (
                <p className="text-xs font-semibold">
                  Likely {low}–{high}
                </p>
              )}
              <p className="mt-1 text-xs text-muted-foreground">
                {tests
                  ? `${tests} timed ${tests === 1 ? "section" : "sections"} · ${questions} drill questions`
                  : score === null
                    ? `${questions} of ${MIN_ESTIMATE_QUESTIONS} distinct drill questions or one timed section`
                    : `Provisional · ${questions} questions across ${topics} ${topics === 1 ? "topic" : "topics"}`}
              </p>
            </div>
          );
        })}
        {estimate.total !== null && (
          <div className="rounded-xl border border-line p-3">
            <h3 className="text-sm font-semibold">Estimated total</h3>
            <p className="mt-1 text-lg font-semibold text-moss">{estimate.total} / 1600</p>
            <p className="text-xs font-semibold">
              Likely {Math.max(400, estimate.total - estimate.totalMargin)}–
              {Math.min(1600, estimate.total + estimate.totalMargin)}
            </p>
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Preplira estimates readiness from your accuracy and question difficulty. A section needs at
        least {MIN_ESTIMATE_QUESTIONS} different questions, or one timed section, before it shows a
        score. Consistent success on harder questions provides stronger evidence, and completed
        timed tests carry the most weight. The range is wide after a few questions and narrows as
        you practise and finish timed sections; it has not yet been checked against official scores.
        It is a practice estimate, not an official score, and it moves as you answer more, so read
        it as a trend.
      </p>
    </section>
  );
}
