import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useStudyHistory } from "@/hooks/use-study-history";
import {
  collectSeenQuestions,
  countSeenQuestions,
  findFreshMatch,
  MAX_FRESH_REPEATS,
  openFreshMatch,
  type FreshMatch,
} from "@/lib/fresh-test";
import type { ExamMode, ExamState } from "@/lib/exam-engine";
import {
  benchmarkResults,
  currentBenchmarkWeek,
  startWeeklyBenchmark,
  weeklyBenchmark,
} from "@/lib/weekly-benchmark";

export function WeeklyBenchmarkLink() {
  return (
    <Link
      to="/mock-exam"
      search={{ benchmark: currentBenchmarkWeek() }}
      hash="weekly-benchmark"
      className="lab-button-secondary"
    >
      Weekly benchmark
    </Link>
  );
}

export function ExamDiscovery({
  userId,
  requestedWeek,
  onStart,
}: {
  userId?: string | undefined;
  requestedWeek?: string | undefined;
  onStart: (exam: ExamState) => void;
}) {
  const history = useStudyHistory();
  const [mode, setMode] = useState<ExamMode>("full");
  const [match, setMatch] = useState<FreshMatch>();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [benchmarkStatus, setBenchmarkStatus] = useState("");
  const search = useRef<AbortController | undefined>(undefined);
  const week = weeklyBenchmark(requestedWeek);
  const [latest, previous] = benchmarkResults(history);
  useEffect(() => () => search.current?.abort(), []);

  async function find() {
    search.current?.abort();
    const request = new AbortController();
    search.current = request;
    setBusy(true);
    setMatch(undefined);
    setStatus("");
    try {
      const found = await findFreshMatch(
        mode,
        collectSeenQuestions(history, userId),
        request.signal,
      );
      if (request.signal.aborted) return;
      setMatch(found);
      if (!found)
        setStatus(
          "No test fits the three-question limit for this subject in your available history.",
        );
    } catch {
      if (!request.signal.aborted) setStatus("Could not check your history. Try again.");
    } finally {
      if (!request.signal.aborted) setBusy(false);
    }
  }

  return (
    <div className="mb-6 grid gap-4 lg:grid-cols-2">
      <section className="lab-card p-5">
        <h2 className="font-display text-2xl">Fresh Test</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Find a free test with at most three exact repeats per subject across your saved practice
          history and questions viewed on this device.
        </p>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <label className="text-sm">
            Subject
            <select
              className="lab-input mt-1"
              value={mode}
              onChange={(event) => {
                search.current?.abort();
                setBusy(false);
                setMode(event.target.value as ExamMode);
                setMatch(undefined);
                setStatus("");
              }}
            >
              <option value="full">Full-length</option>
              <option value="rw">English</option>
              <option value="math">Math</option>
            </select>
          </label>
          <button type="button" className="lab-button" disabled={busy} onClick={() => void find()}>
            {busy ? "Checking your history…" : "Find a fresh test"}
          </button>
        </div>
        {status && (
          <p role="status" className="mt-3 text-sm">
            {status}
          </p>
        )}
        {match && (
          <div className="mt-3 rounded-xl border border-line p-3 text-sm">
            <p role="status">
              {match.collection === "fresh" ? "New Questions Exam" : "Practice Test"} {match.paper}{" "}
              ·{" "}
              {[
                ...(match.mode !== "math" ? [`English: ${match.repeats.rw} repeats`] : []),
                ...(match.mode !== "rw" ? [`Math: ${match.repeats.math} repeats`] : []),
              ].join(" · ")}
            </p>
            <button
              type="button"
              className="lab-button-secondary mt-3"
              onClick={() => {
                const exam = openFreshMatch(match);
                const repeats = countSeenQuestions(exam, collectSeenQuestions(history, userId));
                if (Math.max(repeats.rw, repeats.math) > MAX_FRESH_REPEATS) {
                  setMatch(undefined);
                  setStatus("Your practice history changed. Find a fresh test again.");
                  return;
                }
                onStart(exam);
              }}
            >
              Start fresh test
            </button>
          </div>
        )}
      </section>
      <section id="weekly-benchmark" className="lab-card scroll-mt-28 p-5">
        <h2 className="font-display text-2xl">Weekly benchmark</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Week of {week.week}. Take the same free full-length exam as other students. The number of
          advanced questions in each module stays consistent. A new form opens Monday in Cairo.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            className="lab-button"
            onClick={() => onStart(startWeeklyBenchmark(week.week))}
          >
            Start benchmark
          </button>
          <button
            type="button"
            className="lab-button-secondary"
            onClick={async () => {
              const url = new URL("/mock-exam", window.location.origin);
              url.searchParams.set("benchmark", week.week);
              url.hash = "weekly-benchmark";
              try {
                await navigator.clipboard.writeText(url.href);
                setBenchmarkStatus("Benchmark link copied.");
              } catch {
                setBenchmarkStatus(url.href);
              }
            }}
          >
            Copy class link
          </button>
        </div>
        {benchmarkStatus && (
          <p role="status" className="mt-3 break-all text-sm">
            {benchmarkStatus}
          </p>
        )}
        {latest && (
          <div className="mt-4 text-sm">
            <p>
              <strong>{latest.score} / 1600 estimated</strong> · {latest.week}
              {previous && ` · Previous week taken: ${previous.score}`}
            </p>
            {previous && (
              <ul className="mt-2 space-y-1 text-muted-foreground">
                {[...latest.skill]
                  .filter(([skill]) => previous.skill.has(skill))
                  .map(([skill, value]) => {
                    const old = previous.skill.get(skill)!;
                    return (
                      <li key={skill}>
                        {skill} · {old.correct}/{old.total} to {value.correct}/{value.total}
                      </li>
                    );
                  })}
              </ul>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
