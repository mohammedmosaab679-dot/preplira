import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExamWorkspace, type WorkspaceState } from "./ExamWorkspace";
import { englishQuestionOrder } from "@/lib/exam-bank";
import type { Question } from "@/lib/question-bank";
import { PauseButton, PausedNotice } from "@/components/PracticePause";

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
  module?: string;
  onExit?: () => void;
  /** Practice only: lets the student stop the clock. */
  allowPause?: boolean;
};

export function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function QuizRunner(props: Props) {
  return props.feedback === "none" ? <ExamQuiz {...props} /> : <LearningQuiz {...props} />;
}

function ExamQuiz({ questions, onFinish, timeLimit, title, module, onExit, allowPause }: Props) {
  // Keep original indices for grading, even when the display groups skills.
  const [exam, setExam] = useState<WorkspaceState>(() => {
    const ordered = questions
      .map((q, index) => ({
        id: String(index),
        section: "rw" as const,
        skill: q.skill,
        passage: q.passage,
        prompt: q.question,
        choices: q.options.map((option) => option.text),
        difficulty: "standard" as const,
        input: "choice" as const,
      }))
      .sort((a, b) => englishQuestionOrder(a) - englishQuestionOrder(b));
    return {
      stage: 0,
      modules: { 0: ordered },
      answers: {},
      flags: [],
      excluded: {},
      notes: {},
      highlights: {},
      startedAt: new Date().toISOString(),
    };
  });
  const [index, setIndex] = useState(0);
  const [remaining, setRemaining] = useState(timeLimit ?? null);
  const [paused, setPaused] = useState(false);
  const pausedAt = useRef(0);
  const finished = useRef(false);
  const deadline = useRef(timeLimit === undefined ? null : Date.now() + timeLimit * 1000);
  const entered = useRef(Date.now());
  const times = useRef(questions.map(() => 0));
  const question = exam.modules[0]?.[index];
  const active = useRef({ exam, question, onFinish });
  active.current = { exam, question, onFinish };

  function recordTime() {
    const now = Math.min(Date.now(), deadline.current ?? Infinity);
    const q = active.current.question;
    if (q) {
      const original = Number(q.id);
      times.current[original] = (times.current[original] ?? 0) + Math.max(0, now - entered.current);
    }
    entered.current = now;
  }

  function finish() {
    if (finished.current) return;
    finished.current = true;
    recordTime();
    const answers = questions.map((_, i) => {
      const answer = active.current.exam.answers[i];
      return answer === undefined ? null : Number(answer);
    });
    const seconds = times.current.map((ms) => Math.floor(ms / 1000));
    active.current.onFinish({
      answers,
      seconds,
      correct: questions.filter((q, i) => q.answer === answers[i]).length,
      totalSeconds: Math.floor(times.current.reduce((total, ms) => total + ms, 0) / 1000),
    });
  }

  useEffect(() => {
    if (deadline.current === null || paused) return;
    const timer = setInterval(() => {
      const end = deadline.current ?? Infinity;
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) finish();
    }, 250);
    return () => clearInterval(timer);
    // The finish handler uses the latest answers through the active ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  function pause() {
    recordTime();
    pausedAt.current = Date.now();
    setPaused(true);
  }

  function resume() {
    if (deadline.current !== null) deadline.current += Date.now() - pausedAt.current;
    entered.current = Date.now();
    setPaused(false);
  }

  if (!question || typeof document === "undefined") return null;
  // The animated page shell would otherwise constrain the fixed workspace to its own bounds.
  return createPortal(
    <>
      <ExamWorkspace
        {...(allowPause ? { onPause: pause, paused } : {})}
        exam={exam}
        index={index}
        remaining={remaining}
        session={{
          name: title ?? "Reading & Writing",
          module: module ?? "",
          single: module === undefined,
        }}
        onChange={setExam}
        onNavigate={(next) => {
          if (next !== index) recordTime();
          setIndex(next);
        }}
        onSubmit={finish}
        onExit={() => (onExit ? onExit() : window.history.back())}
      />
      {paused && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-paper">
          <PausedNotice onResume={resume} />
        </div>
      )}
    </>,
    document.body,
  );
}

function LearningQuiz({ questions, onFinish, timeLimit, title, allowPause }: Props) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [seconds, setSeconds] = useState<number[]>(() => questions.map(() => 0));
  const [revealed, setRevealed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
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
    if (paused) return;
    const t = setInterval(() => {
      if (finished.current) return;
      setElapsed((e) => e + 1);
      setSeconds((s) => s.map((v, k) => (k === i ? v + 1 : v)));
    }, 1000);
    return () => clearInterval(t);
  }, [i, paused]);

  useEffect(() => {
    if (timeLimit && elapsed >= timeLimit) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed, timeLimit]);

  function choose(k: number) {
    if (picked !== null) return;
    setAnswers((a) => a.map((v, idx) => (idx === i ? k : v)));
    setRevealed(true);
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
          {allowPause && !paused && <PauseButton onClick={() => setPaused(true)} />}
          <span className={seconds[i]! > target ? "text-tomato" : ""}>
            this q {fmt(seconds[i]!)}
          </span>
          <span
            className={`rounded-full px-3 py-1 ${lowTime ? "bg-tomato text-paper" : "bg-ink text-paper"}`}
          >
            {remaining !== null ? `${fmt(remaining)} left` : fmt(elapsed)}
          </span>
        </span>
      </div>

      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-ink/10">
        <div
          className="h-full bg-moss transition-all"
          style={{ width: `${((i + 1) / questions.length) * 100}%` }}
        />
      </div>

      {paused && <PausedNotice onResume={() => setPaused(false)} />}
      <div hidden={paused}>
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
              <button
                key={k}
                onClick={() => choose(k)}
                aria-pressed={isPick}
                disabled={picked !== null}
                className={`rounded-xl border-2 p-4 text-left transition-all ${cls}`}
              >
                <span className="mr-2 font-mono text-xs font-bold">
                  {String.fromCharCode(65 + k)}
                </span>
                {o.text}
                {revealed && (
                  <span className="mt-2 block text-sm leading-6 text-muted-foreground">
                    {o.why}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex justify-between gap-3">
          <span />
          <button
            onClick={() => go(i + 1)}
            disabled={picked === null}
            className="rounded-full bg-ink px-6 py-2 font-semibold text-paper disabled:opacity-30"
          >
            {i + 1 >= questions.length ? "Finish" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
