import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles } from "lucide-react";
import { generateExamPlan } from "@/lib/exam-ai.functions";
import { loadRecords, skillTotals, type SetRecord } from "@/lib/exam-ai/record";
import { examPlanReply, type ExamPlan } from "@/lib/exam-ai/schemas";
import { ErrorNote, ToolCard, primaryButton, quietButton, runAi, type ToolProps } from "./shared";

type Saved = { plan: ExamPlan; done: string[] };

function readSaved(key: string): Saved | null {
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? "null") as Partial<Saved> | null;
    const plan = examPlanReply.safeParse(raw?.plan);
    if (!plan.success) return null;
    return { plan: plan.data, done: Array.isArray(raw?.done) ? raw.done.map(String) : [] };
  } catch {
    return null;
  }
}

export function StudyPlan({ exam, profile, userId, onUsed }: ToolProps) {
  const build = useServerFn(generateExamPlan);
  const key = `preplira:exam-plan:${userId}:${exam}:${profile.id}`;
  const [records, setRecords] = useState<SetRecord[] | null>(null);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [days, setDays] = useState(14);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    setSaved(readSaved(key));
    void loadRecords(exam, userId).then((rows) => {
      if (active) setRecords(rows.filter((row) => row.subject === profile.id));
    });
    return () => {
      active = false;
    };
  }, [exam, key, profile.id, userId]);
  const skills = useMemo(() => skillTotals(records ?? []), [records]);

  function keep(next: Saved) {
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setError("This browser could not save the plan. Keep this page open to use it.");
    }
  }

  async function run(event: React.FormEvent) {
    event.preventDefault();
    if (busy || !skills.length) return;
    setBusy(true);
    setError("");
    const result = await runAi(
      () =>
        build({
          data: {
            exam,
            subject: profile.id,
            skills,
            missed: (records ?? [])
              .flatMap((record) => record.missed)
              .slice(0, 20)
              .map((item) => ({
                skill: item.skill,
                question: item.question.slice(0, 400),
                picked: (item.picked < 0 ? "skipped" : item.choices[item.picked]!).slice(0, 300),
                correct: item.choices[item.answer]!.slice(0, 300),
              })),
            notes,
            daysUntilTest: days,
          },
        }),
      "The plan could not be built. Try again.",
    );
    if (typeof result === "string") setError(result);
    else keep({ plan: result.plan, done: [] });
    setBusy(false);
    onUsed();
  }

  if (records === null) return <div className="track-card h-40 animate-pulse" />;
  return (
    <ToolCard
      title="Study plan"
      intro={`A day-by-day ${profile.name} plan built from your own results, for up to two weeks at a time.`}
    >
      {skills.length ? (
        <form className="grid gap-4" onSubmit={(event) => void run(event)}>
          <div className="flex flex-wrap gap-2 text-xs">
            {skills.slice(0, 6).map((item) => (
              <span key={item.skill} className="rounded-full border border-line px-3 py-1">
                {item.skill}: {item.correct}/{item.total}
              </span>
            ))}
          </div>
          <label className="text-sm font-semibold">
            Days until your exam
            <input
              className="lab-input mt-2 max-w-32"
              type="number"
              min={1}
              max={180}
              value={days}
              onChange={(event) =>
                setDays(Math.max(1, Math.min(180, Math.round(Number(event.target.value)) || 1)))
              }
            />
          </label>
          <label className="text-sm font-semibold">
            Anything to plan around? (optional)
            <textarea
              className="lab-input mt-2 min-h-20"
              maxLength={1000}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="For example: only 30 minutes on school nights"
            />
          </label>
          <button className={primaryButton} disabled={busy}>
            <Sparkles size={16} aria-hidden="true" />{" "}
            {busy ? "Building your plan…" : saved ? "Build a new plan" : "Build my plan"}
          </button>
        </form>
      ) : (
        <div>
          <p className="text-sm">
            The plan needs your results first. Finish one {profile.name} set or the quick check.
          </p>
          <Link to={`/${exam}/practice` as "/act/practice"} className={`${quietButton} mt-4`}>
            Start practicing
          </Link>
        </div>
      )}
      <ErrorNote>{error}</ErrorNote>
      {saved && (
        <div className="grid gap-5 border-t border-line pt-5 text-sm leading-6">
          <p className="font-medium">{saved.plan.summary}</p>
          {saved.plan.weakest.map((item) => (
            <div key={item.skill}>
              <h3 className="font-semibold">{item.skill}</h3>
              <p className="text-muted-foreground">{item.why}</p>
              <p>{item.fix}</p>
            </div>
          ))}
          <ol className="grid gap-3">
            {saved.plan.days.map((day) => (
              <li key={day.day} className="rounded-xl border border-line p-4">
                <h3 className="font-semibold">
                  Day {day.day}: {day.focus}
                </h3>
                <ul className="mt-2 grid gap-1">
                  {day.tasks.map((task, index) => {
                    const id = `${day.day}-${index}`;
                    const done = saved.done.includes(id);
                    return (
                      <li key={id}>
                        <label className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            className="mt-1.5"
                            checked={done}
                            onChange={() =>
                              keep({
                                ...saved,
                                done: done
                                  ? saved.done.filter((item) => item !== id)
                                  : [...saved.done, id],
                              })
                            }
                          />
                          <span className={done ? "text-muted-foreground line-through" : ""}>
                            {task}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      )}
    </ToolCard>
  );
}
