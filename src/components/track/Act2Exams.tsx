import { Link, useBlocker } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { calculate } from "@/components/ExamCalculator";
import { QuestionSet } from "@/components/track/QuestionSet";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { ACT2_SUBJECTS, act2Subject, type Act2SubjectId } from "@/lib/act2/subjects";
import type { TrackQuestion } from "@/lib/track-questions";

type Library = { count: number; form: (n: number) => TrackQuestion[][] };

/** Questions load only for the subject on screen. */
async function loadSubject(id: Act2SubjectId): Promise<Library> {
  if (id === "math2") {
    const m = await import("@/lib/act-math2");
    return { count: m.MATH2_FORMS, form: (n) => [m.math2Form(n)] };
  }
  const m = await import("@/lib/act2/forms");
  return { count: m.ACT2_FORMS, form: (n) => m.act2Form(id, n) };
}

export function Act2SubjectTabs({
  current,
  to,
}: {
  current: Act2SubjectId;
  to: "exams" | "study";
}) {
  return (
    <nav
      aria-label="ACT 2 subjects"
      className="mb-5 inline-flex max-w-full flex-wrap gap-1 rounded-2xl border border-line bg-card p-1"
    >
      {ACT2_SUBJECTS.map(({ id, name }) => {
        const shared = {
          "aria-current": id === current ? ("page" as const) : undefined,
          className: `rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
            id === current ? "bg-tomato text-tomato-ink" : "text-muted-foreground hover:text-ink"
          }`,
        };
        return to === "exams" ? (
          <Link key={id} to="/act/exams" search={{ subject: id }} {...shared}>
            {name}
          </Link>
        ) : (
          <Link key={id} to="/act/study/$subject" params={{ subject: id }} {...shared}>
            {name}
          </Link>
        );
      })}
    </nav>
  );
}

function Calculator({ subject }: { subject: Act2SubjectId }) {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const math = subject === "math1" || subject === "math2";
  return (
    <details className="mb-4 rounded-xl border border-line bg-card p-4">
      <summary className="cursor-pointer font-semibold">
        Scientific calculator and formula reference
      </summary>
      <form
        className="mt-3 flex flex-wrap gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            setResult(String(calculate(expression)));
          } catch {
            setResult("Check your expression and parentheses.");
          }
        }}
      >
        <label className="sr-only" htmlFor="act2-expression">
          Calculation
        </label>
        <input
          id="act2-expression"
          value={expression}
          onChange={(event) => setExpression(event.target.value)}
          placeholder={math ? "sin(pi/6) + sqrt(9)" : "50 * 4.2 * 10"}
          className="min-w-0 flex-1 rounded-md border border-line bg-paper px-3 py-2"
        />
        <button type="submit" className="rounded-md bg-tomato px-4 py-2 text-tomato-ink">
          Calculate
        </button>
      </form>
      <p className="mt-2 text-sm">
        Use parentheses, sqrt, abs, ln, log and ^ for powers.
        {math && " Angles are in radians: for 30°, type sin(30*pi/180)."}
      </p>
      <output className="mt-2 block break-all font-mono" aria-live="polite">
        {result}
      </output>
      <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        {act2Subject(subject).reference.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </details>
  );
}

