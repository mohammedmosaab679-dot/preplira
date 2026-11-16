import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Lightbulb, Target } from "lucide-react";
import { useStudyHistory } from "@/hooks/use-study-history";
import { weeklyBrief, trapProfile } from "@/lib/study-coach";

export function WeeklyBrief() {
  const history = useStudyHistory(),
    [now, setNow] = useState(0);
  useEffect(() => setNow(Date.now()), []);
  const week = weeklyBrief(history, now),
    traps = trapProfile(history);
  const change = week.comparable ? week.accuracy! - week.previousAccuracy! : null;
  return (
    <section className="lab-card mb-6 p-6 md:p-7" aria-labelledby="weekly-brief-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="lab-eyebrow text-tomato">Your weekly debrief</span>
          <h2 id="weekly-brief-title" className="mt-2 font-display text-2xl">
            Know it, or guess it?
          </h2>
        </div>
        <Lightbulb size={23} className="text-tomato shrink-0" />
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
        Accuracy tells part of the story. Confidence shows which answers need another look.
      </p>
      <div className="my-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          ["Questions · last 7 days", week.items.length],
          ["Practice accuracy", week.accuracy === null ? "—" : `${week.accuracy}%`],
          ["Confident mistakes", week.confidentMistakes.length],
          ["Correct guesses", week.correctGuesses.length],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-ink/3 p-4">
            <span className="text-[11px] text-muted-foreground">{label}</span>
            <strong className="mt-2 block font-display text-3xl">{value}</strong>
          </div>
        ))}
      </div>
      <p className="text-xs leading-6 text-muted-foreground">
        {change !== null
          ? `${change >= 0 ? "+" : ""}${change} percentage points compared with the previous seven days. Different practice sets can affect the comparison.`
          : "A week-to-week comparison appears after at least eight answers in each week."}
      </p>
      {week.ids.length > 0 && (
        <Link
          to="/practice"
          search={{ view: "bank", ids: week.ids.slice(0, 12).join(",") }}
          className="lab-button mt-5"
        >
          Revisit my confident mistakes <ArrowRight size={14} />
        </Link>
      )}
      <div className="mt-6 border-t border-line pt-5">
        <div className="flex items-center gap-2">
          <Target size={16} className="text-tomato" />
          <h3 className="text-sm font-semibold">Your trap profile</h3>
        </div>
        {traps.length ? (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {traps.slice(0, 4).map((t) => (
              <div key={t.id} className="rounded-xl border border-line p-4">
                <div className="flex items-start justify-between gap-3">
                  <strong className="text-sm">{t.title}</strong>
                  <span className="shrink-0 font-mono text-xs text-tomato">
                    {t.count} miss{t.count === 1 ? "" : "es"}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">{t.tip}</p>
                <Link
                  to="/lesson/$slug"
                  params={{ slug: t.lesson }}
                  className="mt-3 inline-block text-xs font-semibold text-tomato"
                >
                  Rebuild the method →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Your first completed sessions will reveal recurring patterns. The profile uses recorded
            answers and explanation tags; it does not guess at mistakes you haven’t made.
          </p>
        )}
      </div>
    </section>
  );
}
