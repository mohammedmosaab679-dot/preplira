import { createFileRoute, useBlocker, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Coffee, LockKeyhole } from "lucide-react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { calculate } from "@/components/ExamCalculator";
import { QuestionSet } from "@/components/track/QuestionSet";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { ACT_SECTIONS, ACT_TEST_ORDER, type ActTestSectionId } from "@/lib/act-content";
import {
  ACT_FORM_COUNTS,
  ACT_FORM_MINUTES,
  actFormsForSeries,
  ACT_FREE_FORMS,
  actFormIsFree,
  type ActSeries,
} from "@/lib/act-meta";
import type { TrackQuestion } from "@/lib/track-questions";
import type { ActForm } from "@/lib/act-forms";
import { actCompositeEstimate, actScaleScore } from "@/lib/act-score";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/act/exams")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { test?: 1 | 2; subject?: "math2"; form?: number } => {
    const test = String(search["test"] ?? "");
    if (search["subject"] === "math2") {
      const n = Math.floor(Number(search["form"]));
      return { subject: "math2", ...(n >= 1 ? { form: n } : {}) };
    }
    const form = Math.floor(Number(search["form"]));
    const limit = actFormsForSeries(test === "2" ? 2 : 1);
    return {
      ...(test === "1" || test === "2" ? { test: Number(test) as 1 | 2 } : {}),
      ...(form >= 1 && form <= limit ? { form } : {}),
    };
  },
  head: () => ({
    meta: pageMeta(
      "ACT and ACT Math 2 Practice Tests | Preplira",
      "Full-length ACT practice tests with distinct question sets, English, Math, Reading and optional Science.",
    ),
  }),
  component: ActExamPage,
});

type Results = Partial<Record<ActTestSectionId, { correct: number; total: number }>>;

const NAMES = Object.fromEntries(
  ACT_SECTIONS.map((section) => [section.id, section.name]),
) as Record<ActTestSectionId, string>;

function discardSection() {
  return window.confirm("Leave this timed section? Your answers in this section will be lost.");
}

function ActExamPage() {
  return Route.useSearch().subject === "math2" ? <Math2Exams /> : <ActExams />;
}

