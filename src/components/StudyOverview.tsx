import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStudyHistory } from "@/hooks/use-study-history";
import { summarizeHistory, skillPath } from "@/lib/study-history";
import { ArrowUpRight, Target, Check, CalendarDays, BookOpen, Clock3 } from "lucide-react";
export function StudyOverview() {
  const history = useStudyHistory(),
    summary = summarizeHistory(history);
  const [date, setDate] = useState(""),
    [minutes, setMinutes] = useState(15),
    [saved, setSaved] = useState(false);
  useEffect(() => {
    try {
      const goal = JSON.parse(localStorage.getItem("sel:goal") ?? "{}");
      setDate(goal.date ?? "");
      setMinutes(goal.minutes ?? 15);
    } catch {}
  }, []);
  // A skill is only called weak after at least three answers, so one miss is not a verdict.
  const weak = summary.skills.find((skill) => skill.total >= 3 && skill.correct < skill.total),
    started = history.length > 0,
    dayCount = new Set(history.map((a) => a.at.slice(0, 10))).size;
  const days = date
    ? Math.max(0, Math.ceil((new Date(`${date}T00:00:00`).getTime() - Date.now()) / 86400000))
    : null;
  return (
    <>
      <div className="mb-6 grid gap-5 lg:grid-cols-[1.65fr_1fr]">
        <section className="relative overflow-hidden rounded-2xl bg-ink p-7 text-paper md:p-8">
          <div className="absolute -right-12 -top-12 size-52 rounded-full border border-paper/10" />
          <div className="absolute -right-3 -top-3 size-34 rounded-full border border-paper/10" />
          <h2 className="relative mt-3 max-w-lg font-display text-3xl leading-tight">
            {weak
              ? `Make ${weak.skill.toLowerCase()} your next breakthrough.`
              : started
                ? "Keep going. A few more answers will show where to focus."
                : "Start small. Build something lasting."}
          </h2>
          <p className="relative mt-3 max-w-lg text-sm leading-7 text-paper/60">
            {weak
              ? `You answered ${weak.correct} of ${weak.total} ${weak.skill.toLowerCase()} questions correctly. Start with a focused drill, then review the answers you missed.`
              : started
                ? "We need at least three answers in a skill before calling it a weak spot. Another short session will make the picture clearer."
                : "Start a short guided session. Mark when you are guessing, then use your results to choose the next useful skill."}
          </p>
          <div className="relative mt-6 flex flex-wrap items-center gap-4">
            {weak ? (
              <Link
                to="/practice"
                search={{ focus: weak.skill }}
                className="inline-flex items-center gap-2 rounded-full bg-butter px-5 py-3 text-sm font-semibold text-ink"
              >
                Continue your next session
                <ArrowUpRight size={16} />
              </Link>
            ) : (
              <Link
                to="/training"
                className="inline-flex items-center gap-2 rounded-full bg-butter px-5 py-3 text-sm font-semibold text-ink"
              >
                {started ? "Continue your next session" : "Start my first training"}
                <ArrowUpRight size={16} />
              </Link>
            )}
            <span className="flex items-center gap-2 text-xs text-paper/60">
              <Clock3 size={13} />
              10–15 minutes
            </span>
          </div>
        </section>
        <section className="lab-card p-6">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Target size={16} className="text-tomato" />
            Your study rhythm
          </div>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            Set a date and a daily time budget. Keep the plan realistic.
          </p>
          <label className="mt-4 block text-xs font-semibold">
            Target exam date
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setSaved(false);
              }}
              className="lab-input mt-2"
            />
          </label>
          <label className="mt-3 block text-xs font-semibold">
            Minutes per day
            <select
              value={minutes}
              onChange={(e) => {
                setMinutes(Number(e.target.value));
                setSaved(false);
              }}
              className="lab-input mt-2"
            >
              {[10, 15, 20, 30, 45, 60].map((n) => (
                <option key={n} value={n}>
                  {n} minutes
                </option>
              ))}
            </select>
          </label>
          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              onClick={() => {
                try {
                  localStorage.setItem("sel:goal", JSON.stringify({ date, minutes }));
                  setSaved(true);
                } catch {}
              }}
              className="text-xs font-semibold text-tomato"
            >
              {saved ? "✓ Goal saved" : "Save my goal →"}
            </button>
            {days !== null && (
              <span className="font-mono text-[11px] text-muted-foreground">{days} days to go</span>
            )}
          </div>
        </section>
      </div>
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Sessions completed", history.length],
          ["Questions reviewed", summary.count],
          ["Practice accuracy", summary.accuracy === null ? "—" : `${summary.accuracy}%`],
          ["Active study days", dayCount],
        ].map(([name, value]) => (
          <div key={String(name)} className="lab-card px-5 py-4">
            <span className="lab-eyebrow text-muted-foreground">{name}</span>
            <div className="mt-2 font-display text-3xl">{value}</div>
          </div>
        ))}
      </div>
      <div className="mb-6 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <section className="lab-card p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl">Your skill map</h2>
            <span className="lab-eyebrow text-muted-foreground">Observed accuracy</span>
          </div>
          {summary.skills.length ? (
            <div className="mt-6 space-y-5">
              {summary.skills.slice(0, 7).map((s, i) => (
                <div key={s.skill}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <Link
                      to="/practice"
                      search={{ focus: s.skill }}
                      className="font-semibold hover:text-tomato"
                    >
                      {s.skill} <ArrowUpRight size={12} className="inline" />
                    </Link>
                    <span className="font-mono text-xs">
                      {s.accuracy}% <span className="text-muted-foreground">· {s.total}Q</span>
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-ink/5">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${i === 0 ? "bg-tomato" : "bg-moss"}`}
                      style={{ width: `${s.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-xl bg-butter/15 p-6">
              <BookOpen size={24} className="text-tomato" />
              <h3 className="mt-3 font-semibold">Your answers make the map.</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Complete a practice session and we’ll show strengths, weak spots, and the next place
                to focus.
              </p>
              <Link to="/practice" className="mt-4 inline-block text-sm font-semibold text-tomato">
                Choose a practice set →
              </Link>
            </div>
          )}
        </section>
        <section className="lab-card p-6">
          <h2 className="font-display text-2xl">Recent sessions</h2>
          {history.length ? (
            <div className="mt-4">
              {history.slice(0, 5).map((a) => (
                <Link
                  key={a.id}
                  to="/revision"
                  className="flex items-center justify-between gap-3 border-b border-line py-4"
                >
                  <span>
                    <strong className="block text-sm">{a.source}</strong>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {new Date(a.at).toLocaleDateString()} · {a.items.length} questions
                    </span>
                  </span>
                  <span className="font-mono text-xs text-moss">
                    {Math.round(
                      (100 * a.items.filter((q) => q.ok).length) / Math.max(1, a.items.length),
                    )}
                    %
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Your first session belongs here. Start a diagnostic or skill drill and come back to
              see what you learned.
            </p>
          )}
          <Link
            to="/revision"
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-tomato"
          >
            Open your review queue
            <ArrowUpRight size={13} />
          </Link>
        </section>
      </div>
    </>
  );
}
