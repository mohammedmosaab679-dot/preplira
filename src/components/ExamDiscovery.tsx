import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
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

const SUBJECTS: [ExamMode, string, string][] = [
  ["full", "Full SAT", "98 questions · 2 h 14 min"],
  ["rw", "Reading & Writing", "54 questions · 64 min"],
  ["math", "Math", "44 questions · 70 min"],
];

/**
 * The Exam Center's main action: one button that opens a free test made of questions the student
 * has not seen (at most three repeats per subject), so nobody has to choose from a list.
 */
export function QuickStartExam({
  userId,
  onStart,
}: {
  userId?: string | undefined;
  onStart: (exam: ExamState) => void;
}) {
  const history = useStudyHistory();
  const [mode, setMode] = useState<ExamMode>("full");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const search = useRef<AbortController | undefined>(undefined);
  useEffect(() => () => search.current?.abort(), []);

  async function start() {
    search.current?.abort();
    const request = new AbortController();
    search.current = request;
    setBusy(true);
    setStatus("");
    try {
      const seen = collectSeenQuestions(history, userId);
      const match: FreshMatch | undefined = await findFreshMatch(mode, seen, request.signal);
      if (request.signal.aborted) return;
      if (!match) {
        setStatus(
          "You've already seen most of our tests in this subject. Pick a specific test under More options.",
        );
        return;
      }
      const exam = openFreshMatch(match);
      if (Math.max(...Object.values(countSeenQuestions(exam, seen))) > MAX_FRESH_REPEATS) {
        setStatus("Your practice history just changed. Press start again.");
        return;
      }
      onStart(exam);
    } catch {
      if (!request.signal.aborted) setStatus("Something went wrong finding a test. Try again.");
    } finally {
      if (!request.signal.aborted) setBusy(false);
    }
  }

  return (
    <section className="lab-card mb-6 p-6 md:p-8" aria-labelledby="quick-start-title">
      <h2 id="quick-start-title" className="font-display text-3xl">
        Take a practice test
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Free and timed like the real SAT. We pick a test with questions you haven't seen yet, and
        your answers save as you go.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Subject">
        {SUBJECTS.map(([value, title, detail]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={mode === value}
            onClick={() => {
              search.current?.abort();
              setBusy(false);
              setStatus("");
              setMode(value);
            }}
            className={`rounded-2xl border p-4 text-left transition-all ${mode === value ? "border-tomato bg-tomato/5" : "border-line hover:border-ink"}`}
          >
            <strong className="block text-sm">{title}</strong>
            <span className="mt-1 block text-xs text-muted-foreground">{detail}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="lab-button mt-6 bg-tomato disabled:opacity-40"
        disabled={busy}
        onClick={() => void start()}
      >
        {busy ? "Finding your test…" : "Start a practice test"}
        {!busy && <ArrowRight size={15} />}
      </button>
      {status && (
        <p role="status" className="mt-3 text-sm">
          {status}
        </p>
      )}
    </section>
  );
}

/** The same free test for everyone this week, for comparing with friends or a class. */
export function WeeklyBenchmark({
  requestedWeek,
  onStart,
}: {
  requestedWeek?: string | undefined;
  onStart: (exam: ExamState) => void;
}) {
  const history = useStudyHistory();
  const [benchmarkStatus, setBenchmarkStatus] = useState("");
  const week = weeklyBenchmark(requestedWeek);
  const [latest, previous] = benchmarkResults(history);
  return (
    <section id="weekly-benchmark" className="lab-card scroll-mt-28 p-5">
      <h2 className="font-display text-2xl">Weekly benchmark</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Week of {week.week}. Everyone takes the same free full-length test this week, so you can
        compare with friends or your class. A new one opens every Monday.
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
  );
}
