import type { ExamTrack } from "@/lib/track";
import { Fragment, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { choiceLetters, parseMarkup, type TrackQuestion } from "@/lib/track-questions";

/** Renders text with [[n|underlined]] portions, as on the ACT English test. */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {parseMarkup(text).map((piece, i) =>
        piece.ref ? (
          <Fragment key={i}>
            <span className="track-underline" data-current="true">
              {piece.text}
            </span>
            <span className="track-underline-number">{piece.ref}</span>
          </Fragment>
        ) : (
          <Fragment key={i}>{piece.text}</Fragment>
        ),
      )}
    </>
  );
}

/** The “try a question” card on the ACT and AP home pages. */
export function TryQuestion({
  track,
  label,
  stem,
  question,
  more,
}: {
  track: ExamTrack;
  label: string;
  stem: ReactNode;
  question: TrackQuestion;
  more: { to: "/act/practice" | "/ap/practice" | "/est/practice"; label: string };
}) {
  const [pick, setPick] = useState<number | null>(null);
  const letters = choiceLetters(track, track === "act" ? 2 : 0);
  const answered = pick !== null;
  return (
    <div className="track-panel track-rise [animation-delay:140ms]">
      <div className="track-panel-bar">
        <span className="inline-flex items-center gap-2 font-semibold text-ink">
          <span className="track-live-dot" aria-hidden="true" />
          Try a question
        </span>
        <span className="font-mono">{label}</span>
      </div>
      <div className="p-5 md:p-6">
        <div className="text-[15px] leading-7">{stem}</div>
        <div className="mt-4 grid gap-2" role="radiogroup" aria-label="Answer choices">
          {question.choices.map((choice, i) => {
            const state = answered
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
                disabled={answered}
                data-state={state}
                onClick={() => setPick(i)}
                className="track-choice py-2.5 text-sm"
              >
                <span className="track-choice-letter">{letters[i]}</span>
                <span className="pt-0.5">{choice}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 min-h-[48px] text-sm leading-6" aria-live="polite">
          {answered ? (
            <p className="track-rise">
              <strong className={pick === question.answer ? "text-moss" : "text-track-wrong"}>
                {pick === question.answer
                  ? "Correct. "
                  : `The answer is ${letters[question.answer]}. `}
              </strong>
              <span className="text-muted-foreground">{question.explanation}</span>
            </p>
          ) : (
            <p className="text-muted-foreground">Pick an answer to see the explanation.</p>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3.5 text-sm md:px-6">
        {answered ? (
          <button
            type="button"
            onClick={() => setPick(null)}
            className="font-semibold text-muted-foreground transition-colors hover:text-ink"
          >
            Try again
          </button>
        ) : (
          <span className="text-muted-foreground">No sign-up needed</span>
        )}
        <Link
          to={more.to}
          className="group inline-flex items-center gap-1.5 font-semibold text-tomato"
        >
          {more.label}
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}
