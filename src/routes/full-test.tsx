import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { checkProExamAccess } from "@/lib/pro-exams.functions";
import type { Question } from "@/lib/question-bank";
import { difficultyAdjustedScore, roundSectionEstimate } from "@/lib/practice-score";
import {
  ADAPTIVE_HARD_CUTOFFS,
  englishQuestionOrder,
  selectModule,
  type ExamQuestion,
} from "@/lib/exam-bank";
import { QuizRunner, fmt, type QuizResult } from "@/components/QuizRunner";
import { useGameProgress } from "@/hooks/use-game-progress";
import { saveResults } from "@/lib/last-results";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/full-test")({
  head: () => ({
    meta: [
      { title: "Adaptive SAT Reading & Writing simulation — Preplira" },
      {
        name: "description",
        content:
          "A two-module adaptive SAT Reading & Writing practice simulation with official-style pacing and detailed review.",
      },
      { property: "og:title", content: "Adaptive SAT Reading & Writing simulation" },
      {
        property: "og:description",
        content:
          "A shorter two-module adaptive practice simulation with official-style pacing and detailed review.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <PageShell kicker="Pro practice" title="Adaptive Reading & Writing">
      <ProFeatureGate title="Unlock your timed adaptive simulation.">
        <VerifiedSimulation />
      </ProFeatureGate>
    </PageShell>
  ),
});

function VerifiedSimulation() {
  const verify = useServerFn(checkProExamAccess);
  const [verified, setVerified] = useState(false),
    [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    void verify()
      .then(() => {
        if (active) setVerified(true);
      })
      .catch(() => {
        if (active)
          setError(
            "Your paid access could not be verified. Refresh the page or check your Pro membership.",
          );
      });
    return () => {
      active = false;
    };
  }, [verify]);
  if (error)
    return (
      <p role="alert" className="text-sm text-tomato">
        {error}
      </p>
    );
  if (!verified) return <p className="text-sm">Verifying exam access…</p>;
  return <FullTestPage />;
}

// The official R&W section uses 27 questions in 32 minutes per module (~71s/question).
// The short practice format uses 12 questions per module.
const PACE = Math.round((32 * 60) / 27);
type SimulationQuestion = Question & Pick<ExamQuestion, "difficulty">;

function shortModule(questions: ExamQuestion[]): SimulationQuestion[] {
  return [4, 4, 2, 1, 1]
    .flatMap((count, category) =>
      questions.filter((q) => englishQuestionOrder(q) === category).slice(0, count),
    )
    .map((q) => ({
      skill: q.skill,
      difficulty: q.difficulty,
      passage: q.passage,
      question: q.prompt,
      answer: Number(q.answer),
      options: q.choices.map((text) => ({ text, why: q.explanation })),
    }));
}

type RouteLevel = "hard" | "standard";

type CompletedModule = { questions: SimulationQuestion[]; result: QuizResult };

