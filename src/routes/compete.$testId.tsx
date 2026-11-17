import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useAuth } from "@/hooks/use-auth";
import { getTest } from "@/lib/question-bank";
import { createChallenge } from "@/lib/challenge.functions";
import { QuizRunner, fmt, type QuizResult } from "@/components/QuizRunner";

export const Route = createFileRoute("/compete/$testId")({
  head: () => ({
    meta: [
      { title: "Friend competition — Preplira" },
      { name: "description", content: "Take an SAT Reading & Writing test and challenge a friend to beat your score." },
      { property: "og:title", content: "Friend competition — Preplira" },
      { property: "og:description", content: "Take an SAT Reading & Writing test and challenge a friend to beat your score." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CompetePage,
});

function CompetePage() {
  const { testId } = Route.useParams();
  const test = getTest(Number(testId));
  const { user, loading } = useAuth();
  const makeChallenge = useServerFn(createChallenge);
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!test) return <Shell><p>That test doesn't exist. <Link to="/" className="underline">Back home</Link></p></Shell>;

  async function onFinish(r: QuizResult) {
    setResult(r);
    if (!user || !test) return;
    const name = (user.user_metadata?.["display_name"] as string) || (user.user_metadata?.["full_name"] as string) || user.email?.split("@")[0] || "Player";
    try {
      const response = await makeChallenge({
        data: {
          testId: test.id,
          answers: r.answers.map((answer) => answer ?? -1),
          totalSeconds: r.totalSeconds,
          name,
        },
      });
      if ("error" in response) return setError(response.error);
      setLink(`${window.location.origin}/challenge/${response.id}`);
    } catch {
      setError("Couldn't create the challenge link. Try again.");
    }
  }

  return (
    <Shell>
      <div className="mb-6 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Test {test.id} · {test.level}</div>
      <h1 className="mb-6 font-display text-4xl font-bold tracking-tight">{test.name}</h1>

      {loading ? null : !user ? (
        <div className="rounded-2xl bg-butter/20 p-6">
          <p className="mb-4">Log in so your challenge and credits are saved to the right account.</p>
          <Link to="/auth" search={{ returnTo: `/compete/${test.id}` }} className="rounded-full bg-ink px-5 py-2 font-semibold text-paper">Log in to compete</Link>
        </div>
      ) : !started ? (
        <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
          <p className="mb-2">{test.questions.length} questions. Your score is recalculated on the server before the challenge is created.</p>
          <p className="mb-4 text-sm text-muted-foreground">Time is displayed, but score alone decides the winner so browser clock manipulation can't break ties unfairly.</p>
          <button onClick={() => setStarted(true)} className="rounded-full bg-tomato px-6 py-2.5 font-semibold text-paper">Start test</button>
        </div>
      ) : !result ? (
        <QuizRunner questions={test.questions} onFinish={onFinish} feedback="none" title={test.name} onExit={() => setStarted(false)} />
      ) : (
        <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
          <p className="font-display text-3xl font-bold">{result.correct} / {test.questions.length} in {fmt(result.totalSeconds)}</p>
          {error && <p className="mt-3 text-tomato">{error}</p>}
          {link ? (
            <>
              <p className="mt-4 text-muted-foreground">Send this link to a friend. Higher score earns up to 5 credits; equal scores split the reward.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <input readOnly value={link} className="min-w-0 flex-1 rounded-full border-2 border-line bg-paper px-4 py-2 font-mono text-xs" />
                <button onClick={() => navigator.clipboard.writeText(link).then(() => setCopied(true))} className="rounded-full bg-ink px-5 py-2 font-semibold text-paper">
                  {copied ? "Copied!" : "Copy link"}
                </button>
              </div>
              <a href={link} className="mt-4 inline-block text-sm font-semibold underline">Open challenge page</a>
            </>
          ) : !error ? <p className="mt-4 text-muted-foreground">Creating your link…</p> : null}
        </div>
      )}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <Link to="/" hash="compete" className="mb-8 inline-block font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-ink">← Preplira · all tests</Link>
      {children}
    </main>
  );
}
