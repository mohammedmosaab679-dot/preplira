import { scrollMotion } from "@/lib/site-settings";
import { ExamFigureView } from "./ExamFigureView";
import { Fragment, useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calculator, Check, Clock3, RotateCcw } from "lucide-react";
import { isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import { ConfidenceCheck } from "./ConfidenceCheck";
import { CONFIDENCE, uncertainAnswer } from "@/lib/confidence";
import { examTime } from "./ExamWorkspace";
import { CalculatorDock } from "./CalculatorDock";
import { GeometryDiagram } from "./GeometryDiagram";
import { formatMathNotation } from "./MathNotation";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
import { answerIsValid, type DrillAnswer } from "@/lib/training";
import { PauseButton } from "@/components/PracticePause";

function BankPassage({
  passage,
  underlinedText,
  underlinedParts = underlinedText ? [underlinedText] : [],
}: Pick<ExamQuestion, "passage" | "underlinedText" | "underlinedParts">) {
  let offset = 0;
  const parts = underlinedParts.flatMap((part) => {
    const start = passage.indexOf(part, offset);
    if (start < 0 || !part) return [];
    const before = passage.slice(offset, start);
    offset = start + part.length;
    return (
      <Fragment key={start}>
        {before}
        <u className="decoration-2 underline-offset-4">{part}</u>
      </Fragment>
    );
  });
  return (
    <>
      {parts}
      {passage.slice(offset)}
    </>
  );
}

export function QuestionAttempt({
  question: q,
  value,
  onAnswer,
  revealed = false,
  calculatorKey,
}: {
  question: ExamQuestion;
  value: string;
  onAnswer: (value: string) => void;
  revealed?: boolean;
  calculatorKey?: string;
}) {
  const [calculator, setCalculator] = useState(true);
  const [elimination, setElimination] = useState(false);
  const [crossed, setCrossed] = useState<Record<string, number[]>>({});
  const eliminated = crossed[q.id] ?? [];
  const dockId = useId();
  useEffect(() => {
    if (typeof window.matchMedia === "function" && !window.matchMedia("(min-width: 901px)").matches)
      setCalculator(false);
  }, []);
  return (
    <div
      className={
        q.section === "math" && calculator ? "lab-math-workspace is-docked" : "lab-math-workspace"
      }
    >
      <div className="min-w-0">
        {q.section === "math" && (
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              className="lab-calculator-toggle"
              aria-expanded={calculator}
              aria-controls={dockId}
              onClick={() => setCalculator((value) => !value)}
            >
              <Calculator size={15} />
              {calculator ? "Hide Desmos" : "Show Desmos"}
            </button>
          </div>
        )}
        <div className={`lab-question-layout ${q.section === "rw" ? "has-passage" : ""}`}>
          {q.passage && (
            <div className="lab-reading-panel">
              <span className="lab-eyebrow text-muted-foreground">Read the text</span>
              {q.source && <p className="mt-2 text-sm text-muted-foreground">{q.source}</p>}
              <p className="mt-5 whitespace-pre-wrap font-serif text-lg leading-9">
                <BankPassage {...q} />
              </p>
            </div>
          )}
          <div className="lab-answer-panel">
            {q.artwork ? (
              <img className="max-w-full rounded-md bg-white" src={q.artwork} alt={q.prompt} />
            ) : (
              <h3 className="text-base font-semibold leading-8">
                {q.section === "math" ? formatMathNotation(q.prompt) : q.prompt}
              </h3>
            )}
            <GeometryDiagram question={q} />
            {q.input === "number" ? (
              <label className="mt-6 block text-xs font-semibold">
                Your response
                <input
                  aria-label="Your numeric answer"
                  value={value}
                  onChange={(event) => onAnswer(event.target.value.slice(0, 28))}
                  inputMode="decimal"
                  disabled={revealed}
                  autoComplete="off"
                  placeholder="Number or fraction"
                  className="lab-input mt-2 font-mono text-xl"
                />
                <span className="mt-2 block text-xs font-normal text-muted-foreground">
                  Decimals and fractions such as 3/2 are accepted.
                </span>
              </label>
            ) : (
              <>
                {!revealed && (
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      className="text-xs font-semibold text-muted-foreground underline underline-offset-4"
                      aria-expanded={elimination}
                      onClick={() => setElimination((v) => !v)}
                    >
                      Eliminate choices
                    </button>
                    {elimination && (
                      <div className="flex items-center gap-2" aria-label="Elimination tools">
                        {q.choices.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            aria-label={`${eliminated.includes(i) ? "Restore" : "Cross out"} choice ${String.fromCharCode(65 + i)}`}
                            aria-pressed={eliminated.includes(i)}
                            className={`grid size-8 place-items-center rounded-full border text-xs ${eliminated.includes(i) ? "border-tomato bg-tomato/10 line-through" : "border-line"}`}
                            onClick={() => {
                              setCrossed((old) => ({
                                ...old,
                                [q.id]: eliminated.includes(i)
                                  ? eliminated.filter((n) => n !== i)
                                  : [...eliminated, i],
                              }));
                              if (value === String(i)) onAnswer("");
                            }}
                          >
                            {String.fromCharCode(65 + i)}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <div className="mt-4 grid gap-3" role="group" aria-label="Answer choices">
                  {q.choices.map((choice, i) => (
                    <button
                      key={i}
                      aria-pressed={value === String(i)}
                      disabled={revealed || eliminated.includes(i)}
                      onClick={() => onAnswer(String(i))}
                      className={`flex items-start gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm leading-7 transition-colors ${revealed && String(i) === q.answer ? "border-moss bg-moss/10" : revealed && value === String(i) ? "border-tomato bg-tomato/10" : value === String(i) ? "border-ink bg-butter/20" : "border-line hover:border-ink"}`}
                    >
                      <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full border border-current font-mono text-xs">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span
                        className={
                          !revealed && eliminated.includes(i)
                            ? "min-w-0 flex-1 line-through opacity-40"
                            : "min-w-0 flex-1"
                        }
                      >
                        {q.choiceFigures?.[i] && <ExamFigureView figure={q.choiceFigures[i]!} />}
                        {q.section === "math" ? formatMathNotation(choice) : choice}
                      </span>
                      {revealed && String(i) === q.answer && (
                        <Check size={17} className="ml-auto mt-1 shrink-0 text-moss" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
            {revealed && (
              <div
                role="status"
                className={`mt-5 rounded-xl p-5 ${isCorrect(q, value) ? "bg-moss/10" : "bg-butter/25"}`}
              >
                <strong className="text-sm">
                  {isCorrect(q, value)
                    ? "You found it."
                    : "Take this method into the next question."}
                </strong>
                <p className="mt-2 text-sm leading-7">
                  {q.section === "math" ? formatMathNotation(q.explanation) : q.explanation}
                </p>
                {q.input === "number" && (
                  <p className="mt-2 font-mono text-sm">Answer: {q.answer}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {q.section === "math" && (
        <CalculatorDock
          id={dockId}
          open={calculator}
          onClose={() => setCalculator(false)}
          storageKey={calculatorKey ?? `sel:question-desmos:${q.id}`}
        />
      )}
    </div>
  );
}

export function DrillPlayer({
  questions,
  title,
  timed = false,
  onFinish,
  onExit,
}: {
  questions: ExamQuestion[];
  title: string;
  timed?: boolean;
  onFinish: (answers: DrillAnswer[]) => void;
  onExit: () => void;
}) {
  const [index, setIndex] = useState(0),
    [answers, setAnswers] = useState<DrillAnswer[]>(
      questions.map(() => ({ value: "", seconds: 0 })),
    ),
    [revealed, setRevealed] = useState(false),
    [remaining, setRemaining] = useState(questions.length * 75),
    [confirm, setConfirm] = useState(false),
    [elapsed, setElapsed] = useState(0),
    [paused, setPaused] = useState(false);
  const finished = useRef(false),
    enteredAt = useRef(Date.now()),
    startedAt = useRef(Date.now()),
    pausedAt = useRef(0),
    pausedMs = useRef(0);
  const answersRef = useRef(answers),
    indexRef = useRef(index),
    finishRef = useRef(onFinish);
  answersRef.current = answers;
  indexRef.current = index;
  finishRef.current = onFinish;
  const q = questions[index]!,
    current = answers[index]!;
  const commitTime = useCallback(() => {
    // While paused, the time was already counted when the clock stopped.
    if (pausedAt.current) return answersRef.current;
    const next = answersRef.current.map((a, i) =>
      i === indexRef.current
        ? {
            ...a,
            seconds: a.seconds + Math.max(0, Math.round((Date.now() - enteredAt.current) / 1000)),
          }
        : a,
    );
    enteredAt.current = Date.now();
    answersRef.current = next;
    setAnswers(next);
    return next;
  }, []);
  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    finishRef.current(commitTime());
  }, [commitTime]);
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      const spent = Math.floor((Date.now() - startedAt.current - pausedMs.current) / 1000);
      setElapsed(spent);
      setRemaining(Math.max(0, questions.length * 75 - spent));
      if (timed && spent >= questions.length * 75) finish();
    }, 250);
    return () => clearInterval(interval);
  }, [timed, questions.length, finish, paused]);
  const pause = () => {
    commitTime();
    pausedAt.current = Date.now();
    setPaused(true);
  };
  const resume = () => {
    pausedMs.current += Date.now() - pausedAt.current;
    enteredAt.current = Date.now();
    pausedAt.current = 0;
    setPaused(false);
  };
  const edit = (change: Partial<DrillAnswer>) =>
    setAnswers((old) => old.map((a, i) => (i === index ? { ...a, ...change } : a)));
  const go = (next: number) => {
    commitTime();
    setIndex(next);
    setRevealed(false);
    window.scrollTo({ top: 0, behavior: scrollMotion() });
  };
  const last = index === questions.length - 1;
  return (
    <section className="lab-card overflow-hidden" aria-label="Active practice session">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-ink px-6 py-5 text-paper">
        <div>
          <span className="lab-eyebrow text-butter">
            {timed ? "Timed practice" : "Learn as you go"}
          </span>
          <h2 className="mt-1 text-sm font-semibold">{title}</h2>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs">
            {index + 1} / {questions.length}
          </span>
          <span className="flex items-center gap-2 rounded-full bg-paper/10 px-3 py-2 font-mono text-xs">
            <Clock3 size={13} />
            {examTime(timed ? remaining : elapsed)}
            {timed ? " left" : ""}
          </span>
          <PauseButton paused={paused} onToggle={paused ? resume : pause} />
          <button onClick={onExit} className="text-xs text-paper/70 underline">
            Leave drill
          </button>
        </div>
      </div>
      <div className="h-1 bg-ink/5">
        <div
          className="h-full bg-tomato transition-all"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>
      <div className="px-5 py-6 md:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-lilac/15 px-3 py-1.5 text-xs font-semibold">
            {q.skill}
          </span>
        </div>
        <QuestionAttempt
          question={q}
          value={current.value}
          revealed={revealed}
          calculatorKey={`sel:drill-desmos:${startedAt.current}`}
          onAnswer={(value) => edit({ value })}
        />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <ConfidenceCheck
            value={current.confidence}
            onSelect={(confidence) => edit({ confidence })}
            disabled={revealed}
          />
          <div className="flex gap-3">
            {timed && (
              <button
                className="lab-button-secondary"
                disabled={index === 0}
                onClick={() => go(index - 1)}
              >
                <ArrowLeft size={14} />
                Back
              </button>
            )}
            {!timed && !revealed ? (
              <button
                disabled={!answerIsValid(q, current.value)}
                onClick={() => setRevealed(true)}
                className="lab-button disabled:opacity-40"
              >
                Check answer
                <Check size={15} />
              </button>
            ) : (
              <button
                className="lab-button"
                onClick={() => (last ? (timed ? setConfirm(true) : finish()) : go(index + 1))}
              >
                {last ? "Finish session" : "Next question"}
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
        {timed && (
          <div className="mt-6 flex flex-wrap gap-2">
            {questions.map((item, i) => (
              <button
                key={item.id}
                aria-label={`Go to question ${i + 1}`}
                aria-current={i === index ? "step" : undefined}
                onClick={() => go(i)}
                className={`grid size-9 place-items-center rounded-lg border text-xs ${i === index ? "border-tomato bg-tomato/10" : answers[i]?.value ? "border-moss bg-moss/10" : "border-line"}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent className="bg-paper">
          <DialogTitle>Finish this practice session?</DialogTitle>
          <DialogDescription>
            {answers.filter((a) => !a.value.trim()).length} unanswered. You can review your
            reasoning after submission.
          </DialogDescription>
          <button className="lab-button" onClick={finish}>
            Finish and see my report
            <ArrowRight size={14} />
          </button>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export function DrillReport({
  questions,
  answers,
  title,
  onRetry,
}: {
  questions: ExamQuestion[];
  answers: DrillAnswer[];
  title: string;
  onRetry?: () => void;
}) {
  const correct = questions.filter((q, i) => isCorrect(q, answers[i]?.value)).length,
    guesses = answers.filter((a) => a.value.trim() && uncertainAnswer(a.confidence)).length,
    seconds = answers.reduce((n, a) => n + a.seconds, 0);
  return (
    <div className="space-y-5">
      <div className="grid gap-6 overflow-hidden rounded-2xl bg-moss p-7 text-paper sm:grid-cols-[1fr_auto]">
        <div>
          <span className="lab-eyebrow text-paper/65">{title} · Session complete</span>
          <h2 className="mt-3 font-display text-4xl">You did the work.</h2>
          <p className="mt-3 text-sm text-paper/75">
            {guesses
              ? `${guesses} uncertain answer${guesses === 1 ? "" : "s"} join revision, even if correct.`
              : "Missed questions are ready in your revision queue."}
          </p>
        </div>
        <div className="flex items-end gap-7">
          <div>
            <strong className="font-display text-5xl">
              {correct}
              <span className="text-2xl text-paper/50">/{questions.length}</span>
            </strong>
            <span className="mt-2 block text-xs text-paper/70">Practice accuracy</span>
          </div>
          <div>
            <strong className="font-mono text-xl">{examTime(seconds)}</strong>
            <span className="mt-2 block text-xs text-paper/70">Time spent</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/revision" className="lab-button">
          Review what matters
          <ArrowRight size={14} />
        </Link>
        <Link to="/dashboard" className="lab-button-secondary">
          See my progress
        </Link>
        {onRetry && (
          <button className="lab-button-secondary" onClick={onRetry}>
            <RotateCcw size={14} />
            Build another set
          </button>
        )}
      </div>
      <section className="lab-card p-6">
        <h3 className="font-display text-2xl">Your reasoning, question by question.</h3>
        <div className="mt-5 space-y-3">
          {questions.map((q, i) => (
            <details key={q.id} className="rounded-xl border border-line p-4">
              <summary className="flex cursor-pointer flex-wrap items-center gap-3 text-sm font-semibold">
                <span className={isCorrect(q, answers[i]?.value) ? "text-moss" : "text-tomato"}>
                  {isCorrect(q, answers[i]?.value) ? "✓" : "↺"}
                </span>
                Question {i + 1} · {q.skill}
                <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                  {examTime(answers[i]?.seconds ?? 0)}
                  {answers[i]?.confidence && answers[i]?.value.trim()
                    ? " · " + CONFIDENCE[answers[i]!.confidence!]
                    : ""}
                </span>
              </summary>
              <div className="mt-5">
                <QuestionAttempt
                  question={q}
                  value={answers[i]?.value ?? ""}
                  onAnswer={() => {}}
                  revealed
                />
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
