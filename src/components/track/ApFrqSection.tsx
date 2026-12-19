import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles } from "lucide-react";
import type { ApFrq } from "@/lib/ap-forms";
import type { TrackPassage } from "@/lib/track-questions";
import { gradeApFreeResponse } from "@/lib/ai-coach.functions";
import { useAuth } from "@/hooks/use-auth";

function passageText(p?: TrackPassage) {
  if (!p) return "";
  const tables = p.tables ?? (p.table ? [p.table] : []);
  return [
    p.title,
    p.intro,
    ...(p.paragraphs ?? []),
    ...tables.map(
      (t) =>
        `${t.caption}: ${t.headers.join(" | ")} / ${t.rows.map((r) => r.join(" | ")).join(" / ")}`,
    ),
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 4000);
}

function Stimulus({ passage }: { passage: TrackPassage }) {
  const tables = passage.tables ?? (passage.table ? [passage.table] : []);
  return (
    <div className="mt-3 rounded-lg border border-line bg-paper/60 p-4 text-sm leading-6">
      {passage.title && <p className="font-semibold">{passage.title}</p>}
      {passage.intro && <p className="mt-1 italic text-muted-foreground">{passage.intro}</p>}
      {(passage.paragraphs ?? []).map((para, i) => (
        <p key={i} className="mt-2 whitespace-pre-line">
          {para}
        </p>
      ))}
      {tables.map((t, i) => (
        <div key={i} className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-xs">
            <caption className="mb-1 text-left font-semibold">{t.caption}</caption>
            <thead>
              <tr>
                {t.headers.map((h) => (
                  <th key={h} className="border-b border-line px-2 py-1 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className="border-b border-line/60 px-2 py-1">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

function clock(seconds: number) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * Section II: timed written answers, then the scoring guidelines. The student ticks the points
 * earned (or, with Pro, asks the AI reader), and the section reports points out of the total.
 */
export function ApFrqSection({
  questions,
  minutes,
  subject,
  onScored,
}: {
  questions: ApFrq[];
  minutes: number;
  subject: string;
  onScored: (earned: number, total: number) => void;
}) {
  const { user } = useAuth();
  const grade = useServerFn(gradeApFreeResponse);
  const [stage, setStage] = useState<"ready" | "writing" | "scoring">("ready");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  const [left, setLeft] = useState(minutes * 60);
  const [ai, setAi] = useState<
    Record<string, { busy?: boolean; error?: string; notes?: string[] }>
  >({});
  const total = useMemo(
    () => questions.reduce((s, q) => s + q.parts.reduce((t, p) => t + p.guide.length, 0), 0),
    [questions],
  );
  const earned = Object.values(ticks).filter(Boolean).length;

  useEffect(() => {
    if (stage !== "writing") return;
    const id = window.setInterval(() => setLeft((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [stage]);
  useEffect(() => {
    if (stage === "writing" && left <= 0) setStage("scoring");
  }, [stage, left]);
  useEffect(() => {
    if (stage === "scoring") onScored(earned, total);
  }, [stage, earned, total, onScored]);

  const askAi = async (q: ApFrq) => {
    setAi((m) => ({ ...m, [q.id]: { busy: true } }));
    try {
      const reply = await grade({
        data: {
          subject,
          title: q.title.slice(0, 200),
          stimulus: passageText(q.stimulus),
          parts: q.parts.map((p, i) => ({
            label: p.label.slice(0, 10),
            prompt: p.prompt.slice(0, 1500),
            guide: p.guide.slice(0, 10).map((g) => g.slice(0, 400)),
            response: (answers[`${q.id}-${i}`] ?? "").slice(0, 4000),
          })),
        },
      });
      if ("error" in reply) {
        setAi((m) => ({ ...m, [q.id]: { error: reply.error } }));
        return;
      }
      setTicks((t) => {
        const next = { ...t };
        reply.parts.forEach((p, i) =>
          p.awarded.forEach((ok, g) => (next[`${q.id}-${i}-${g}`] = ok)),
        );
        return next;
      });
      setAi((m) => ({ ...m, [q.id]: { notes: reply.parts.map((p) => p.feedback) } }));
    } catch {
      setAi((m) => ({
        ...m,
        [q.id]: { error: "The grader is unavailable right now. Try again in a moment." },
      }));
    }
  };

  if (stage === "ready")
    return (
      <div className="track-card p-6">
        <p className="text-sm text-muted-foreground">
          {questions.length} free-response questions · {minutes} min. Write your answers, then score
          them against the scoring guidelines.
        </p>
        <button
          type="button"
          onClick={() => setStage("writing")}
          className="mt-4 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper"
        >
          Start free response
        </button>
      </div>
    );

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">Section II: Free response</span>
        {stage === "writing" ? (
          <span className="font-mono" aria-live="polite">
            {clock(left)} left
          </span>
        ) : (
          <span className="font-mono">
            {earned} / {total} points
          </span>
        )}
      </div>
      {questions.map((q, n) => (
        <article key={q.id} className="track-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Question {n + 1}
            {q.part ? ` · ${q.part}` : ""} · {q.skill}
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold">{q.title}</h3>
          {q.intro && <p className="mt-2 text-sm leading-6">{q.intro}</p>}
          {q.stimulus && <Stimulus passage={q.stimulus} />}
          {q.parts.map((p, i) => {
            const key = `${q.id}-${i}`;
            return (
              <div key={key} className="mt-4">
                <p className="text-sm leading-6">
                  <span className="font-semibold">({p.label.replace(/^\((.*)\)$/, "$1")})</span> {p.prompt}
                </p>
                <textarea
                  aria-label={`Question ${n + 1} part ${p.label} answer`}
                  value={answers[key] ?? ""}
                  readOnly={stage !== "writing"}
                  onChange={(e) => setAnswers((a) => ({ ...a, [key]: e.target.value }))}
                  rows={4}
                  className="mt-2 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato"
                />
                {stage === "scoring" && (
                  <div className="mt-2 rounded-lg bg-muted/40 p-3 text-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      Scoring guidelines
                    </p>
                    {p.guide.map((g, gi) => {
                      const id = `${key}-${gi}`;
                      return (
                        <label key={id} className="mt-1.5 flex gap-2 leading-5">
                          <input
                            type="checkbox"
                            checked={Boolean(ticks[id])}
                            onChange={(e) => setTicks((t) => ({ ...t, [id]: e.target.checked }))}
                            className="mt-0.5"
                          />
                          <span>{g}</span>
                        </label>
                      );
                    })}
                    <details className="mt-2">
                      <summary className="cursor-pointer text-xs font-semibold">
                        Sample full-credit answer
                      </summary>
                      <p className="mt-1 whitespace-pre-line text-muted-foreground">{p.sample}</p>
                    </details>
                    {ai[q.id]?.notes?.[i] && (
                      <p className="mt-2 text-xs">
                        <span className="font-semibold">AI reader:</span> {ai[q.id]!.notes![i]}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {stage === "scoring" && user && (
            <div className="mt-3">
              <button
                type="button"
                disabled={ai[q.id]?.busy}
                onClick={() => void askAi(q)}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold transition-colors hover:border-tomato hover:text-tomato disabled:opacity-50"
              >
                <Sparkles size={13} aria-hidden="true" />
                {ai[q.id]?.busy ? "Scoring…" : "Score my answer with AI (Pro)"}
              </button>
              {ai[q.id]?.error && (
                <p className="mt-1 text-xs text-muted-foreground">{ai[q.id]!.error}</p>
              )}
            </div>
          )}
        </article>
      ))}
      {stage === "writing" && (
        <button
          type="button"
          onClick={() => setStage("scoring")}
          className="justify-self-start rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper"
        >
          Finish and see scoring guidelines
        </button>
      )}
    </div>
  );
}
