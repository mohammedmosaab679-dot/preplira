import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { getTest } from "@/lib/question-bank";
import { finishChallenge } from "@/lib/challenge.functions";
import { QuizRunner, fmt, type QuizResult } from "@/components/QuizRunner";

export const Route = createFileRoute("/challenge/$id")({
  component: ChallengePage,
});

function ChallengePage() {
  const { id } = Route.useParams();
  const { user, loading } = useAuth();
  const submit = useServerFn(finishChallenge);
  const qc = useQueryClient();
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const { data: challenge, isLoading } = useQuery({
    queryKey: ["challenge", id],
    queryFn: async () => {
      const { data } = await supabase.from("challenges").select("*").eq("id", id).maybeSingle();
      return data;
    },
  });

  const test = challenge ? getTest(challenge.test_id) : null;

  async function onFinish(result: QuizResult) {
    if (!user) return;
    const name = (user.user_metadata?.["display_name"] as string) || (user.user_metadata?.["full_name"] as string) || user.email?.split("@")[0] || "Friend";
    try {
      const response = await submit({
        data: {
          challengeId: id,
          answers: result.answers.map((answer) => answer ?? -1),
          totalSeconds: result.totalSeconds,
          name,
        },
      });
      if ("error" in response) setError(response.error);
      else setError(null);
    } catch {
      setError("Couldn't submit your result. Try again.");
    }
    setPlaying(false);
    await qc.invalidateQueries({ queryKey: ["challenge", id] });
  }

  let body: React.ReactNode;
  if (isLoading || loading) body = <p className="text-muted-foreground">Loading challenge…</p>;
  else if (!challenge || !test) body = <p>This challenge link isn't valid.</p>;
  else if (challenge.status === "done") {
    const won = challenge.winner_id === user?.id;
    const tie = !challenge.winner_id;
    body = (
      <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
        <p className="mb-5 font-display text-3xl font-bold">
          {tie ? "It's a tie — up to 2 credits each" : user && (challenge.creator_id === user.id || challenge.opponent_id === user.id) ? (won ? "You won! Up to 5 credits awarded within the daily limit. 🏆" : "You lost this one") : "Challenge finished"}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Score name={challenge.creator_name} score={challenge.creator_score} secs={challenge.creator_seconds} total={test.questions.length} winner={challenge.winner_id === challenge.creator_id} />
          <Score name={challenge.opponent_name ?? "Friend"} score={challenge.opponent_score ?? 0} secs={challenge.opponent_seconds ?? 0} total={test.questions.length} winner={!!challenge.winner_id && challenge.winner_id === challenge.opponent_id} />
        </div>
        <Link to="/" hash="compete" className="mt-6 inline-block rounded-full bg-ink px-5 py-2 font-semibold text-paper">Start your own challenge</Link>
      </div>
    );
  } else if (user && challenge.creator_id === user.id) {
    const link = typeof window !== "undefined" ? window.location.href : "";
    body = (
      <div className="rounded-2xl bg-butter/20 p-6">
        <p className="mb-3">Waiting for a friend. You scored {challenge.creator_score}/{test.questions.length} in {fmt(challenge.creator_seconds)}.</p>
        <button onClick={() => navigator.clipboard.writeText(link).then(() => setCopied(true))} className="rounded-full bg-ink px-5 py-2 font-semibold text-paper">{copied ? "Copied!" : "Copy link"}</button>
      </div>
    );
  } else if (!user) {
    body = (
      <div className="rounded-2xl bg-butter/20 p-6">
        <p className="mb-4"><strong>{challenge.creator_name}</strong> scored {challenge.creator_score}/{test.questions.length}. Log in to accept — you'll return to this exact challenge afterward.</p>
        <Link to="/auth" search={{ returnTo: `/challenge/${id}` }} className="rounded-full bg-ink px-5 py-2 font-semibold text-paper">Log in to accept</Link>
      </div>
    );
  } else if (playing) {
    body = <QuizRunner questions={test.questions} onFinish={onFinish} title="Duel" feedback="none" onExit={() => setPlaying(false)} />;
  } else {
    body = (
      <div className="rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
        <p className="mb-2 text-lg"><strong>{challenge.creator_name}</strong> scored <strong>{challenge.creator_score}/{test.questions.length}</strong>. Beat the score to earn up to 5 credits within the daily limit.</p>
        <p className="mb-4 text-sm text-muted-foreground">Equal scores split the reward. Time is shown but does not break ties.</p>
        {error && <p className="mb-3 text-tomato">{error}</p>}
        <button onClick={() => setPlaying(true)} className="rounded-full bg-tomato px-6 py-2.5 font-semibold text-paper">Accept challenge</button>
      </div>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <Link to="/" className="mb-8 inline-block font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-ink">← Preplira</Link>
      <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Friend competition</div>
      <h1 className="mb-6 font-display text-4xl font-bold tracking-tight">{test ? test.name : "Challenge"}</h1>
      {body}
    </main>
  );
}

function Score({ name, score, secs, total, winner }: { name: string; score: number; secs: number; total: number; winner: boolean }) {
  return (
    <div className={`rounded-xl p-4 ${winner ? "bg-moss text-paper" : "bg-ink/5"}`}>
      <div className="text-sm font-semibold">{name} {winner && "· winner"}</div>
      <div className="font-display text-3xl font-bold">{score}/{total}</div>
      <div className="font-mono text-xs opacity-80">{fmt(secs)}</div>
    </div>
  );
}
