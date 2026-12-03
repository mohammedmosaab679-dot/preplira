import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { generateReviewPlan, type ReviewPlan } from "@/lib/ai-coach.functions";
import { AiUsageMeter } from "@/components/AiUsageMeter";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { PageShell, LoginGate } from "@/components/PageShell";
import { useAuth } from "@/hooks/use-auth";
import { loadResults, type SavedResult } from "@/lib/last-results";
import { StudyPlanner } from "@/components/StudyPlanner";
import { takeQuestionHandoff } from "@/lib/question-assistant";
import { SKILLS } from "@/lib/question-bank";

export const Route = createFileRoute("/review-plan")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard", search: { view: "plan", ai: true }, hash: "ai-study-plan" });
  },
  head: () => ({
    meta: [
      { title: "AI review plan for SAT Reading & Writing · Preplira" },
      {
        name: "description",
        content:
          "Turn your practice-test answers into a personalized day-by-day review plan for your weakest SAT R&W skills.",
      },
      { property: "og:title", content: "Personalized AI SAT R&W review plan" },
      {
        property: "og:description",
        content: "Your weakest Reading & Writing skills, diagnosed, with a day-by-day plan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReviewPlanPage,
});

export function ReviewPlanPage({
  embedded = false,
  showAi = false,
}: { embedded?: boolean; showAi?: boolean } = {}) {
  const { user, loading } = useAuth();
  const gen = useServerFn(generateReviewPlan);
  const [saved, setSaved] = useState<SavedResult | null>(null);
  const [struggles, setStruggles] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [assistantFocus, setAssistantFocus] = useState<{
    user: string;
    skill: string;
    takeaway: string;
  }>();
  const [days, setDays] = useState(14);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [plan, setPlan] = useState<ReviewPlan | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let cancelled = false;
    void loadResults().then((result) => {
      if (!cancelled) setSaved(result);
    });
    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    if (!user?.id || !showAi) return;
    const focus = takeQuestionHandoff(user.id, "plan");
    if (focus) setAssistantFocus({ user: user.id, skill: focus.skill, takeaway: focus.takeaway });
  }, [showAi, user?.id]);
  const focus = assistantFocus?.user === user?.id ? assistantFocus : undefined;

  async function build() {
    setBusy(true);
    setError("");
    const items = saved?.items ?? [];
    const skillNames = Array.from(
      new Set([...(focus ? [focus.skill] : []), ...struggles, ...items.map((i) => i.skill)]),
    );
    const skills = skillNames.slice(0, 12).map((s) => {
      const rs = items.filter((i) => i.skill === s);
      return rs.length
        ? { skill: s, correct: rs.filter((i) => i.ok).length, total: rs.length }
        : { skill: s, correct: 0, total: 1 };
    });
    try {
      const res = await gen({
        data: {
          skills,
          missed: items.filter((i) => !i.ok).slice(0, 30),
          notes: [
            focus ? "Prioritize practice on " + focus.skill + ". " + focus.takeaway : "",
            notes,
          ]
            .filter(Boolean)
            .join("\n")
            .slice(0, 1000),
          daysUntilTest: days,
        },
      });
      if ("error" in res) setError(res.error);
      else {
        setPlan(res.plan);
        setChecked({});
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell
      embedded={embedded}
      kicker="Your study rhythm"
      title="Give your effort a direction."
      intro="Build a manageable week from your actual answers and daily time budget. Open each task, do the work, and keep your learning moving."
    >
      <StudyPlanner />
      <details id="ai-study-plan" key={String(showAi)} open={showAi} className="lab-card p-6">
        <summary className="cursor-pointer font-display text-2xl">Add an AI coaching plan</summary>
        <div className="mt-5">
          {loading ? null : !user ? (
            <LoginGate what="get your AI review plan" returnTo="/review-plan" />
          ) : (
            <ProFeatureGate
              title="Your personalized AI coaching plan is included in Pro."
              description="Get a weekly study plan built from your own results, showing which skills to practice first and how much time to give each. The AI Chatbot stays free every month."
            >
              <div className="grid gap-6">
                <div className="mb-4 flex justify-end">
                  <AiUsageMeter refreshKey={busy} />
                </div>
                {focus && (
                  <div className="rounded-xl border border-line p-4 text-sm">
                    <strong>Focus from Question Assistant</strong>
                    <p className="mt-1">
                      {focus.skill} · {focus.takeaway}
                    </p>
                    <button
                      type="button"
                      className="mt-2 underline"
                      onClick={() => setAssistantFocus(undefined)}
                    >
                      Remove this focus
                    </button>
                  </div>
                )}
                <div className="grid gap-4 rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10">
                  {saved ? (
                    <p className="text-sm">
                      Using your latest <b>{saved.source}</b>:{" "}
                      {saved.items.filter((i) => i.ok).length}/{saved.items.length} correct.
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No saved test yet — take the{" "}
                      <Link to="/diagnostic" className="underline">
                        diagnostic
                      </Link>{" "}
                      or{" "}
                      <Link to="/full-test" className="underline">
                        timed test
                      </Link>
                      , or tick what you struggle with below.
                    </p>
                  )}
                  <div>
                    <div className="mb-2 text-sm font-semibold">
                      Also struggled with (e.g. on Bluebook or school SAT):
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SKILLS.map((s) => (
                        <button
                          key={s}
                          onClick={() =>
                            setStruggles((x) =>
                              x.includes(s) ? x.filter((y) => y !== s) : [...x, s],
                            )
                          }
                          className={`rounded-full px-3 py-1.5 text-sm ${struggles.includes(s) ? "bg-tomato text-tomato-ink" : "bg-ink/5"}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    maxLength={1000}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Anything else? e.g. I run out of time on long passages"
                    className="rounded-xl border-2 border-line bg-paper p-3 text-sm"
                  />
                  <label className="flex items-center gap-3 text-sm font-semibold">
                    Days until my test
                    <input
                      type="number"
                      min={1}
                      max={180}
                      value={days}
                      onChange={(e) =>
                        setDays(Math.max(1, Math.min(180, Number(e.target.value) || 1)))
                      }
                      className="w-20 rounded-lg border-2 border-line bg-paper p-1.5"
                    />
                  </label>
                  <button
                    onClick={build}
                    disabled={busy || (!saved && struggles.length === 0)}
                    className="justify-self-start rounded-full bg-tomato px-6 py-2.5 font-semibold text-tomato-ink disabled:opacity-50"
                  >
                    {busy ? "Building your plan…" : "Generate my plan"}
                  </button>
                  {error && (
                    <p className="rounded-lg bg-tomato/10 px-3 py-2 text-sm text-tomato">{error}</p>
                  )}
                </div>

                {plan && (
                  <>
                    <div className="rounded-2xl bg-butter/25 p-6">
                      <p className="text-pretty">{plan.summary}</p>
                    </div>
                    <div className="grid gap-3 md:grid-cols-3">
                      {plan.weakest.map((w) => (
                        <div
                          key={w.skill}
                          className="rounded-2xl bg-card p-5 outline-1 -outline-offset-1 outline-ink/10"
                        >
                          <div className="font-display text-lg font-bold text-tomato">
                            {w.skill}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{w.why}</p>
                          <p className="mt-2 text-sm font-semibold">{w.fix}</p>
                        </div>
                      ))}
                    </div>
                    <div className="grid gap-3">
                      {plan.days.map((d) => (
                        <div
                          key={d.day}
                          className="rounded-2xl bg-card p-5 outline-1 -outline-offset-1 outline-ink/10"
                        >
                          <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-moss">
                            Day {d.day} · {d.focus}
                          </div>
                          {d.tasks.map((t, k) => {
                            const id = `${d.day}-${k}`;
                            return (
                              <label key={id} className="flex items-start gap-2 py-1 text-sm">
                                <input
                                  type="checkbox"
                                  checked={!!checked[id]}
                                  onChange={() => setChecked((c) => ({ ...c, [id]: !c[id] }))}
                                  className="mt-1"
                                />
                                <span
                                  className={
                                    checked[id] ? "text-muted-foreground line-through" : ""
                                  }
                                >
                                  {t}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </ProFeatureGate>
          )}
        </div>
      </details>
    </PageShell>
  );
}
