import { useEffect, useState } from "react";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { useStudyHistory } from "@/hooks/use-study-history";
import {
  getSkillPriorities,
  lessonSlugForSkill,
  localDay,
  readLabValue,
  writeLabValue,
} from "@/lib/training";

const MATH_SKILLS = new Set([
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Problem Solving & Data Analysis",
  "Geometry and Trigonometry",
  "Geometry & Trigonometry",
]);

export function StudyPlanner() {
  const history = useStudyHistory(),
    [start, setStart] = useState(""),
    [minutes, setMinutes] = useState(15),
    [date, setDate] = useState(""),
    [checked, setChecked] = useState<string[]>([]),
    [saved, setSaved] = useState(false);
  useEffect(() => {
    setStart(localDay());
    const goal = readLabValue<{ date?: string; minutes?: number }>("sel:goal", {});
    setDate(typeof goal.date === "string" ? goal.date : "");
    setMinutes([10, 15, 20, 30, 45, 60].includes(goal.minutes ?? 0) ? goal.minutes! : 15);
    const completed = readLabValue<unknown>("sel:plan-checked", []);
    setChecked(
      Array.isArray(completed) ? completed.filter((v): v is string => typeof v === "string") : [],
    );
  }, []);
  const focus =
      getSkillPriorities(history).find((s) => s.total >= 3 && (s.correct < s.total || s.unsure > 0))
        ?.skill ?? "Standard English",
    lesson = lessonSlugForSkill(focus),
    days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(`${start || "2026-01-01"}T12:00:00`);
      d.setDate(d.getDate() + i);
      return {
        day: localDay(d),
        offset: i,
        label: start
          ? d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })
          : `Day ${i + 1}`,
      };
    });
  const tasks = (offset: number) =>
    offset === 5 && minutes >= 45
      ? [
          { label: "Rehearse one timed section", to: "/mock-exam", minutes: 35, kind: "exam" },
          { label: "Write down two methods to keep", to: "/revision", minutes: 5, kind: "reflect" },
        ]
      : offset === 6
        ? [
            {
              label: "Recall this week’s difficult questions",
              to: "/revision",
              minutes: Math.max(5, minutes - 5),
              kind: "revision",
            },
            {
              label: "Read your progress and choose next week’s focus",
              to: "/dashboard",
              minutes: 5,
              kind: "reflect",
            },
          ]
        : [
            {
              label:
                offset % 3 === 0
                  ? `Learn a method for ${focus}`
                  : "Recall before opening the explanation",
              to:
                offset % 3 === 0 && lesson
                  ? `/lesson/${lesson}`
                  : offset % 3 === 0
                    ? MATH_SKILLS.has(focus)
                      ? "/math-lab"
                      : "/learn"
                    : "/revision",
              minutes: Math.max(3, Math.floor(minutes * 0.35)),
              kind: offset % 3 === 0 ? "lesson" : "revision",
            },
            {
              label: `Train ${focus} with a focused set`,
              to: `/practice?focus=${encodeURIComponent(focus)}`,
              minutes: Math.max(5, Math.ceil(minutes * 0.65)),
              kind: "training",
            },
          ];
  const isDone = (day: string, kind: string, id: string) =>
    checked.includes(id) ||
    (kind === "training" &&
      history.some((a) => localDay(new Date(a.at)) === day && a.source === "Daily training")) ||
    (kind === "exam" &&
      history.some((a) => localDay(new Date(a.at)) === day && a.source.includes("mock")));
  const total = days.reduce((n, d) => n + tasks(d.offset).length, 0),
    complete = days.reduce(
      (n, d) => n + tasks(d.offset).filter((t, i) => isDone(d.day, t.kind, `${d.day}:${i}`)).length,
      0,
    );
  return (
    <section className="mb-9">
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="rounded-2xl bg-ink p-7 text-paper">
          <h2 className="mt-3 font-display text-3xl">Seven days. A useful rhythm.</h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-paper/65">
            Your recent answers put <strong className="font-semibold text-paper">{focus}</strong>{" "}
            first. Short recall sessions and fresh practice share the week. Completed training and
            mock exams check themselves off.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="font-mono text-sm">
              {complete}/{total} tasks
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper/15">
              <div className="h-full bg-butter" style={{ width: `${(complete / total) * 100}%` }} />
            </div>
          </div>
        </div>
        <div className="lab-card p-6">
          <label className="block text-xs font-semibold">
            My exam date
            <input
              type="date"
              aria-label="Study plan exam date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setSaved(false);
              }}
              className="lab-input mt-2"
            />
          </label>
          <label className="mt-4 block text-xs font-semibold">
            Daily study budget
            <select
              aria-label="Study plan daily minutes"
              className="lab-input mt-2"
              value={minutes}
              onChange={(e) => {
                setMinutes(Number(e.target.value));
                setSaved(false);
              }}
            >
              {[10, 15, 20, 30, 45, 60].map((n) => (
                <option key={n} value={n}>
                  {n} minutes
                </option>
              ))}
            </select>
          </label>
          <button
            className="mt-4 text-xs font-semibold text-tomato"
            onClick={() => {
              setSaved(writeLabValue("sel:goal", { date, minutes }));
            }}
          >
            {saved ? "✓ Rhythm saved" : "Save my study rhythm →"}
          </button>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            A practice module needs an uninterrupted 32–35 minutes. The plan includes one when your
            budget allows it.
          </p>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        {days.map((d) => (
          <article key={d.day} className={`lab-plan-day ${d.offset === 0 ? "is-today" : ""}`}>
            <div>
              <span className="lab-eyebrow text-tomato">
                {d.offset === 0 ? "Today" : `Day ${d.offset + 1}`}
              </span>
              <h3 className="mt-2 font-display text-xl">{d.label}</h3>
            </div>
            <div className="space-y-2">
              {tasks(d.offset).map((task, i) => {
                const id = `${d.day}:${i}`,
                  done = isDone(d.day, task.kind, id);
                return (
                  <div
                    key={id}
                    className="flex flex-wrap items-center gap-3 rounded-xl bg-paper px-4 py-3"
                  >
                    <label className="flex min-w-0 flex-1 items-start gap-3 text-sm">
                      <input
                        aria-label={`Complete ${task.label} on ${d.label}`}
                        type="checkbox"
                        checked={done}
                        onChange={() => {
                          const next = checked.includes(id)
                            ? checked.filter((key) => key !== id)
                            : [...checked, id];
                          setChecked(next);
                          writeLabValue("sel:plan-checked", next);
                        }}
                        className="mt-1 accent-[var(--moss)]"
                      />
                      <span className={done ? "text-muted-foreground line-through" : ""}>
                        {task.label}
                      </span>
                    </label>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                      <Clock3 size={11} />
                      {task.minutes} min
                    </span>
                    <a
                      href={task.to}
                      className="flex items-center gap-1 text-xs font-semibold text-tomato"
                    >
                      Open
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">
        This week adapts to your observed skills and time budget. It does not estimate an official
        SAT score. Check off reading and reflection tasks after you finish them.
      </p>
    </section>
  );
}
