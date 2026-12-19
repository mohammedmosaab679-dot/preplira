import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { clearAttempts, readAttempts, type TrackAttempt } from "@/lib/track";

/** Progress from ACT or AP sets, kept on this browser. */
export function TrackProgress({
  track,
  startTo,
  startLabel,
}: {
  track: "act" | "ap";
  startTo: string;
  startLabel: string;
}) {
  const [attempts, setAttempts] = useState<TrackAttempt[] | null>(null);
  useEffect(() => setAttempts(readAttempts(track)), [track]);

  if (attempts === null) return <div className="track-card h-40 animate-pulse" />;

  if (!attempts.length)
    return (
      <div className="track-card track-rise p-8 text-center">
        <h2 className="font-display text-2xl font-semibold">No sets yet</h2>
        <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-6 text-muted-foreground">
          Finish a practice set and your score, time and accuracy by area will appear here.
        </p>
        <Link
          to={startTo}
          className="mt-6 inline-block rounded-full bg-tomato px-6 py-3 text-sm font-semibold text-tomato-ink"
        >
          {startLabel}
        </Link>
      </div>
    );

  const totals = attempts.reduce(
    (sum, item) => ({ correct: sum.correct + item.correct, total: sum.total + item.total }),
    { correct: 0, total: 0 },
  );
  const byArea = new Map<string, { label: string; correct: number; total: number; sets: number }>();
  for (const item of attempts) {
    const row = byArea.get(item.area) ?? { label: item.areaLabel, correct: 0, total: 0, sets: 0 };
    row.correct += item.correct;
    row.total += item.total;
    row.sets += 1;
    byArea.set(item.area, row);
  }
  const accuracy = totals.total ? Math.round((totals.correct / totals.total) * 100) : 0;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Sets finished", value: String(attempts.length) },
          { label: "Questions answered", value: String(totals.total) },
          { label: "Accuracy", value: `${accuracy}%` },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="track-card track-rise p-6"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-2 font-display text-4xl font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="track-card track-rise p-6 [animation-delay:200ms]">
        <h2 className="font-display text-xl font-semibold">Accuracy by area</h2>
        <ul className="mt-4 grid gap-4">
          {[...byArea.entries()].map(([area, row]) => {
            const pct = row.total ? Math.round((row.correct / row.total) * 100) : 0;
            return (
              <li key={area}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold">{row.label}</span>
                  <span className="font-mono text-muted-foreground">
                    {row.correct}/{row.total} · {pct}% · {row.sets}{" "}
                    {row.sets === 1 ? "set" : "sets"}
                  </span>
                </div>
                <div className="track-progress-bar mt-2" aria-hidden="true">
                  <span style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="track-card track-rise p-6 [animation-delay:260ms]">
        <h2 className="font-display text-xl font-semibold">Recent sets</h2>
        <ul className="mt-3 divide-y divide-line">
          {[...attempts]
            .reverse()
            .slice(0, 12)
            .map((item, i) => (
              <li key={item.at + i} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <span>{item.areaLabel}</span>
                <span className="font-mono text-muted-foreground">
                  {item.correct}/{item.total} · {new Date(item.at).toLocaleDateString()}
                </span>
              </li>
            ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            if (!window.confirm("Clear these results from this browser?")) return;
            clearAttempts(track);
            setAttempts([]);
          }}
          className="mt-4 text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-ink hover:underline"
        >
          Clear results
        </button>
      </div>
    </div>
  );
}
