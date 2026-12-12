import { useEffect, useState } from "react";
import { Download, Flame, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useStudyHistory } from "@/hooks/use-study-history";
import { useReviewProgress } from "@/hooks/use-lab-state";
import { localDay, revisionQueue, studyStreak } from "@/lib/training";

function csvCell(value: unknown) {
  let text = String(value ?? "");
  if (/^[=+@-]/.test(text)) text = "'" + text;
  return `"${text.replaceAll('"', '""')}"`;
}
export function LearningInsights() {
  const history = useStudyHistory(),
    { progress } = useReviewProgress(),
    [today, setToday] = useState("");
  useEffect(() => setToday(localDay()), []);
  const days = Array.from({ length: 42 }, (_, i) => {
      const d = new Date(`${today || "2026-01-01"}T12:00:00`);
      d.setDate(d.getDate() - 41 + i);
      const key = localDay(d),
        items = history
          .filter((a) => localDay(new Date(a.at)) === key)
          .flatMap((a) => a.items)
          .filter((item) => item.picked !== "(skipped)");
      return { key, count: items.length, date: d };
    }),
    recent = history.slice(0, 7).reverse(),
    guesses = history
      .flatMap((a) => a.items)
      .filter((q) => q.confidence === "unsure" || q.confidence === "guessed").length,
    due = revisionQueue(history, progress).filter((q) => q.due).length;
  const active = days.filter((d) => d.count).length,
    points = recent
      .map(
        (a, i) =>
          `${recent.length === 1 ? 150 : 18 + (i * 264) / (recent.length - 1)},${82 - (a.items.filter((q) => q.ok).length / Math.max(1, a.items.length)) * 64}`,
      )
      .join(" ");
  function exportHistory() {
    const rows = [
      [
        "Date",
        "Session",
        "Skill",
        "Question",
        "Your answer",
        "Correct answer",
        "Correct",
        "Confidence",
        "Seconds",
      ],
      ...history.flatMap((a) =>
        a.items.map((q) => [
          a.at,
          a.source,
          q.skill,
          q.detail?.question ?? q.question,
          q.picked,
          q.correct,
          q.ok ? "Yes" : "No",
          q.confidence ?? "Not recorded",
          q.seconds ?? "",
        ]),
      ),
    ];
    const blob = new Blob(["\ufeff" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob),
      link = document.createElement("a");
    link.href = url;
    link.download = `sat-english-lab-progress-${today}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <section className="mb-6 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
      <div className="lab-card p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl">Show up. See it add up.</h2>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-tomato">
            <Flame size={15} />
            {studyStreak(history)} day streak
          </span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {active} active days in the last six weeks · intensity = questions answered
        </p>
        <div
          className="lab-activity-grid"
          role="img"
          aria-label={`Study activity over 42 days: ${active} active days`}
        >
          {days.map((d) => (
            <span
              key={d.key}
              title={`${d.date.toLocaleDateString()}: ${d.count} questions`}
              aria-label={`${d.key}: ${d.count} questions`}
              className={`lab-activity-cell level-${d.count === 0 ? 0 : d.count < 6 ? 1 : d.count < 15 ? 2 : d.count < 30 ? 3 : 4}`}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Six weeks ago</span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((n) => (
              <i key={n} className={`lab-activity-cell level-${n}`} />
            ))}
            <span>More</span>
          </div>
          <span>Today</span>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <span className="text-xs text-muted-foreground">
            Every session contributes to your record.
          </span>
          <button
            className="flex items-center gap-2 text-xs font-semibold text-tomato disabled:opacity-40"
            disabled={!history.length}
            onClick={exportHistory}
          >
            <Download size={14} />
            Export my progress
          </button>
        </div>
      </div>
      <div className="lab-card p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl">Accuracy & confidence</h2>
          <span className="lab-eyebrow text-muted-foreground">Last 7 sessions</span>
        </div>
        <p className="mt-2 text-xs leading-6 text-muted-foreground">
          Accuracy across different practice sets; no scaled-score estimate.
        </p>
        {recent.length ? (
          <>
            <svg
              viewBox="0 0 300 100"
              className="mt-4 h-24 w-full"
              role="img"
              aria-label={`Practice accuracy by session: ${recent.map((a) => Math.round((a.items.filter((q) => q.ok).length / Math.max(1, a.items.length)) * 100) + " percent").join(", ")}`}
            >
              <line x1="18" x2="282" y1="82" y2="82" stroke="var(--line)" />
              <line x1="18" x2="282" y1="18" y2="18" stroke="var(--line)" strokeDasharray="3 5" />
              <polyline
                points={points}
                fill="none"
                stroke="var(--moss)"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {points.split(" ").map((point, i) => {
                const [x, y] = point.split(",");
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="var(--paper)"
                    stroke="var(--moss)"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>
            <div className="mb-4 flex justify-between text-[11px] text-muted-foreground">
              <span>Earlier session</span>
              <span>Latest session</span>
            </div>
          </>
        ) : (
          <p className="my-6 text-sm leading-7 text-muted-foreground">
            Your first session starts the trend. We’ll show the record your actual answers create.
          </p>
        )}
        <div className="grid grid-cols-2 gap-3">
          <span className="rounded-xl bg-butter/20 p-4">
            <strong className="font-display text-2xl">{guesses}</strong>
            <span className="mt-1 block text-xs text-muted-foreground">
              Uncertain answers recorded
            </span>
          </span>
          <span className="rounded-xl bg-moss/10 p-4">
            <strong className="font-display text-2xl">{due}</strong>
            <span className="mt-1 block text-xs text-muted-foreground">
              Questions due for recall
            </span>
          </span>
        </div>
        <Link
          to="/revision"
          className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-tomato"
        >
          Make the next session count
          <ArrowRight size={13} />
        </Link>
      </div>
    </section>
  );
}