function FullTestPage() {
  const [stage, setStage] = useState<"intro" | 0 | 1 | "done">("intro");
  const [completed, setCompleted] = useState<CompletedModule[]>([]);
  const { awardQuestions } = useGameProgress();
  const [route, setRoute] = useState<RouteLevel>("hard");
  const [seed, setSeed] = useState(71);
  const [M1, module2] = useMemo(() => {
    const first = selectModule("rw", 1, seed, []);
    const second = selectModule(
      "rw",
      2,
      seed + 21,
      first.map((q) => q.id),
      route === "hard" ? "hard" : 0,
    );
    return [shortModule(first), shortModule(second)];
  }, [seed, route]);

  const activeQuestions = stage === 1 ? module2 : M1;
  const { correct, total } = ADAPTIVE_HARD_CUTOFFS.rw;
  const cutoff = Math.ceil((M1.length * correct) / total);

  function finishModule(result: QuizResult) {
    if (stage === 0) {
      const nextRoute: RouteLevel = result.correct >= cutoff ? "hard" : "standard";
      setRoute(nextRoute);
      setCompleted([{ questions: M1, result }]);
      setStage(1);
      return;
    }

    if (stage === 1) {
      const all = [...completed, { questions: module2, result }];
      setCompleted(all);
      const questions = all.flatMap((entry) => entry.questions);
      const answers = all.flatMap((entry) => entry.result.answers);
      void saveResults("Adaptive R&W simulation", questions, answers);
      void awardQuestions(questions, answers);
      setStage("done");
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <Link
        to="/"
        className="mb-8 inline-block font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-ink"
      >
        ← Preplira
      </Link>
      <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
        Adaptive practice simulation
      </div>
      <h1 className="mb-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
        Timed Reading &amp; Writing simulation
      </h1>

      {stage === "intro" && (
        <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
          <div className="mb-5 rounded-xl bg-butter/20 p-4 text-sm">
            <strong>Important:</strong> this is a shorter adaptive practice simulation, not an
            official full-length SAT. For an official full-length adaptive test, use Bluebook.
          </div>
          <ul className="mb-5 grid gap-2 text-pretty">
            <li>
              • 2 modules · {M1.length} + {module2.length} questions
            </li>
            <li>
              • Official-style pacing: ~{PACE}s per question · {fmt(M1.length * PACE)} per module
            </li>
            <li>
              • Get {cutoff} of {M1.length} correct in Module 1 to reach the harder Module 2.
            </li>
            <li>• Jump between questions inside a module; answers are revealed only at the end</li>
            <li>• Per-question timing is tracked for a pacing report</li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                setSeed(Date.now() % 1_000_000_000);
                setStage(0);
              }}
              className="rounded-full bg-tomato px-6 py-2.5 font-semibold text-paper"
            >
              Start module 1
            </button>
            <Link
              to="/real-exams"
              className="rounded-full border-2 border-ink px-6 py-2.5 font-semibold"
            >
              Free full-length practice →
            </Link>
          </div>
        </div>
      )}

      {(stage === 0 || stage === 1) && (
        <QuizRunner
          key={`${stage}-${route}`}
          questions={activeQuestions}
          onFinish={finishModule}
          feedback="none"
          timeLimit={activeQuestions.length * PACE}
          title="Reading & Writing"
          module={`Module ${stage + 1}`}
          onExit={() => setStage("intro")}
        />
      )}

      {stage === "done" && <Breakdown completed={completed} route={route} />}
    </main>
  );
}

