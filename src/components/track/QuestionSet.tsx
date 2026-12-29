import { scrollMotion } from "@/lib/site-settings";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Clock, RotateCcw, X } from "lucide-react";
import {
  choiceLetters,
  parseMarkup,
  type TrackPassage,
  type TrackQuestion,
} from "@/lib/track-questions";
import { TrackAiExplain } from "./TrackAiExplain";
import { TrackFigureView } from "./TrackFigureView";
import { useAuth } from "@/hooks/use-auth";
import { saveAttempt, type ExamTrack } from "@/lib/track";
import { PauseButton } from "@/components/PracticePause";

type Table = NonNullable<TrackPassage["table"]>;

function DataTable({ table }: { table: Table }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[260px] border-collapse text-sm">
        {table.caption && (
          <caption className="mb-2 text-left text-xs font-semibold text-muted-foreground">
            {table.caption}
          </caption>
        )}
        <thead>
          <tr>
            {table.headers.map((header, i) => (
              <th
                key={i}
                className="border border-line bg-muted px-3 py-2 text-left text-xs font-semibold"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => (
                <td key={i} className="border border-line px-3 py-2 font-mono text-[13px]">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A passage, source or data set. Numbered underlines are highlighted for the current question. */
export function PassageView({
  passage,
  current,
}: {
  passage: TrackPassage;
  current?: number | undefined;
}) {
  const tables = passage.tables ?? (passage.table ? [passage.table] : []);
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
        {passage.title}
      </p>
      {passage.intro && (
        <p className="mt-3 text-sm italic leading-6 text-muted-foreground">{passage.intro}</p>
      )}
      {passage.paragraphs?.map((paragraph, i) => (
        <p
          key={i}
          className={`mt-3 ${passage.mono ? "overflow-x-auto rounded-lg bg-muted px-4 py-3 font-mono text-[13px] leading-6 whitespace-pre [font-variant-ligatures:none]" : "text-[15px] leading-7 whitespace-pre-line"}`}
        >
          {parseMarkup(paragraph).map((piece, j) =>
            piece.ref ? (
              <Fragment key={j}>
                <span className="track-underline" data-current={piece.ref === current}>
                  {piece.text}
                </span>
                <span className="track-underline-number">{piece.ref}</span>
              </Fragment>
            ) : (
              <Fragment key={j}>{piece.text}</Fragment>
            ),
          )}
        </p>
      ))}
      {passage.figure && <TrackFigureView figure={passage.figure} />}
      {tables.map((table, i) => (
        <DataTable key={i} table={table} />
      ))}
    </div>
  );
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function promptFor(question: TrackQuestion) {
  if (question.prompt) return question.prompt;
  if (question.ref) return `Choose the best option for underlined portion ${question.ref}.`;
  return "";
}

/**
 * A practice set. By default untimed sets explain each answer right away and timed sets hold the answers
 * until the end, like the real test, then show a full review.
 */
export function QuestionSet({
  questions,
  track,
  area,
  areaLabel,
  timeLimitSeconds,
  onFinish,
  onTimedActive,
  startLabel,
  practice = false,
  correction,
  onAnswered,
  onPicks,
  record = true,
}: {
  questions: TrackQuestion[];
  track: ExamTrack;
  area: string;
  areaLabel: string;
  timeLimitSeconds?: number | undefined;
  onFinish?: ((correct: number, total: number) => void) | undefined;
  onTimedActive?: (active: boolean) => void;
  startLabel?: string | undefined;
  /** Practice, not an exam: a timed set starts at once and can be paused. */
  practice?: boolean;
  /** Mark and explain each answer right away. Defaults to on without a timer, off with one. */
  correction?: boolean;
  /** Each marked answer: at once with correction on, otherwise when the set is submitted. */
  onAnswered?: ((questionId: string, right: boolean) => void) | undefined;
  /** Every choice made, once the set is submitted. */
  onPicks?: ((picks: Readonly<Record<string, number>>) => void) | undefined;
  /** Off for sets that should not count toward Progress, such as an AI drill. */
  record?: boolean;
}) {
  const { user } = useAuth();
  const userId = user?.id;
  const timed = Boolean(timeLimitSeconds);
  const instant = correction ?? !timed;
  const [order, setOrder] = useState(questions);
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [started, setStarted] = useState(!timed || practice);
  const [done, setDone] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timed || !started || done || !onTimedActive) return;
    onTimedActive(true);
    return () => onTimedActive(false);
  }, [timed, started, done, onTimedActive]);

  useEffect(() => {
    setOrder(questions);
    setIndex(0);
    setPicks({});
    setStarted(!timed || practice);
    setDone(false);
    setElapsed(0);
    setPaused(false);
  }, [questions, timed, practice]);

  useEffect(() => {
    if (!started || done || paused) return;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, done, paused]);

  const correct = useMemo(
    () => order.filter((question) => picks[question.id] === question.answer).length,
    [order, picks],
  );

  const scrollTop = () => {
    const box = topRef.current?.getBoundingClientRect();
    if (box && box.top < 80)
      topRef.current?.scrollIntoView?.({ block: "start", behavior: scrollMotion() });
  };

  const finish = () => {
    if (done) return;
    setDone(true);
    const score = order.filter((question) => picks[question.id] === question.answer).length;
    if (record) {
      const set = {
        id: crypto.randomUUID(),
        area,
        areaLabel,
        seconds: elapsed,
        at: new Date().toISOString(),
      };
      saveAttempt({ ...set, track, correct: score, total: order.length });
      void import("@/lib/exam-ai/record")
        .then(({ buildRecord, saveRecord }) => {
          const entry = buildRecord({ ...set, exam: track, questions: order, picks });
          return entry && saveRecord(entry, userId);
        })
        .catch(() => undefined);
    }
    onPicks?.(picks);
    onFinish?.(score, order.length);
    if (!instant)
      for (const question of order)
        if (picks[question.id] !== undefined)
          onAnswered?.(question.id, picks[question.id] === question.answer);
    scrollTop();
  };

  useEffect(() => {
    if (timed && started && !done && timeLimitSeconds && elapsed >= timeLimitSeconds) finish();
    // finish reads the latest state on each tick
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed]);

  /** Passage sets stay together, as on the real test; only stand-alone items are reshuffled. */
  const restart = () => {
    const groups: TrackQuestion[][] = [];
    for (const question of questions) {
      const last = groups[groups.length - 1];
      if (question.passage && last?.[0]?.passage?.id === question.passage.id) last.push(question);
      else groups.push([question]);
    }
    const singles = groups.filter((group) => !group[0]!.passage);
    for (let i = singles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [singles[i], singles[j]] = [singles[j]!, singles[i]!];
    }
    let next = 0;
    const reordered = groups.map((group) => (group[0]!.passage ? group : singles[next++]!));
    setOrder(reordered.flat());
    setIndex(0);
    setPicks({});
    setDone(false);
    setElapsed(0);
    setPaused(false);
    setStarted(true);
  };

  const go = (to: number) => {
    setIndex(to);
    scrollTop();
  };

  if (!questions.length) return null;

  if (!started)
    return (
      <div ref={topRef} className="track-card track-rise p-7 md:p-9">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-tomato">Timed set</p>
        <h2 className="mt-2 font-display text-3xl font-semibold">{areaLabel}</h2>
        <p className="mt-3 max-w-[56ch] text-sm leading-6 text-muted-foreground">
          {questions.length} questions · {formatTime(timeLimitSeconds ?? 0)}. Answers and
          explanations appear when you submit or when time runs out.
        </p>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-6 rounded-full bg-tomato px-6 py-3 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90"
        >
          {startLabel ?? "Start the timer"}
        </button>
      </div>
    );

  if (done) {
    const pct = Math.round((correct / order.length) * 100);
    return (
      <div ref={topRef} className="grid gap-5">
        <div className="track-card track-rise p-7 md:p-9">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-tomato">Set complete</p>
          <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2">
            <p className="font-display text-6xl font-semibold leading-none">
              {correct}
              <span className="text-2xl text-muted-foreground">/{order.length}</span>
            </p>
            <p className="pb-1 text-sm text-muted-foreground">
              {pct}% correct · {formatTime(elapsed)}
            </p>
          </div>
          <div className="track-progress-bar mt-5" aria-hidden="true">
            <span style={{ width: `${pct}%` }} />
          </div>
          {record && (
            <p className="mt-4 text-sm text-muted-foreground">Saved to Progress on this browser.</p>
          )}
          <button
            type="button"
            onClick={restart}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-tomato hover:text-tomato"
          >
            <RotateCcw size={15} aria-hidden="true" /> Try again
          </button>
          {record && correct < order.length && (
            <Link
              to={`/${track}/ai` as "/act/ai"}
              search={{ tool: "mistakes" }}
              className="ml-4 text-sm font-semibold text-tomato hover:underline"
            >
              Drill my mistakes with AI →
            </Link>
          )}
        </div>
        <ol className="grid gap-3">
          {order.map((question, i) => {
            const pick = picks[question.id];
            const right = pick === question.answer;
            const letters = choiceLetters(track, i);
            return (
              <li key={question.id} className="track-card p-5">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  {right ? (
                    <Check size={16} className="text-moss" aria-hidden="true" />
                  ) : (
                    <X size={16} className="text-track-wrong" aria-hidden="true" />
                  )}
                  Question {i + 1} · {question.skill} · {right ? "Correct" : "Incorrect"}
                </p>
                <p className="mt-2 text-sm leading-6 whitespace-pre-line">{promptFor(question)}</p>
                <p className="mt-2 text-sm">
                  Your answer:{" "}
                  <strong>
                    {pick === undefined ? "none" : `${letters[pick]}. ${question.choices[pick]}`}
                  </strong>
                  {!right && (
                    <>
                      {" "}
                      · Correct:{" "}
                      <strong>
                        {letters[question.answer]}. {question.choices[question.answer]}
                      </strong>
                    </>
                  )}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {question.explanation}
                </p>
                {!right && (
                  <TrackAiExplain track={track} area={area} question={question} picked={pick} />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  const question = order[index]!;
  const pick = picks[question.id];
  const answered = pick !== undefined;
  const reveal = answered && instant;
  const last = index === order.length - 1;
  const remaining = timeLimitSeconds ? Math.max(0, timeLimitSeconds - elapsed) : 0;
  const letters = choiceLetters(track, index);
  const answeredCount = order.filter((item) => picks[item.id] !== undefined).length;

  const questionPanel = (
    <div key={question.id} className="track-rise">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        Question {index + 1}
        {/* In a full EST test the topic name can give away a matching answer. */}
        {(track !== "est" || practice) && ` · ${question.skill}`}
      </p>
      {promptFor(question) && (
        <p className="mt-3 text-[17px] leading-8 font-medium whitespace-pre-line">
          {promptFor(question)}
        </p>
      )}
      <div className="mt-5 grid gap-2.5" role="radiogroup" aria-label="Answer choices">
        {question.choices.map((choice, i) => {
          const state = reveal
            ? i === question.answer
              ? "right"
              : i === pick
                ? "wrong"
                : "dim"
            : undefined;
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={pick === i}
              disabled={reveal}
              data-state={state}
              onClick={() => {
                setPicks((current) => ({ ...current, [question.id]: i }));
                if (instant) onAnswered?.(question.id, i === question.answer);
              }}
              className="track-choice"
            >
              <span className="track-choice-letter">{letters[i]}</span>
              <span className="pt-0.5">{choice}</span>
              {state === "right" && (
                <span className="ml-auto flex-none pt-1 text-xs font-semibold text-moss">
                  ✓ Correct
                </span>
              )}
              {state === "wrong" && (
                <span className="ml-auto flex-none pt-1 text-xs font-semibold text-track-wrong">
                  ✗ Your answer
                </span>
              )}
            </button>
          );
        })}
      </div>
      {reveal && (
        <div className="track-rise mt-5 rounded-xl border border-line bg-muted p-4 text-sm leading-6">
          <strong>{pick === question.answer ? "Correct. " : "Not quite. "}</strong>
          {question.explanation}
        </div>
      )}
    </div>
  );

  return (
    <div ref={topRef} className="track-card scroll-mt-24 p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">
          {index + 1} <span className="text-muted-foreground">of {order.length}</span>
        </p>
        {timed && (
          <div className="flex items-center gap-2">
            {practice && (
              <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} />
            )}
            <p
              className={`inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-sm ${remaining <= 60 ? "text-track-wrong" : ""}`}
              role="timer"
              aria-live={remaining <= 60 ? "polite" : "off"}
            >
              <Clock size={14} aria-hidden="true" /> {formatTime(remaining)}
            </p>
          </div>
        )}
      </div>
      <div className="track-progress-bar mt-3" aria-hidden="true">
        <span style={{ width: `${(answeredCount / order.length) * 100}%` }} />
      </div>
      {question.passage ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="max-h-[70vh] overflow-y-auto rounded-xl border border-line bg-paper/60 p-5 lg:sticky lg:top-24">
            <PassageView passage={question.passage} current={question.ref} />
          </div>
          {questionPanel}
        </div>
      ) : (
        <div className="mt-6 max-w-3xl">{questionPanel}</div>
      )}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <button
          type="button"
          onClick={() => go(Math.max(0, index - 1))}
          disabled={index === 0}
          className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-ink disabled:opacity-40"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={last ? finish : () => go(index + 1)}
          disabled={!timed && instant && !answered}
          className="rounded-full bg-tomato px-6 py-2.5 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          {last ? (instant ? "See results" : "Submit") : "Next →"}
        </button>
      </div>
    </div>
  );
}