function ActExams() {
  // Series and test number live in the URL so both ACT 1 sets can be linked directly.
  const { test: linked, form: linkedForm } = Route.useSearch();
  const navigate = Route.useNavigate();
  const series: ActSeries = linked === 2 ? 2 : 1;
  const limit = actFormsForSeries(series);
  const formNumber = Math.min(linkedForm ?? 1, limit);
  const [section, setSection] = useState<ActTestSectionId>("english");
  const [results, setResults] = useState<Record<string, Results>>({});
  const [active, setActive] = useState(false);
  useBlocker({
    disabled: !active,
    enableBeforeUnload: active,
    shouldBlockFn: () => !discardSection(),
  });
  const key = `${series}-${formNumber}`;
  useEffect(() => setSection("english"), [key]);
  const free = actFormIsFree(formNumber);
  // The question pools are large, so they load with this page instead of with the whole site.
  const [form, setForm] = useState<ActForm | null>(null);
  useEffect(() => {
    let live = true;
    setForm(null);
    void import("@/lib/act-forms").then((m) => live && setForm(m.actForm(series, formNumber)));
    return () => {
      live = false;
    };
  }, [series, formNumber]);
  const done = results[key] ?? {};
  const next = ACT_TEST_ORDER[ACT_TEST_ORDER.indexOf(section) + 1];
  const composite = actCompositeEstimate(done);

  const go = (to: { test?: ActSeries; form?: number }) =>
    void navigate({
      search: {
        test: to.test ?? series,
        form: Math.min(actFormsForSeries(to.test ?? series), Math.max(1, to.form ?? formNumber)),
      },
      replace: true,
    });

  const exam = (
    <>
      <ol className="mb-6 grid gap-2 sm:grid-cols-4" aria-label="Sections">
        {ACT_TEST_ORDER.map((id, i) => {
          const result = done[id];
          const current = id === section;
          return (
            <li key={id} data-tone={id}>
              <button
                type="button"
                onClick={() => {
                  if (!current && (!active || discardSection())) setSection(id);
                }}
                aria-current={current ? "step" : undefined}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                  current ? "border-tomato bg-accent" : "border-line bg-card hover:border-tomato/60"
                }`}
              >
                <span className="track-tone-chip size-8 rounded-lg font-mono text-xs font-semibold">
                  {result ? <Check size={15} aria-hidden="true" /> : i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">
                    {NAMES[id]}
                    {id === "science" ? " (optional)" : ""}
                  </span>
                  <span className="block font-mono text-xs text-muted-foreground">
                    {result
                      ? `${result.correct}/${result.total} · ${actScaleScore(result.correct, result.total)}`
                      : `${ACT_FORM_COUNTS[id]} q · ${ACT_FORM_MINUTES[id]} min`}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {composite !== null && (
        <div className="track-card track-rise mb-6 flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-tomato">
              Estimated composite
            </p>
            <p className="mt-1 font-display text-4xl font-semibold">
              {composite}
              <span className="text-lg text-muted-foreground"> / 36</span>
            </p>
          </div>
          <p className="max-w-[44ch] text-sm leading-6 text-muted-foreground">
            The average of English, Math and Reading, as on the enhanced ACT. Science is scored on
            its own. This is an estimate, not an official score.
          </p>
        </div>
      )}

      {!form ? (
        <p className="text-sm text-muted-foreground">Loading test…</p>
      ) : (
        <QuestionSet
          key={`${key}-${section}`}
          questions={form.sections[section]}
          track="act"
          area={`act${series}-form-${section}`}
          areaLabel={`${form.name} · ${NAMES[section]}`}
          timeLimitSeconds={ACT_FORM_MINUTES[section] * 60}
          startLabel={`Start ${NAMES[section]}`}
          onTimedActive={setActive}
          onFinish={(correct, total) =>
            setResults((current) => ({
              ...current,
              [key]: { ...current[key], [section]: { correct, total } },
            }))
          }
        />
      )}

      {!active && done[section] && next && (
        <div className="track-rise mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card px-5 py-4">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            {section === "math" && <Coffee size={16} aria-hidden="true" />}
            {section === "math"
              ? "On test day there is a short break here."
              : "Review, then continue."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSection(next);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="rounded-full bg-tomato px-5 py-2.5 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90"
          >
            {next === "science" ? "Try optional Science" : `Next: ${NAMES[next]}`} →
          </button>
        </div>
      )}
    </>
  );

  return (
    <TrackFrame
      homeTo="/act"
      tagline={`ACT practice · Tests 1–${Math.min(limit, ACT_FREE_FORMS)} free`}
    >
      <TrackSection>
        <TrackPageTitle
          kicker="ACT practice tests"
          title={`ACT 1 · Set ${series === 1 ? "A" : "B"}, Test ${formNumber}`}
          intro="Full-length timed practice with a distinct set of questions in every test."
        />

        <div className="mb-4">
          <Link
            to="/act/exams"
            search={{ subject: "math2" }}
            className="text-sm font-semibold text-tomato hover:underline"
          >
            ACT 2 · Math 2 subject test →
          </Link>
        </div>
        <div className="track-rise mb-6 flex flex-wrap items-center gap-3 [animation-delay:120ms]">
          <div
            role="tablist"
            aria-label="Series"
            className="inline-flex gap-1 rounded-full border border-line bg-card p-1"
          >
            {([1, 2] as const).map((s) => (
              <button
                key={s}
                type="button"
                role="tab"
                aria-selected={s === series}
                onClick={() => go({ test: s })}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  s === series ? "bg-tomato text-tomato-ink" : "hover:bg-accent"
                }`}
              >
                Set {s === 1 ? "A" : "B"}
              </button>
            ))}
          </div>
          <div
            className="inline-flex items-center gap-1 rounded-full border border-line bg-card p-1"
            aria-label="Test number"
          >
            <button
              type="button"
              aria-label="Previous test"
              disabled={formNumber <= 1}
              onClick={() => go({ form: formNumber - 1 })}
              className="rounded-full p-2 hover:bg-accent disabled:opacity-30"
            >
              <ChevronLeft size={16} />
            </button>
            <label className="flex items-center gap-1 px-1 text-sm">
              <span className="text-muted-foreground">Test</span>
              <input
                type="number"
                min={1}
                max={limit}
                value={formNumber}
                onChange={(event) => {
                  const n = Math.floor(Number(event.target.value));
                  if (n >= 1 && n <= limit) go({ form: n });
                }}
                className="w-14 rounded-md bg-transparent text-center font-mono font-semibold"
              />
              <span className="text-muted-foreground">of {limit}</span>
            </label>
            <button
              type="button"
              aria-label="Next test"
              disabled={formNumber >= limit}
              onClick={() => go({ form: formNumber + 1 })}
              className="rounded-full p-2 hover:bg-accent disabled:opacity-30"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
            {free ? (
              "Free"
            ) : (
              <>
                <LockKeyhole size={12} aria-hidden="true" /> Pro
              </>
            )}{" "}
            · 131 questions · 125 min (+40 questions in 40 min with Science)
          </span>
        </div>

        {free ? (
          exam
        ) : (
          <ProFeatureGate
            title={`ACT 1 · Set ${series === 1 ? "A" : "B"}, Test ${formNumber} is a Pro test`}
            description={`The first ${ACT_FREE_FORMS} tests in each series are free. Pro opens every available test.`}
          >
            {exam}
          </ProFeatureGate>
        )}
      </TrackSection>
    </TrackFrame>
  );
}