function Breakdown({ completed, route }: { completed: CompletedModule[]; route: RouteLevel }) {
  const rows = useMemo(
    () =>
      completed.flatMap((entry, moduleIndex) =>
        entry.questions.map((q, questionIndex) => ({
          q,
          module: moduleIndex + 1,
          n: questionIndex + 1,
          pick: entry.result.answers[questionIndex] ?? null,
          secs: entry.result.seconds[questionIndex] ?? 0,
        })),
      ),
    [completed],
  );
  const total = rows.length;
  const correct = rows.filter((row) => row.pick === row.q.answer).length;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;
  const estimatedScore = roundSectionEstimate(
    difficultyAdjustedScore(
      rows.map(({ q, pick }) => ({ difficulty: q.difficulty, ok: pick === q.answer })),
    ),
  );
  const totalSecs = rows.reduce((sum, row) => sum + row.secs, 0);
  const slow = rows.filter((row) => row.secs > PACE);
  const skills = Array.from(new Set(rows.map((row) => row.q.skill))).map((skill) => {
    const skillRows = rows.filter((row) => row.q.skill === skill);
    return {
      skill,
      correct: skillRows.filter((row) => row.pick === row.q.answer).length,
      total: skillRows.length,
      avg: Math.round(skillRows.reduce((sum, row) => sum + row.secs, 0) / skillRows.length),
    };
  });
  const maxSecs = Math.max(PACE * 2, ...rows.map((row) => row.secs));

  return (
    <div className="grid gap-6">
      <div className="rounded-xl bg-butter/20 p-4 text-sm text-muted-foreground">
        Preplira estimates a score from 200 to 800 using both correctness and question difficulty.
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Estimated practice score"
          value={estimatedScore + " / 800"}
          sub={accuracy + "% accuracy"}
          big
        />
        <Stat
          label={route === "hard" ? "Module 2 route: Hard" : "Module 2 route: Standard"}
          value={`${correct} / ${total}`}
        />
        <Stat
          label="Avg per question"
          value={`${Math.round(totalSecs / Math.max(total, 1))}s`}
          sub={`target ${PACE}s · ${slow.length} over pace`}
        />
      </div>

      <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
        <h2 className="mb-4 font-display text-2xl font-bold">By skill</h2>
        <div className="grid gap-3">
          {skills.map((item) => (
            <div key={item.skill}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-semibold">{item.skill}</span>
                <span className="font-mono text-xs">
                  {item.correct}/{item.total} · avg {item.avg}s
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full bg-moss"
                  style={{ width: `${(item.correct / item.total) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
        <h2 className="mb-1 font-display text-2xl font-bold">Pacing</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Each bar is one question. The line is the {PACE}s target. Green = correct, red = wrong.
        </p>
        <div className="relative flex h-40 items-end gap-1">
          <div
            className="absolute inset-x-0 border-t-2 border-dashed border-ink/40"
            style={{ bottom: `${(PACE / maxSecs) * 100}%` }}
          />
          {rows.map((row, index) => (
            <div
              key={index}
              title={`M${row.module} Q${row.n}: ${row.secs}s`}
              className={`flex-1 rounded-t ${row.pick === row.q.answer ? "bg-moss" : "bg-tomato"}`}
              style={{ height: `${Math.max(3, (row.secs / maxSecs) * 100)}%` }}
            />
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
        <h2 className="mb-4 font-display text-2xl font-bold">Review</h2>
        <div className="grid gap-3">
          {rows.map((row, index) => {
            const ok = row.pick === row.q.answer;
            return (
              <details
                key={index}
                className={`rounded-xl p-3 ${ok ? "bg-moss/10" : "bg-tomato/10"}`}
              >
                <summary className="cursor-pointer text-sm font-semibold">
                  {ok ? "✓" : "✗"} M{row.module} Q{row.n} · {row.q.skill} · {row.secs}s
                  {row.secs > PACE ? " (slow)" : ""}
                </summary>
                <p className="mt-2 text-sm">{row.q.passage}</p>
                <p className="mt-2 text-sm">
                  Your answer: {row.pick === null ? "skipped" : row.q.options[row.pick]!.text}
                </p>
                {row.pick !== null && !ok && (
                  <p className="text-sm text-muted-foreground">{row.q.options[row.pick]!.why}</p>
                )}
                <p className="mt-1 text-sm font-semibold">
                  Correct: {row.q.options[row.q.answer]!.text}
                </p>
                <p className="text-sm text-muted-foreground">{row.q.options[row.q.answer]!.why}</p>
              </details>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/review-plan"
          className="rounded-full bg-tomato px-5 py-2 font-semibold text-tomato-ink"
        >
          Build a review plan
        </Link>
        <Link to="/" className="rounded-full bg-ink px-5 py-2 font-semibold text-paper">
          Back home
        </Link>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
  big,
}: {
  label: string;
  value: string;
  sub?: string;
  big?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-5 ${big ? "bg-moss text-paper" : "bg-card outline-1 -outline-offset-1 outline-ink/10"}`}
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.15em] opacity-80">{label}</div>
      <div className="mt-1 font-display text-4xl font-bold">{value}</div>
      {sub && <div className="mt-1 text-xs opacity-70">{sub}</div>}
    </div>
  );
}
