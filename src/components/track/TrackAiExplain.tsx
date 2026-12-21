import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { explainTrackQuestion, type TrackExplainReply } from "@/lib/ai-coach.functions";
import { describeFigure } from "@/lib/track-figure";
import type { TrackQuestion } from "@/lib/track-questions";

/** One button under a missed ACT or AP question: the AI tutor explains the mistake (Pro allowance). */
export function TrackAiExplain({
  track,
  question,
  picked,
}: {
  track: "act" | "ap";
  question: TrackQuestion;
  picked: number | undefined;
}) {
  const { user } = useAuth();
  const ask = useServerFn(explainTrackQuestion);
  const [state, setState] = useState<
    | { status: "idle" }
    | { status: "busy" }
    | { status: "error"; message: string }
    | ({ status: "done" } & TrackExplainReply)
  >({ status: "idle" });

  if (!user)
    return (
      <p className="mt-2 text-xs text-muted-foreground">
        <Link
          to="/auth"
          search={{ returnTo: typeof window === "undefined" ? "/act" : window.location.pathname }}
          className="underline"
        >
          Sign in
        </Link>{" "}
        to ask the AI tutor about this question.
      </p>
    );

  if (state.status === "done")
    return (
      <div className="mt-3 rounded-xl border border-line bg-accent/40 p-3 text-sm leading-6">
        <ol className="list-decimal space-y-1 pl-5">
          {state.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-2 text-muted-foreground">Tip: {state.takeaway}</p>
      </div>
    );

  const run = async () => {
    setState({ status: "busy" });
    const passage = [
      question.passage?.intro,
      ...(question.passage?.paragraphs ?? []),
      ...(
        question.passage?.tables ?? (question.passage?.table ? [question.passage.table] : [])
      ).map(
        (t) =>
          `${t.caption}: ${t.headers.join(" | ")} / ${t.rows.map((r) => r.join(" | ")).join(" / ")}`,
      ),
      question.passage?.figure && describeFigure(question.passage.figure),
    ]
      .filter(Boolean)
      .join("\n")
      .slice(0, 4000);
    try {
      const reply = await ask({
        data: {
          track,
          skill: question.skill.slice(0, 80),
          passage,
          prompt: (question.prompt || `Underlined portion ${question.ref ?? ""}`).slice(0, 1500),
          choices: question.choices.map((c) => c.slice(0, 400)),
          picked: picked ?? -1,
          answer: question.answer,
        },
      });
      setState(
        "error" in reply ? { status: "error", message: reply.error } : { status: "done", ...reply },
      );
    } catch {
      setState({
        status: "error",
        message: "The tutor is unavailable right now. Try again in a moment.",
      });
    }
  };

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => void run()}
        disabled={state.status === "busy"}
        className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold transition-colors hover:border-tomato hover:text-tomato disabled:opacity-50"
      >
        <Sparkles size={13} aria-hidden="true" />
        {state.status === "busy" ? "Thinking…" : "Explain my mistake (Pro)"}
      </button>
      {state.status === "error" && (
        <p className="mt-1 text-xs text-muted-foreground">{state.message}</p>
      )}
    </div>
  );
}