function Math2Exams() {
  const { form: linked } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [library, setLibrary] = useState<typeof import("@/lib/act-math2") | null>(null);
  const [failed, setFailed] = useState(false);
  const [questions, setQuestions] = useState<TrackQuestion[] | null>(null);
  const [active, setActive] = useState(false);
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const count = library?.MATH2_FORMS ?? 0;
  const number = Math.min(linked ?? 1, Math.max(count, 1));
  useBlocker({
    disabled: !active,
    enableBeforeUnload: active,
    shouldBlockFn: () => !discardSection(),
  });
  useEffect(() => {
    let live = true;
    void import("@/lib/act-math2")
      .then((m) => {
        if (live) setLibrary(m);
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    if (!library || !count) return;
    try {
      setQuestions(library.math2Form(number));
      setFailed(false);
    } catch {
      setQuestions(null);
      setFailed(true);
    }
  }, [library, count, number]);
  const go = (n: number) => void navigate({ search: { subject: "math2", form: n }, replace: true });
  const compute = () => {
    try {
      setResult(String(calculate(expression)));
    } catch {
      setResult("Check your expression and parentheses.");
    }
  };
  return (
    <TrackFrame homeTo="/act" tagline="ACT 2 · Math 2 practice">
      <TrackSection>
        <TrackPageTitle
          kicker="ACT international subject test"
          title="Math 2"
          intro="Practice advanced algebra and precalculus with 50 multiple-choice questions in 60 minutes."
        />
        <Link
          to="/act/exams"
          search={{ test: 1 }}
          className="text-sm font-semibold text-tomato hover:underline"
        >
          ← ACT 1 full exams
        </Link>
        <div className="my-5 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-card p-4">
          <button
            type="button"
            disabled={number <= 1}
            aria-label="Previous test"
            onClick={() => go(number - 1)}
            className="rounded-full border border-line p-2 disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>
          <label className="flex items-center gap-2 text-sm font-semibold">
            Test
            <select
              disabled={!count}
              value={number}
              onChange={(e) => go(Number(e.target.value))}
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
            disabled={!count || number >= count}
            aria-label="Next test"
            onClick={() => go(number + 1)}
            className="rounded-full border border-line p-2 disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
          <span className="text-sm text-muted-foreground">
            {count || "Loading"} available tests · 25 Algebra II + 25 Precalculus
          </span>
        </div>
        <details className="mb-4 rounded-xl border border-line bg-card p-4">
          <summary className="cursor-pointer font-semibold">
            Scientific calculator and formula reference
          </summary>
          <form
            className="mt-3 flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              compute();
            }}
          >
            <label className="sr-only" htmlFor="math2-expression">
              Calculation in radians
            </label>
            <input
              id="math2-expression"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              placeholder="sin(pi/6) + sqrt(9)"
              className="min-w-0 flex-1 rounded-md border border-line bg-paper px-3 py-2"
            />
            <button type="submit" className="rounded-md bg-tomato px-4 py-2 text-tomato-ink">
              Calculate
            </button>
          </form>
          <p className="mt-2 text-sm">
            Use radians, parentheses, sin, cos, tan, sqrt, abs, ln, log and ^ for powers.
          </p>
          <output className="mt-2 block break-all font-mono" aria-live="polite">
            {result}
          </output>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <li>Quadratic formula: x = (−b ± √(b² − 4ac))/(2a)</li>
            <li>Law of cosines: c² = a² + b² − 2ab cos C</li>
            <li>Law of sines: a/sin A = b/sin B = c/sin C</li>
            <li>Circle: (x − h)² + (y − k)² = r²</li>
            <li>Geometric sum: S = a/(1 − r), for |r| &lt; 1</li>
            <li>Polar conversion: x = r cos θ, y = r sin θ</li>
            <li>Unit circle: sin² θ + cos² θ = 1</li>
            <li>Standard score: z = (x − μ)/σ</li>
            <li>Dot product: u · v = |u||v| cos θ</li>
            <li>Determinant of a 2 × 2 matrix: ad − bc</li>
          </ul>
        </details>
        {failed ? (
          <p role="alert">Math 2 could not load. Refresh to try again.</p>
        ) : questions ? (
          <QuestionSet
            key={number}
            questions={questions}
            track="act"
            area={`act-math2-${number}`}
            areaLabel={`ACT Math 2 · Test ${number}`}
            timeLimitSeconds={60 * 60}
            startLabel="Start Math 2"
            onTimedActive={setActive}
          />
        ) : (
          <p role="status">Loading Math 2…</p>
        )}
      </TrackSection>
    </TrackFrame>
  );
}