export function Act2Exams({
  subject,
  form,
  onForm,
}: {
  subject: Act2SubjectId;
  form: number;
  onForm: (n: number) => void;
}) {
  const info = act2Subject(subject);
  const [library, setLibrary] = useState<Library | null>(null);
  const [failed, setFailed] = useState(false);
  const [questions, setQuestions] = useState<TrackQuestion[][] | null>(null);
  const [part, setPart] = useState(0);
  const [scores, setScores] = useState<Record<number, { correct: number; total: number }>>({});
  const [active, setActive] = useState(false);
  const count = library?.count ?? 0;
  const number = Math.min(Math.max(form, 1), Math.max(count, 1));
  useBlocker({
    disabled: !active,
    enableBeforeUnload: active,
    shouldBlockFn: () =>
      !window.confirm("Leave this timed section? Your answers in this section will be lost."),
  });
  useEffect(() => {
    let live = true;
    loadSubject(subject)
      .then((loaded) => live && setLibrary(loaded))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [subject]);
  useEffect(() => {
    if (!library) return;
    setPart(0);
    setScores({});
    try {
      setQuestions(library.form(number));
      setFailed(false);
    } catch {
      setQuestions(null);
      setFailed(true);
    }
  }, [library, number]);

  const current = questions?.[part];
  const done = Object.values(scores);
  const minutes = info.parts * info.minutesPerPart;
  return (
    <TrackFrame homeTo="/act" tagline={`ACT 2 · ${info.name} practice`}>
      <TrackSection>
        <TrackPageTitle kicker="ACT 2 subject test" title={info.name} intro={info.intro} />
        <Act2SubjectTabs current={subject} to="exams" />
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-tomato">
          <Link to="/act/study/$subject" params={{ subject }} className="hover:underline">
            {info.name} study notes →
          </Link>
          <Link to="/act/exams" search={{ test: 1 }} className="hover:underline">
            ACT 1 full exams →
          </Link>
        </div>
        <div className="my-5 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-card p-4">
          <button
            type="button"
            disabled={active || number <= 1}
            aria-label="Previous test"
            onClick={() => onForm(number - 1)}
            className="rounded-full border border-line p-2 disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>
          <label className="flex items-center gap-2 text-sm font-semibold">
            Test
            <select
              disabled={active || !count}
              value={number}
              onChange={(event) => onForm(Number(event.target.value))}
              className="rounded-md border border-line bg-paper px-3 py-2"
            >
              {Array.from({ length: Math.max(count, 1) }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            disabled={active || !count || number >= count}
            aria-label="Next test"
            onClick={() => onForm(number + 1)}
            className="rounded-full border border-line p-2 disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
          <span className="text-sm text-muted-foreground">
            {count || "Loading"} full tests, no repeated questions ·{" "}
            {info.parts * info.questionsPerPart} questions, {minutes} minutes · {info.mix}
          </span>
        </div>
        {info.parts > 1 && (
          <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Parts">
            {Array.from({ length: info.parts }, (_, i) => (
              <button
                key={i}
                type="button"
                disabled={active}
                aria-pressed={part === i}
                onClick={() => setPart(i)}
                className={`rounded-full border border-line px-4 py-2 text-sm font-semibold disabled:opacity-60 ${
                  part === i ? "bg-tomato text-tomato-ink" : "bg-card"
                }`}
              >
                Part {i + 1}
                {scores[i] ? ` · ${scores[i].correct}/${scores[i].total}` : ""}
              </button>
            ))}
            {done.length === info.parts && (
              <p className="text-sm font-semibold" role="status">
                Full test: {done.reduce((sum, s) => sum + s.correct, 0)} of{" "}
                {done.reduce((sum, s) => sum + s.total, 0)} correct
              </p>
            )}
          </div>
        )}
        <Calculator key={subject} subject={subject} />
        {failed ? (
          <p role="alert">{info.name} could not load. Refresh to try again.</p>
        ) : current ? (
          <QuestionSet
            key={`${subject}-${number}-${part}`}
            questions={current}
            track="act"
            area={`act-${subject}-${number}${info.parts > 1 ? `-${part + 1}` : ""}`}
            areaLabel={`ACT ${info.name} · Test ${number}${info.parts > 1 ? `, Part ${part + 1}` : ""}`}
            timeLimitSeconds={info.minutesPerPart * 60}
            startLabel={`Start ${info.name}${info.parts > 1 ? ` Part ${part + 1}` : ""}`}
            onTimedActive={setActive}
            onFinish={(correct, total) =>
              setScores((previous) => ({ ...previous, [part]: { correct, total } }))
            }
          />
        ) : (
          <p role="status">Loading {info.name}…</p>
        )}
      </TrackSection>
    </TrackFrame>
  );
}
