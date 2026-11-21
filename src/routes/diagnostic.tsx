import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { BANK, HARD_BANK, SKILLS, type Question } from "@/lib/question-bank";
import { QuizRunner, type QuizResult } from "@/components/QuizRunner";
import { PageShell } from "@/components/PageShell";
import { saveResults, loadResults } from "@/lib/last-results";
import { useGameProgress } from "@/hooks/use-game-progress";
import { useAuth } from "@/hooks/use-auth";
import { analyzeDiagnostic, type WeakSpotReport } from "@/lib/ai-coach.functions";

export const Route = createFileRoute("/diagnostic")({
  head: () => ({
    meta: [
      { title: "10-question SAT R&W diagnostic — Preplira" },
      {
        name: "description",
        content:
          "Ten SAT Reading & Writing questions at your chosen difficulty, with instant feedback, skill-by-skill accuracy, and AI weak-spot analysis.",
      },
      { property: "og:title", content: "10-question SAT Reading & Writing diagnostic" },
      {
        property: "og:description",
        content:
          "Pick expert, advanced, or mixed questions, then see accuracy by skill and AI-picked follow-up practice.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Diagnostic,
});

type Level = "expert" | "advanced" | "mixed";
const LEVELS: { key: Level; label: string; desc: string }[] = [
  { key: "expert", label: "Expert", desc: "The toughest traps in the current question bank" },
  { key: "advanced", label: "Advanced", desc: "Core SAT difficulty across every skill" },
  { key: "mixed", label: "Mixed", desc: "A blend of both, like the real test" },
];

function pool(level: Level): Question[] {
  if (level === "expert") return HARD_BANK;
  if (level === "advanced") return BANK;
  return [...HARD_BANK, ...BANK].sort(() => Math.random() - 0.5);
}

function build(level: Level): Question[] {
  const p = pool(level);
  const by = SKILLS.map((s) => p.filter((q) => q.skill === s));
  const out: Question[] = [];
  for (let r = 0; out.length < 10 && r < 20; r++)
    for (const list of by) if (list[r] && out.length < 10) out.push(list[r]!);
  return out;
}

const TIPS: Record<string, string> = {
  "Standard English":
    "Learn the boundary rules (period/semicolon vs comma) and subject–verb agreement — fastest points on the test.",
  Transitions:
    "Name the relationship between the two sentences (contrast, cause, addition) before reading the choices.",
  "Words in Context":
    "Predict your own word from the passage first, then match it — don't pick the fanciest word.",
  "Information & Ideas":
    "Only choose what the text directly supports; reject anything broader or more extreme.",
  "Craft & Structure":
    "Ask what each sentence is doing (claim, evidence, counterpoint) — function over content.",
  "Rhetorical Synthesis":
    "Re-read the goal in the question stem; the right answer hits that goal and nothing else.",
};

function Diagnostic() {
  const [level, setLevel] = useState<Level | null>(null);
  const [qs, setQs] = useState<Question[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [run, setRun] = useState(0);
  const [earned, setEarned] = useState<number | null>(null);
  const { awardQuestions } = useGameProgress();

  function start(l: Level) {
    setLevel(l);
    setQs(build(l));
    setResult(null);
    setEarned(null);
    setRun((x) => x + 1);
  }
  function done(r: QuizResult) {
    setResult(r);
    void saveResults("10-question diagnostic", qs, r.answers);
    setEarned(null);
    void awardQuestions(qs, r.answers).then(({ awarded }) => setEarned(awarded));
  }

  return (
    <PageShell
      kicker="Diagnostic · 10 questions"
      title="Find your starting point"
      intro="Choose a difficulty, then answer ten questions. Every choice tells you instantly whether it's right or wrong — and why. At the end you'll see your practice accuracy by skill and AI-picked follow-up practice."
    >
      {!level ? (
        <div className="grid gap-4 sm:grid-cols-3">
          {LEVELS.map((l) => (
            <button
              key={l.key}
              onClick={() => start(l.key)}
              className="rounded-2xl bg-card p-6 text-left outline-1 -outline-offset-1 outline-ink/10 transition hover:outline-2 hover:outline-ink"
            >
              <div className="font-display text-2xl font-bold">{l.label}</div>
              <p className="mt-1 text-sm text-muted-foreground">{l.desc}</p>
              <span className="mt-4 inline-block rounded-full bg-tomato px-4 py-1.5 text-sm font-semibold text-tomato-ink">
                Start →
              </span>
            </button>
          ))}
        </div>
      ) : !result ? (
        <QuizRunner
          key={run}
          questions={qs}
          onFinish={done}
          feedback="instant"
          title={`Diagnostic · ${level}`}
        />
      ) : (
        <Summary
          r={result}
          qs={qs}
          earned={earned}
          retry={() => start(level)}
          change={() => {
            setLevel(null);
            setResult(null);
            setEarned(null);
          }}
        />
      )}
    </PageShell>
  );
}

function Summary({
  r,
  qs,
  earned,
  retry,
  change,
}: {
  r: QuizResult;
  qs: Question[];
  earned: number | null;
  retry: () => void;
  change: () => void;
}) {
  const accuracy = Math.round((r.correct / qs.length) * 100);
  const skills = Array.from(new Set(qs.map((q) => q.skill)))
    .map((s) => {
      const idx = qs.map((q, i) => (q.skill === s ? i : -1)).filter((i) => i >= 0);
      const c = idx.filter((i) => r.answers[i] === qs[i]!.answer).length;
      return { s, c, t: idx.length, pct: Math.round((c / idx.length) * 100) };
    })
    .sort((a, b) => a.pct - b.pct);
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-moss p-6 text-paper">
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] opacity-70">
            Diagnostic accuracy
          </div>
          <div className="font-display text-6xl font-bold">{accuracy}%</div>
          <div className="text-sm opacity-80">
            {r.correct}/{qs.length} correct
            {earned === null ? " · verifying credits…" : ` · +${earned} credits`}
          </div>
          <div className="mt-2 text-xs opacity-70">
            Practice diagnostic only — not a College Board scaled score.
          </div>
        </div>
        <div className="rounded-2xl bg-butter/25 p-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
            Overall accuracy
          </div>
          <div className="font-display text-6xl font-bold">
            {Math.round((r.correct / qs.length) * 100)}%
          </div>
          <div className="text-sm text-muted-foreground">across {skills.length} skills</div>
        </div>
      </div>
      <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
        <h2 className="mb-4 font-display text-2xl font-bold">Accuracy by skill</h2>
        <div className="grid gap-4">
          {skills.map((k) => (
            <div key={k.s}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-semibold">{k.s}</span>
                <span className={`font-mono text-xs ${k.pct < 100 ? "text-tomato" : "text-moss"}`}>
                  {k.c}/{k.t} · {k.pct}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-ink/10">
                <div
                  className={`h-full rounded-full ${k.pct >= 75 ? "bg-moss" : k.pct >= 50 ? "bg-butter" : "bg-tomato"}`}
                  style={{ width: `${Math.max(k.pct, 3)}%` }}
                />
              </div>
              {k.pct < 100 && (
                <p className="mt-1 text-sm text-pretty text-muted-foreground">
                  {TIPS[k.s] ?? "Review the explanations for this skill."}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
      <WeakSpots used={qs} />
      <div className="flex flex-wrap gap-3">
        <button
          onClick={retry}
          className="rounded-full border-2 border-ink px-5 py-2 font-semibold"
        >
          Retake
        </button>
        <button
          onClick={change}
          className="rounded-full border-2 border-ink px-5 py-2 font-semibold"
        >
          Change difficulty
        </button>
        <Link
          to="/review-plan"
          className="rounded-full bg-tomato px-5 py-2 font-semibold text-tomato-ink"
        >
          Get my AI review plan →
        </Link>
      </div>
    </div>
  );
}

function WeakSpots({ used }: { used: Question[] }) {
  const { user } = useAuth();
  const analyze = useServerFn(analyzeDiagnostic);
  const { awardQuestions } = useGameProgress();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<WeakSpotReport | null>(null);
  const [drill, setDrill] = useState<Question[] | null>(null);
  const [drillScore, setDrillScore] = useState<QuizResult | null>(null);
  const [drillEarned, setDrillEarned] = useState<number | null>(null);

  async function go() {
    setBusy(true);
    setError("");
    const saved = await loadResults();
    if (!saved) {
      setBusy(false);
      return setError("Couldn't find your diagnostic answers. Retake it and try again.");
    }
    try {
      const res = await analyze({ data: { items: saved.items, skills: SKILLS } });
      if ("error" in res) return setError(res.error);
      setReport(res.report);
      const focus = res.report.focusSkills.length
        ? res.report.focusSkills
        : res.report.weakSpots.map((w) => w.skill);
      const fresh = [...HARD_BANK, ...BANK].filter(
        (q) => focus.includes(q.skill) && !used.includes(q),
      );
      setDrill(fresh.sort(() => Math.random() - 0.5).slice(0, 6));
    } catch {
      setError("Something went wrong analyzing your diagnostic.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl bg-lilac/25 p-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
        AI weak-spot finder
      </div>
      <h2 className="mt-1 font-display text-2xl font-bold">
        Find my weak spots & get follow-up practice
      </h2>
      <ProFeatureGate title="AI weak-spot analysis is included in Pro.">
        {!user ? (
          <p className="mt-2 text-sm">
            <Link
              to="/auth"
              search={{ returnTo: "/diagnostic" }}
              className="font-semibold underline"
            >
              Log in
            </Link>{" "}
            to have the AI coach analyze your answers.
          </p>
        ) : !report ? (
          <button
            onClick={go}
            disabled={busy}
            className="mt-4 rounded-full bg-ink px-5 py-2 font-semibold text-paper disabled:opacity-50"
          >
            {busy ? "Analyzing your answers…" : "Analyze my diagnostic"}
          </button>
        ) : (
          <div className="mt-4 grid gap-4">
            <p className="text-pretty">{report.summary}</p>
            {report.weakSpots.map((w, i) => (
              <div key={i} className="rounded-xl bg-paper p-4">
                <div className="font-semibold">{w.skill}</div>
                <p className="text-sm text-muted-foreground">{w.pattern}</p>
                <p className="mt-1 text-sm">
                  <span className="font-semibold">Fix:</span> {w.tip}
                </p>
              </div>
            ))}
            {drill &&
              drill.length > 0 &&
              (drillScore ? (
                <div className="rounded-2xl bg-moss p-6 text-paper">
                  <div className="font-display text-4xl font-bold">
                    {drillScore.correct} / {drill.length}
                  </div>
                  <p>
                    {drillEarned === null
                      ? "Verifying practice credits…"
                      : `+${drillEarned} credits on your follow-up practice.`}
                  </p>
                </div>
              ) : (
                <QuizRunner
                  questions={drill}
                  feedback="instant"
                  title="Focused follow-up"
                  onFinish={(r) => {
                    setDrillScore(r);
                    setDrillEarned(null);
                    void awardQuestions(drill, r.answers).then(({ awarded }) =>
                      setDrillEarned(awarded),
                    );
                  }}
                />
              ))}
            {drill && drill.length === 0 && (
              <Link to="/mistake-lab" className="text-sm font-semibold underline">
                No unused bank questions left for these skills — try the AI Mistake Lab →
              </Link>
            )}
          </div>
        )}
        {error && (
          <p className="mt-3 rounded-lg bg-tomato/10 px-3 py-2 text-sm text-tomato">{error}</p>
        )}
      </ProFeatureGate>
    </div>
  );
}
