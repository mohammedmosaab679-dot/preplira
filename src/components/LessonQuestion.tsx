import { useState } from "react";
import { Check, ArrowRight, RotateCcw } from "lucide-react";
import type { LessonQuestion as Question } from "@/lib/lesson-types";

export function LessonProblem({ problem }: { problem: Question }) {
  return (
    <>
      <p className="whitespace-pre-line text-sm leading-8 sm:text-base">{problem.passage}</p>
      {problem.table && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-72 text-left text-sm">
            <caption className="border-b border-line bg-butter/15 px-4 py-3 text-left text-xs font-semibold">
              {problem.table.caption}
            </caption>
            <thead>
              <tr>
                {problem.table.columns.map((column) => (
                  <th key={column} scope="col" className="bg-paper px-4 py-3 text-xs font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {problem.table.rows.map((row, i) => (
                <tr key={i} className="border-t border-line">
                  {row.map((cell, j) =>
                    j === 0 ? (
                      <th key={j} scope="row" className="px-4 py-3 font-medium">
                        {cell}
                      </th>
                    ) : (
                      <td key={j} className="px-4 py-3 font-mono text-xs">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
export function AnswerReasoning({
  problem,
  selected,
}: {
  problem: Question;
  selected?: number | undefined;
}) {
  return (
    <div className="mt-5 space-y-3">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Why each answer works or fails
      </h4>
      {problem.options.map((option, index) => (
        <div
          key={index}
          className={`rounded-xl border p-4 ${index === problem.answer ? "border-moss/30 bg-moss/10" : "border-line bg-paper/60"}`}
        >
          <div className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs ${index === problem.answer ? "bg-moss text-paper" : "bg-ink/5"}`}
            >
              {String.fromCharCode(65 + index)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-6">
                {option.text.trim() || "No punctuation"}
              </p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">{option.why}</p>
            </div>
            {index === problem.answer && <Check size={14} className="mt-1 shrink-0 text-moss" />}
          </div>
          {selected === index && (
            <p className="mt-2 pl-9 text-[11px] font-semibold text-muted-foreground">
              Your answer{index === problem.answer ? " · correct" : ""}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
export function LessonCheck({
  problem,
  number,
  onSolved,
}: {
  problem: Question;
  number: number;
  onSolved: () => void;
}) {
  const [selected, setSelected] = useState<number | null>(null),
    [submitted, setSubmitted] = useState(false);
  const correct = selected === problem.answer;
  return (
    <section className="lab-card p-5 sm:p-7" aria-labelledby={`check-${number}-heading`}>
      <div className="lab-eyebrow text-tomato">
        Independent practice · {number.toString().padStart(2, "0")}
      </div>
      <div className="mt-4 rounded-xl bg-butter/10 p-4 sm:p-5">
        <LessonProblem problem={problem} />
      </div>
      <fieldset disabled={submitted} className="mt-5">
        <legend id={`check-${number}-heading`} className="mb-4 text-sm font-semibold leading-7">
          {problem.question}
        </legend>
        <div className="grid gap-2">
          {problem.options.map((option, index) => (
            <label
              key={index}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm transition-colors ${selected === index ? "border-ink bg-butter/15" : "border-line hover:border-ink/50"} ${submitted ? "cursor-default" : ""}`}
            >
              <input
                type="radio"
                name={`check-${number}`}
                value={index}
                checked={selected === index}
                onChange={() => setSelected(index)}
                className="mt-1 size-4 shrink-0 accent-[var(--ink)]"
              />
              <span className="mt-0.5 font-mono text-xs text-muted-foreground">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="leading-6">{option.text.trim() || "No punctuation"}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {!submitted ? (
        <>
          <details className="mt-4 rounded-xl border border-line px-4 py-3">
            <summary className="cursor-pointer text-xs font-semibold">Need a hint?</summary>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{problem.hint}</p>
          </details>
          <button
            disabled={selected === null}
            onClick={() => {
              setSubmitted(true);
              if (correct) onSolved();
            }}
            className="lab-button mt-4 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Check answer <ArrowRight size={13} />
          </button>
        </>
      ) : (
        <>
          <div
            role="status"
            className={`mt-5 rounded-xl p-5 ${correct ? "bg-moss/10" : "bg-tomato/5"}`}
          >
            <h3 className="text-sm font-semibold">
              {correct
                ? "Correct. Now check your reasoning."
                : "Not quite. Here’s the deciding clue."}
            </h3>
            <p className="mt-2 text-sm leading-7">{problem.options[problem.answer]!.why}</p>
            {!correct && (
              <a href="#method" className="mt-3 inline-block text-xs font-semibold underline">
                Review the solving method
              </a>
            )}
          </div>
          <AnswerReasoning problem={problem} selected={selected ?? undefined} />
          <button
            className="lab-button-secondary mt-5"
            onClick={() => {
              setSelected(null);
              setSubmitted(false);
            }}
          >
            <RotateCcw size={13} />{" "}
            {correct ? "Practice this question again" : "Try this question again"}
          </button>
        </>
      )}
    </section>
  );
}
