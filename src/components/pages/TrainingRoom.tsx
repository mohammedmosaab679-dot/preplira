import { useAuth } from "@/hooks/use-auth";
import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Check, Clock3, Target } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { DrillPlayer, DrillReport } from "@/components/DrillPlayer";
import { ChallengeDrill } from "@/components/ChallengeDrill";
import { useStudyHistory } from "@/hooks/use-study-history";
import { ALL_EXAM_QUESTIONS, type ExamQuestion } from "@/lib/exam-bank";
import {
  buildDailyDrill,
  isMathSkillName,
  OFFICIAL_RW_SKILLS,
  lessonSlugForSkill,
  localDay,
  readLabValue,
  saveDrill,
  studyStreak,
  type DrillAnswer,
} from "@/lib/training";
import { getLesson } from "@/lib/lessons";

export function TrainingRoom({
  embedded = false,
  initialFocus,
}: { embedded?: boolean; initialFocus?: string | undefined } = {}) {
  const { user } = useAuth();
  const history = useStudyHistory(),
    [day, setDay] = useState(""),
    [focus, setFocus] = useState(initialFocus || "Auto"),
    [practicePool, setPracticePool] = useState<readonly ExamQuestion[]>([]),
    [count, setCount] = useState(8),
    [timed, setTimed] = useState(false),
    [challenge, setChallenge] = useState<"time-bank" | "confidence" | "">(""),
    [run, setRun] = useState(false),
    [result, setResult] = useState<DrillAnswer[] | null>(null),
    [questions, setQuestions] = useState<ReturnType<typeof buildDailyDrill>["questions"]>([]);
  useEffect(() => {
    setDay(localDay());
    const goal = readLabValue<{ minutes?: number }>("sel:goal", {});
    setCount(goal.minutes && goal.minutes <= 10 ? 5 : goal.minutes && goal.minutes >= 20 ? 12 : 8);
  }, []);
  const mission = useMemo(
      () => buildDailyDrill(history, day, focus, count, practicePool),
      [history, day, focus, count, practicePool],
    ),
    lesson = getLesson(lessonSlugForSkill(mission.skill) ?? ""),
    mathFocus = isMathSkillName(mission.skill),
    done = history.some((a) => a.source === "Daily training" && localDay(new Date(a.at)) === day),
    skills = [
      ...new Set([
        ...OFFICIAL_RW_SKILLS,
        ...ALL_EXAM_QUESTIONS.map((q) => q.skill),
        ...(initialFocus ? [initialFocus] : []),
      ]),
    ];
  // Official English skill names ("Inferences") live in the practice bank; load it only then.
  useEffect(() => {
    if (focus === "Auto" || ALL_EXAM_QUESTIONS.some((q) => q.skill === focus)) return;
    let live = true;
    void import("@/lib/practice-bank").then(({ subjectPracticeBank }) => {
      if (live)
        setPracticePool(subjectPracticeBank(isMathSkillName(focus) ? "math" : "rw").questions);
    });
    return () => {
      live = false;
    };
  }, [focus]);
  const start = () => {
    setQuestions(mission.questions);
    setRun(true);
  };
  return (
    <PageShell
      embedded={embedded}
      kicker="Your Training Room"
      title="Know what to do next."
      intro="A focused session built from your recent answers. Learn one method, apply it to fresh questions, then revisit anything that felt uncertain."
    >
      {run && challenge ? (
        <ChallengeDrill
          questions={questions}
          mode={challenge}
          onExit={() => setRun(false)}
          onFinish={(answers) => {
            saveDrill(
              challenge === "time-bank" ? "Time-bank training" : "Confidence practice",
              questions,
              answers,
              undefined,
              user?.id,
            );
            setResult(answers);
            setRun(false);
          }}
        />
      ) : run ? (
        <DrillPlayer
          questions={questions}
          title={`${mission.skill} · Daily training`}
          timed={timed}
          onExit={() => setRun(false)}
          onFinish={(answers) => {
            saveDrill("Daily training", questions, answers, undefined, user?.id);
            setResult(answers);
            setRun(false);
          }}
        />
      ) : result ? (
        <DrillReport
          questions={questions}
          answers={result}
          title="Daily training"
          onRetry={() => setResult(null)}
        />
      ) : (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-moss" />
              {day
                ? new Date(`${day}T12:00:00`).toLocaleDateString(undefined, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })
                : "Your next session"}
            </span>
            <span>
              {studyStreak(history)} day study streak{done ? " · Today’s training completed" : ""}
            </span>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <section className="lab-training-mission">
              <div className="flex items-center justify-between gap-4">
                <span className="lab-eyebrow text-butter">Today’s focus</span>
                {done && (
                  <span className="flex items-center gap-2 text-xs text-butter">
                    <Check size={14} />
                    Mission complete
                  </span>
                )}
              </div>
              <h2 className="mt-6 max-w-xl font-display text-4xl leading-tight md:text-5xl">
                {mission.skill}.<br />
                <span className="text-butter">Make the pattern yours.</span>
              </h2>
              <p className="relative mt-5 max-w-lg text-sm leading-8 text-paper/65">
                {mission.observed
                  ? `Across your recent sessions, ${mission.observed.correct} of ${mission.observed.total} answers in this skill were correct. This drill gives the skill more attention while keeping other patterns fresh.`
                  : focus !== "Auto"
                    ? `This set practises ${mission.skill}. After a few answers, Preplira will also show how this skill is going.`
                    : "Begin with a clear grammar foundation. After your first sessions, the focus will adapt to the skills your answers show need more work."}
              </p>
              <div className="relative mt-8 flex flex-wrap items-center gap-4">
                <button className="lab-button bg-butter text-ink" onClick={start}>
                  {done ? "Train another set" : "Start today’s training"}
                  <ArrowRight size={16} />
                </button>
                <span className="flex items-center gap-2 text-xs text-paper/60">
                  <Clock3 size={14} />
                  {mission.questions.length} questions · {timed ? "timed" : "with explanations"}
                </span>
              </div>
            </section>
            <aside className="lab-card p-6">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Target size={17} className="text-tomato" />
                Make the session fit
              </div>
              <label className="mt-6 block text-xs font-semibold">
                Focus
                <select
                  aria-label="Training focus"
                  className="lab-input mt-2"
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                >
                  <option value="Auto">Choose from my results</option>
                  {skills.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <div className="mt-5">
                <span className="text-xs font-semibold">Session size</span>
                <div className="mt-2 flex gap-2">
                  {[5, 8, 12].map((n) => (
                    <button
                      key={n}
                      onClick={() => setCount(n)}
                      aria-pressed={count === n}
                      className={`rounded-full px-4 py-2 text-xs font-semibold ${count === n ? "bg-ink text-paper" : "border border-line"}`}
                    >
                      {n}Q
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <span className="text-xs font-semibold">Practice mode</span>
                <select
                  aria-label="Practice mode"
                  className="lab-input mt-2"
                  value={challenge || (timed ? "timed" : "learning")}
                  onChange={(e) => {
                    const mode = e.target.value;
                    setChallenge(mode === "time-bank" || mode === "confidence" ? mode : "");
                    setTimed(mode === "timed");
                  }}
                >
                  <option value="learning">Learning · explanation after each answer</option>
                  <option value="timed">Timed · feedback after the session</option>
                  <option value="time-bank">Time bank · adapt the allowance</option>
                  <option value="confidence">Confidence · stake practice points</option>
                </select>
              </div>
              <p className="mt-5 border-t border-line pt-4 text-xs leading-6 text-muted-foreground">
                Fresh questions get priority. Your recent accuracy influences the level tags
                selected when there is enough evidence.
              </p>
            </aside>
          </div>
          <div className="mt-7 grid gap-6 border-t border-line pt-6 md:grid-cols-2">
            <div>
              <span className="lab-eyebrow text-muted-foreground">Before the session</span>
              <h3 className="mt-2 font-display text-xl">See one useful method.</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                {lesson?.summary ??
                  (mathFocus
                    ? "Use a graph to find a candidate, then verify it in the original equation."
                    : "Find the words in the text that support your choice before you look at the answers.")}
              </p>
              {lesson ? (
                <Link
                  to="/lesson/$slug"
                  params={{ slug: lesson.slug }}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-tomato"
                >
                  <BookOpen size={14} />
                  {lesson.title}
                  <ArrowRight size={13} />
                </Link>
              ) : (
                <Link
                  to="/learn"
                  search={mathFocus ? { view: "math" } : {}}
                  className="mt-3 inline-block text-xs font-semibold text-tomato"
                >
                  {mathFocus ? "Try a Desmos strategy →" : "Browse English lessons →"}
                </Link>
              )}
            </div>
            <div>
              <span className="lab-eyebrow text-muted-foreground">After the session</span>
              <h3 className="mt-2 font-display text-xl">Return to what felt uncertain.</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Mistakes and correct guesses join the same revision collection. Try to recall the
                method before checking the explanation.
              </p>
              <Link
                to="/dashboard"
                search={{ view: "revision" }}
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-tomato"
              >
                Open revision
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </>
      )}
    </PageShell>
  );
}
