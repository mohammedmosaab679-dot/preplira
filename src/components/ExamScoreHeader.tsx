import { Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { useStudyHistory } from "@/hooks/use-study-history";
import { estimateSat, MIN_ESTIMATE_QUESTIONS } from "@/lib/sat-estimate";

const place = (n: number) => `${((n - 200) / 600) * 100}%`;

/** Score estimate at the top of the Exam Center: total on the left, each section on a 200–800 bar. */
export function ExamScoreHeader() {
  const history = useStudyHistory();
  const estimate = useMemo(() => estimateSat(history), [history]);
  const { rw, math, total, totalMargin } = estimate;
  const tests = rw.tests + math.tests;
  if (total === null)
    return (
      <section className="exam-score-empty" aria-label="Estimated score">
        <p>
          <strong>Your score estimate shows here</strong> after one timed section, or{" "}
          {MIN_ESTIMATE_QUESTIONS} practice questions in each subject.
        </p>
        <Link to="/practice" className="exam-score-empty-link">
          Start practising →
        </Link>
      </section>
    );
  return (
    <section className="exam-score-card" aria-label="Estimated score">
      <div className="exam-score-total">
        <p className="exam-score-kicker">Your score estimate</p>
        <p className="exam-score-number">
          {total === null
            ? "—"
            : `${Math.max(400, total - totalMargin)}–${Math.min(1600, total + totalMargin)}`}
        </p>
      </div>
      <div className="exam-score-bars">
        {(
          [
            ["Reading & Writing", rw],
            ["Math", math],
          ] as const
        ).map(([name, s]) => (
          <div key={name}>
            <p className="exam-score-bar-label">
              <span>{name}</span>
              <strong>{s.score === null ? "Not yet" : `${s.low}–${s.high}`}</strong>
            </p>
            <div className="exam-score-bar" aria-hidden="true">
              {s.low !== null && s.high !== null && (
                <span
                  style={{ left: place(s.low), width: `calc(${place(s.high)} - ${place(s.low)})` }}
                />
              )}
            </div>
          </div>
        ))}
        <p className="exam-score-note">
          {total === null ? (
            <>
              Finish one timed section, or answer {MIN_ESTIMATE_QUESTIONS} practice questions in
              each subject.{" "}
              <Link to="/practice" className="underline">
                Start practising
              </Link>
            </>
          ) : (
            <>
              From your practice
              {tests ? ` and ${tests} timed ${tests === 1 ? "section" : "sections"}` : ""}. A
              practice estimate, not an official score.
            </>
          )}
        </p>
      </div>
    </section>
  );
}
