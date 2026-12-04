import { NO_INDEX, pageMeta } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { QuizRunner, type QuizResult } from "@/components/QuizRunner";
import { questionsForGroup } from "@/lib/question-bank";
import { getPracticeGroup } from "@/lib/practice-groups";
import { saveResults } from "@/lib/last-results";
import { useGameProgress } from "@/hooks/use-game-progress";

export const Route = createFileRoute("/practice/$skill")({
  head: ({ params }) => {
    const group = getPracticeGroup(params.skill);
    return {
      meta: group
        ? pageMeta(
            `SAT ${group.title} Practice Questions | Preplira`,
            `Free digital SAT ${group.title} practice. ${group.description}`,
          )
        : [{ title: "Practice not found | Preplira" }, NO_INDEX],
    };
  },
  component: SkillPracticePage,
});

function SkillPracticePage() {
  const { skill } = Route.useParams();
  const group = getPracticeGroup(skill);
  const all = useMemo(() => questionsForGroup(skill), [skill]);
  const [count, setCount] = useState(5);
  const [timed, setTimed] = useState(false);
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const { awardQuestions } = useGameProgress();
  const [earned, setEarned] = useState<number | null>(null);

  const questions = useMemo(() => {
    const copy = [...all];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j]!, copy[i]!];
    }
    return copy.slice(0, Math.min(count, copy.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skill, run, count]);

  if (!group) {
    return (
      <PageShell kicker="Practice" title="Practice set not found">
        <p className="mb-4 text-muted-foreground">That practice set doesn't exist.</p>
        <Link to="/practice" className="font-semibold underline">
          Back to practice resources
        </Link>
      </PageShell>
    );
  }

  function finish(r: QuizResult) {
    setResult(r);
    void saveResults(`${group!.title} practice`, questions, r.answers);
    setEarned(null);
    void awardQuestions(questions, r.answers).then(({ awarded }) => setEarned(awarded));
  }

  function restart() {
    setResult(null);
    setEarned(null);
    setRun((value) => value + 1);
    setStarted(true);
  }

  return (
    <PageShell kicker="Targeted practice" title={group.title} intro={group.description}>
      {!started ? (
        <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
          <div className="lab-eyebrow text-tomato">Build your session</div>
          <h2 className="mt-3 mb-4 font-display text-2xl">
            A little focused work goes a long way.
          </h2>
          <p className="mb-5 text-sm text-muted-foreground">
            {questions.length} questions drawn from {group.skills.join(", ")}. Choose learning mode
            for immediate explanations, or timed mode for a review after your session.
          </p>
          <div className="mb-5 grid gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 text-xs font-semibold">Questions</div>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 12].map((n) => (
                  <button
                    key={n}
                    disabled={n > all.length}
                    onClick={() => setCount(n)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold disabled:opacity-30 ${count === n ? "bg-ink text-paper" : "border border-line"}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Available in this pool: {all.length}
              </p>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold">Mode</div>
              <div className="flex gap-2">
                <button
                  onClick={() => setTimed(false)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${!timed ? "bg-ink text-paper" : "border border-line"}`}
                >
                  Learn as you go
                </button>
                <button
                  onClick={() => setTimed(true)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${timed ? "bg-ink text-paper" : "border border-line"}`}
                >
                  Timed
                </button>
              </div>
            </div>
          </div>
          <button
            onClick={() => setStarted(true)}
            className="rounded-full bg-tomato px-6 py-2.5 font-semibold text-tomato-ink"
          >
            Start practice
          </button>
        </div>
      ) : !result ? (
        <QuizRunner
          key={run}
          questions={questions}
          onFinish={finish}
          feedback={timed ? "none" : "instant"}
          timeLimit={timed ? questions.length * 71 : undefined}
          title={group.title}
          onExit={() => setStarted(false)}
        />
      ) : (
        <div className="grid gap-5">
          <div className="rounded-2xl bg-moss p-6 text-paper">
            <div className="font-mono text-[11px] uppercase tracking-[0.15em] opacity-70">
              Practice complete
            </div>
            <div className="mt-1 font-display text-5xl font-bold">
              {result.correct}/{questions.length}
            </div>
            <p className="mt-1 text-sm opacity-80">
              {Math.round((result.correct / questions.length) * 100)}% accuracy
              {earned === null ? " · verifying credits…" : ` · +${earned} credits`}
            </p>
          </div>
          <div className="lab-card p-6">
            <h2 className="font-display text-2xl">Take the reasoning with you.</h2>
            <div className="mt-4 space-y-3">
              {questions.map((q, i) => (
                <details key={i} className="rounded-xl border border-line p-4">
                  <summary className="cursor-pointer text-sm font-semibold">
                    {result.answers[i] === q.answer ? "✓" : "↺"} Question {i + 1} · {q.skill}
                  </summary>
                  <p className="mt-3 text-sm leading-7">{q.passage}</p>
                  <p className="mt-3 text-sm font-semibold">{q.question}</p>
                  <div className="mt-3 space-y-2">
                    {q.options.map((o, k) => (
                      <p
                        key={k}
                        className={`rounded-lg p-3 text-sm leading-6 ${k === q.answer ? "bg-moss/10" : "bg-ink/5"}`}
                      >
                        <strong>
                          {String.fromCharCode(65 + k)}. {o.text}
                        </strong>
                        {result.answers[i] === k ? " · Your choice" : ""}
                        <span className="mt-1 block text-muted-foreground">{o.why}</span>
                      </p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={restart}
              className="rounded-full bg-ink px-5 py-2 font-semibold text-paper"
            >
              New set
            </button>
            <Link
              to="/practice"
              className="rounded-full border-2 border-ink px-5 py-2 font-semibold"
            >
              All practice
            </Link>
            <Link
              to="/mistake-lab"
              className="rounded-full border-2 border-ink px-5 py-2 font-semibold"
            >
              Use Mistake Lab
            </Link>
          </div>
        </div>
      )}
    </PageShell>
  );
}
