import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ALL_TESTS, TEST_SIZE } from "@/lib/question-bank";

const LEVELS = ["All", "Core", "Mixed", "Hard", "Expert"];

export function FriendCompetitions({featured=false}:{featured?:boolean}) {
  const [level, setLevel] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const list = ALL_TESTS.filter((t) => level === "All" || t.level === level);
  const shown = featured ? list.slice(0, 4) : showAll ? list : list.slice(0, 12);

  return (
    <section id="compete" className="mx-auto max-w-6xl px-6 pb-20">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Friend competitions</h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">compete</span>
      </div>
      <p className="mb-6 max-w-[60ch] text-pretty text-muted-foreground">
        Pick a test, take it, then copy the link and send it to a friend. They face the exact same {TEST_SIZE} questions —
        more correct answers wins. Equal scores split the reward; time is shown only for bragging rights. The winner gets <strong className="text-ink">up to 5 credits</strong>.
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {LEVELS.map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${level === l ? "bg-ink text-paper" : "bg-ink/5 hover:bg-ink/10"}`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((t) => (
          <Link
            key={t.id}
            to="/compete/$testId"
            params={{ testId: String(t.id) }}
            className="group rounded-2xl bg-card p-5 outline-1 -outline-offset-1 outline-ink/10 transition-transform hover:-translate-y-1"
          >
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              <span>Test {String(t.id).padStart(2, "0")}</span>
              <span className="rounded-full bg-butter/30 px-2 py-0.5 text-ink">{t.level}</span>
            </div>
            <div className="font-display text-lg font-bold leading-tight">{t.name}</div>
            <div className="mt-1 text-xs text-muted-foreground">
              {Array.from(new Set(t.questions.map((q) => q.skill))).slice(0, 3).join(" · ")}
            </div>
            <span className="mt-4 inline-block text-sm font-semibold text-tomato transition-transform group-hover:translate-x-1">
              Challenge a friend →
            </span>
          </Link>
        ))}
      </div>

      {!featured && list.length > 12 && (
        <button onClick={() => setShowAll((s) => !s)} className="mt-6 rounded-full border-2 border-ink px-5 py-2 font-semibold">
          {showAll ? "Show fewer" : `Show all ${list.length} tests`}
        </button>
      )}
      {featured && <Link to="/challenges" className="lab-button-secondary mt-6">Explore all challenge tests →</Link>}
    </section>
  );
}
