import { useEffect, useRef, useState } from "react";
import type { Question } from "@/lib/question-bank";

export type QuizResult = {
  answers: (number | null)[];
  seconds: number[];
  correct: number;
  totalSeconds: number;
};

type Props = {
  questions: Question[];
  onFinish: (r: QuizResult) => void;
  /** instant = reveal after each pick; none = exam mode */
  feedback?: "instant" | "none";
  timeLimit?: number | undefined;
  title?: string;
};

export function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function QuizRunner({ questions, onFinish, feedback = "instant", timeLimit, title }: Props) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [seconds, setSeconds] = useState<number[]>(() => questions.map(() => 0));
  const [revealed, setRevealed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const finished = useRef(false);
  const state = useRef({ answers, seconds });
  state.current = { answers, seconds };

  const q = questions[i]!;
  const picked = answers[i] ?? null;

  function finish(a = state.current.answers, s = state.current.seconds) {
    if (finished.current) return;
    finished.current = true;
    const correct = a.reduce<number>((n, x, k) => n + (x === questions[k]!.answer ? 1 : 0), 0);
    onFinish({ answers: a, seconds: s, correct, totalSeconds: s.reduce((x, y) => x + y, 0) });
  }

  useEffect(() => {
    const t = setInterval(() => {
      if (finished.current) return;
      setElapsed((e) => e + 1);
      setSeconds((s) => s.map((v, k) => (k === i ? v + 1 : v)));
    }, 1000);
    return () => clearInterval(t);
  }, [i]);

  useEffect(() => {
    if (timeLimit && elapsed >= timeLimit) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed, timeLimit]);

  function choose(k: number) {
    if (feedback === "instant" && picked !== null) return;
    setAnswers((a) => a.map((v, idx) => (idx === i ? k : v)));
    if (feedback === "instant") setRevealed(true);
  }

  function go(to: number) {
    if (to >= questions.length) return finish();
    setI(to);
    setRevealed(false);
  }

  const remaining = timeLimit ? Math.max(0, timeLimit - elapsed) : null;
  const target = timeLimit ? timeLimit / questions.length : 71;
  const lowTime = remaining !== null && remaining < 60;

  return (
    <div className="animate-rise rounded-[min(4vw,24px)] bg-card p-6 outline-1 -outline-offset-1 outline-ink/10 md:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
        <span>
          {title ? `${title} · ` : ""}Q{i + 1} / {questions.length} · {q.skill}
        </span>
        <span className="flex items-center gap-3">
          <span className={seconds[i]! > target ? "text-tomato" : ""}>this q {fmt(seconds[i]!)}</span>
          <span className={`rounded-full px-3 py-1 ${lowTime ? "bg-tomato text-paper" : "bg-ink text-paper"}`}>
            {remaining !== null ? `${fmt(remaining)} left` : fmt(elapsed)}
          </span>
        </span>
      </div>

      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-ink/10">
        <div className="h-full bg-moss transition-all" style={{ width: `${((i + 1) / questions.length) * 100}%` }} />
      </div>

      <p className="mb-4 rounded-xl bg-paper p-4 text-pretty leading-relaxed">{q.passage}</p>
      <p className="mb-4 font-semibold text-pretty">{q.question}</p>

      <div className="grid gap-2">
        {q.options.map((o, k) => {
          const isPick = picked === k;
          const isRight = k === q.answer;
          let cls = "border-line hover:border-ink";
          if (revealed && isRight) cls = "border-moss bg-moss/10";
          else if (revealed && isPick) cls = "border-tomato bg-tomato/10";
          else if (isPick) cls = "border-ink bg-butter/20";
          return (
            <button key={k} onClick={() => choose(k)} aria-pressed={isPick} disabled={feedback === "instant" && picked !== null} className={`rounded-xl border-2 p-4 text-left transition-all ${cls}`}>
              <span className="mr-2 font-mono text-xs font-bold">{String.fromCharCode(65 + k)}</span>
              {o.text}
              {revealed && <span className="mt-2 block text-sm leading-6 text-muted-foreground">{o.why}</span>}
            </button>
          );
        })}
      </div>

      {feedback === "none" && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {questions.map((_, k) => (
            <button
              key={k}
              onClick={() => go(k)}
              aria-label={`Go to question ${k + 1}`}
              className={`size-8 rounded-md font-mono text-xs ${k === i ? "bg-ink text-paper" : answers[k] !== null ? "bg-moss/20" : "bg-ink/5"}`}
            >
              {k + 1}
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 flex justify-between gap-3">
        {feedback === "none" ? (
          <button onClick={() => go(i - 1)} disabled={i === 0} className="rounded-full border-2 border-ink px-5 py-2 font-semibold disabled:opacity-30">
            ← Back
          </button>
        ) : (
          <span />
        )}
        <button
          onClick={() => go(i + 1)}
          disabled={feedback === "instant" && picked === null}
          className="rounded-full bg-ink px-6 py-2 font-semibold text-paper disabled:opacity-30"
        >
          {i + 1 >= questions.length ? "Finish" : "Next →"}
        </button>
      </div>
    </div>
  );
}
