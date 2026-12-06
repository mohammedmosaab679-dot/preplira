import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Target } from "lucide-react";
import { ProFeatureGate } from "./ProFeatureGate";
import { estimateSat } from "@/lib/sat-estimate";
import { readHistory, type StudyAttempt } from "@/lib/study-history";
import { scoreBoostPlan, type ScoreBoostGoal } from "@/lib/score-boost";

const key = (userId?: string) => `preplira:score-boost:${userId ?? "guest"}`;

function readGoal(userId?: string): ScoreBoostGoal | null {
  try {
    const value = JSON.parse(localStorage.getItem(key(userId)) ?? "null") as ScoreBoostGoal | null;
    return value && typeof value.target === "number" && typeof value.date === "string"
      ? value
      : null;
  } catch {
    return null;
  }
}

/** Pro: a target score and test date, the gap from today's estimate, and the skills to fix first. */
export function ScoreBoost({ userId }: { userId?: string | undefined }) {
  return (
    <section
      id="score-boost"
      className="lab-card mt-7 scroll-mt-28 p-6"
      aria-labelledby="score-boost-title"
    >
      <div className="flex items-center gap-3">
        <Target size={18} className="text-tomato" aria-hidden="true" />
        <h2 id="score-boost-title" className="font-display text-2xl">
          Score Boost
        </h2>
        <span className="text-xs font-semibold text-tomato">Pro</span>
      </div>
      <p className="mt-2 text-sm leading-7 text-muted-foreground">
        Set your target and test date. Preplira compares them with your current estimate and picks
        the skills costing you the most points. Estimates are a guide, not a promise.
      </p>
      <ProFeatureGate
        title="Your road to your target score."
        description="Pro turns your target score and test date into a weekly goal and the three skills to fix first, from your own results."
      >
        <Planner userId={userId} />
      </ProFeatureGate>
    </section>
  );
}

function Planner({ userId }: { userId?: string | undefined }) {
  const [goal, setGoal] = useState<ScoreBoostGoal | null>(null);
  const [history, setHistory] = useState<StudyAttempt[]>([]);
  const [target, setTarget] = useState("1400");
  const [date, setDate] = useState("");

  useEffect(() => {
    const saved = readGoal(userId);
    setGoal(saved);
    if (saved) {
      setTarget(String(saved.target));
      setDate(saved.date);
    }
    setHistory(readHistory(userId));
  }, [userId]);

  const estimate = useMemo(() => estimateSat(history), [history]);
  const plan = goal ? scoreBoostPlan(goal, estimate, history, Date.now()) : null;

  function save(event: React.FormEvent) {
    event.preventDefault();
    const value = Math.round(Number(target) / 10) * 10;
    if (!(value >= 400 && value <= 1600) || !date) return;
    const next = { target: value, date };
    try {
      localStorage.setItem(key(userId), JSON.stringify(next));
    } catch {
      // Private browsing: the goal lasts for this visit only.
    }
    setGoal(next);
  }

  return (
    <div className="mt-4">
      <form className="flex flex-wrap items-end gap-3" onSubmit={save}>
        <label className="text-sm">
          Target score
          <input
            className="lab-input mt-1 w-28"
            type="number"
            min={400}
            max={1600}
            step={10}
            value={target}
            onChange={(event) => setTarget(event.target.value)}
          />
        </label>
        <label className="text-sm">
          Test date
          <input
            className="lab-input mt-1"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>
        <button className="lab-button">{goal ? "Update" : "Set my goal"}</button>
      </form>
      {plan && (
        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1.3fr]">
          <div className="rounded-2xl border border-line p-4 text-sm">
            <p>
              Current estimate: <strong>{plan.current ?? "not enough data yet"}</strong>
              {plan.current === null && " (take a practice test to get one)"}
            </p>
            <p className="mt-1">
              Target: <strong>{plan.target}</strong>
              {plan.gap !== null && plan.gap > 0 && <> · {plan.gap} points to go</>}
              {plan.gap !== null && plan.gap <= 0 && <> · you are at your target, keep it steady</>}
            </p>
            <p className="mt-1">
              {plan.days > 0 ? `${plan.days} days to test day` : "Your test date has passed"}
              {plan.perWeek !== null && plan.perWeek > 0 && (
                <> · about {plan.perWeek} points a week</>
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-line p-4">
            <h3 className="text-sm font-semibold">Fix these first</h3>
            {plan.skills.length ? (
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
                {plan.skills.map((skill) => (
                  <li key={skill.skill}>
                    {skill.skill}{" "}
                    <span className="text-muted-foreground">
                      · {skill.correct}/{skill.total} right
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                Answer a few more questions and your weakest skills will show here.
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold">
              <Link to="/practice" className="text-tomato">
                Practise these skills →
              </Link>
              {plan.hardModule && (
                <Link to="/mock-exam" hash="module-two">
                  Train on the hard Module 2 →
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
