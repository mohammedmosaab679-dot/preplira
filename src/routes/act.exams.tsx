import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Coffee } from "lucide-react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import {
  ACT_PACE,
  ACT_SECTIONS,
  ACT_TEST_ORDER,
  ACT_TESTS,
  actTestMinutes,
  type ActTestSectionId,
} from "@/lib/act-content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/act/exams")({
  validateSearch: (search: Record<string, unknown>): { test?: 1 | 2 } => {
    const test = String(search["test"] ?? "");
    return test === "1" || test === "2" ? { test: Number(test) as 1 | 2 } : {};
  },
  head: () => ({
    meta: pageMeta(
      "ACT 1 and ACT 2 Practice Tests | Preplira",
      "Two timed ACT practice tests with English, Math, Reading and Science in test-day order, each section on its own clock.",
    ),
  }),
  component: ActExams,
});

type Results = Partial<Record<ActTestSectionId, { correct: number; total: number }>>;

const NAMES = Object.fromEntries(
  ACT_SECTIONS.map((section) => [section.id, section.name]),
) as Record<ActTestSectionId, string>;

function ActExams() {
  // The test lives in the URL (?test=1 or 2), so the ACT 1 / ACT 2 tabs in the top bar stay in step.
  const { test: linked } = Route.useSearch();
  const navigate = Route.useNavigate();
  const testId: "1" | "2" = linked === 2 ? "2" : "1";
  const [section, setSection] = useState<ActTestSectionId>("english");
  const [results, setResults] = useState<Record<string, Results>>({});
  useEffect(() => {
    setSection("english");
  }, [testId]);
  const test = ACT_TESTS.find((item) => item.id === testId)!;
  const done = results[testId] ?? {};
  const index = ACT_TEST_ORDER.indexOf(section);
  const next = ACT_TEST_ORDER[index + 1];
  const finished = ACT_TEST_ORDER.every((id) => done[id]);
  const totals = ACT_TEST_ORDER.reduce(
    (sum, id) => ({
      correct: sum.correct + (done[id]?.correct ?? 0),
      total: sum.total + (done[id]?.total ?? 0),
    }),
    { correct: 0, total: 0 },
  );

  const chooseTest = (id: "1" | "2") => {
    void navigate({ search: { test: id === "2" ? 2 : 1 }, replace: true });
  };

  return (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="ACT practice tests"
          title={`${test.name}: a practice test in test-day order.`}
          intro="Each test runs English, Math, Reading and Science, every section on its own clock at the real pace per question. Answers and explanations appear when a section ends."
        />

        <div className="track-rise mb-6 flex flex-wrap items-center gap-3 [animation-delay:120ms]">
          <div
            role="tablist"
            aria-label="Practice test"
            className="inline-flex gap-1 rounded-full border border-line bg-card p-1"
          >
            {ACT_TESTS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === testId}
                onClick={() => chooseTest(item.id)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  item.id === testId ? "bg-tomato text-tomato-ink" : "hover:bg-accent"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            {ACT_TEST_ORDER.reduce((sum, id) => sum + test.sections[id].length, 0)} questions ·{" "}
            {ACT_TEST_ORDER.reduce((sum, id) => sum + actTestMinutes(test, id), 0)} min
          </p>
        </div>

        <ol className="mb-6 grid gap-2 sm:grid-cols-4" aria-label="Sections">
          {ACT_TEST_ORDER.map((id, i) => {
            const result = done[id];
            const current = id === section;
            return (
              <li key={id} data-tone={id}>
                <button
                  type="button"
                  onClick={() => setSection(id)}
                  aria-current={current ? "step" : undefined}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                    current
                      ? "border-tomato bg-accent"
                      : "border-line bg-card hover:border-tomato/60"
                  }`}
                >
                  <span className="track-tone-chip size-8 rounded-lg font-mono text-xs font-semibold">
                    {result ? <Check size={15} aria-hidden="true" /> : i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{NAMES[id]}</span>
                    <span className="block font-mono text-xs text-muted-foreground">
                      {result
                        ? `${result.correct}/${result.total} correct`
                        : `${test.sections[id].length} q · ${actTestMinutes(test, id)} min`}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {finished && (
          <div className="track-card track-rise mb-6 flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-tomato">
                {test.name} complete
              </p>
              <p className="mt-1 font-display text-3xl font-semibold">
                {totals.correct}/{totals.total}{" "}
                <span className="text-lg text-muted-foreground">
                  ({Math.round((totals.correct / totals.total) * 100)}%)
                </span>
              </p>
            </div>
            <p className="max-w-[46ch] text-sm leading-6 text-muted-foreground">
              Scores on the real ACT are scaled from 1 to 36 for each section. This practice test is
              shorter than the real one, so we show raw results rather than an estimated score.
            </p>
          </div>
        )}

        <QuestionSet
          key={`${testId}-${section}`}
          questions={test.sections[section]}
          track="act"
          area={`test${testId}-${section}`}
          areaLabel={`${test.name} · ${NAMES[section]}`}
          timeLimitSeconds={test.sections[section].length * ACT_PACE[section]}
          startLabel={`Start ${NAMES[section]}`}
          onFinish={(correct, total) =>
            setResults((current) => ({
              ...current,
              [testId]: { ...current[testId], [section]: { correct, total } },
            }))
          }
        />

        {done[section] && next && (
          <div className="track-rise mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card px-5 py-4">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              {section === "math" && <Coffee size={16} aria-hidden="true" />}
              {section === "math"
                ? "On test day there is a short break here, after Math."
                : "Review your answers above, then continue."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSection(next);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-full bg-tomato px-5 py-2.5 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90"
            >
              Next: {NAMES[next]} →
            </button>
          </div>
        )}
      </TrackSection>
    </TrackFrame>
  );
}
