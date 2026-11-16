import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock3, RotateCcw, NotebookPen } from "lucide-react";
import { useStudyHistory } from "@/hooks/use-study-history";
import { useReviewProgress } from "@/hooks/use-lab-state";
import { answerIsValid, nextReview, readReviewProgress, revisionQueue } from "@/lib/training";
import { isCorrect } from "@/lib/exam-bank";
import { QuestionAttempt } from "./DrillPlayer";

export function RevisionRoom() {
  const history = useStudyHistory(),
    { progress, update } = useReviewProgress();
  const [scope, setScope] = useState("Due now"),
    [completed, setCompleted] = useState<string[]>([]),
    [response, setResponse] = useState(""),
    [revealed, setRevealed] = useState(false),
    [note, setNote] = useState(""),
    [filter, setFilter] = useState("All skills"),
    [now, setNow] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  const queue = revisionQueue(history, progress, now || Date.now()),
    due = queue.filter((q) => q.due),
    skills = [...new Set(queue.map((q) => q.question.skill))];
  const pending = queue.filter(
      (item) =>
        (scope === "All questions" || item.due) &&
        !completed.includes(item.question.id) &&
        (filter === "All skills" || item.question.skill === filter),
    ),
    active = pending[0];
  useEffect(() => {
    setResponse("");
    setRevealed(false);
    setNote(active?.record?.note ?? "");
  }, [active?.question.id, active?.record?.note]);
  function schedule(sure: boolean) {
    if (!active) return;
    const record = nextReview(
      active.record,
      isCorrect(active.question, response),
      sure ? "sure" : "unsure",
      Date.now(),
      note,
    );
    update({ ...readReviewProgress(), [active.question.id]: record });
    setCompleted((old) => [...old, active.question.id]);
  }
  return (
    <section>
      <div className="mb-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl bg-ink p-7 text-paper">
          <span className="lab-eyebrow text-butter">Smart revision</span>
          <h2 className="mt-3 font-display text-3xl">Remember it when it counts.</h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-paper/65">
            Recall the answer before opening the explanation. Misses return in 10 minutes; confident
            answers return after 1, 3, 7, 14, then 30 days.
          </p>
          <div className="mt-6 flex gap-8">
            <span>
              <strong className="font-display text-3xl">{due.length}</strong>
              <span className="mt-1 block text-xs text-paper/55">Due for recall</span>
            </span>
            <span>
              <strong className="font-display text-3xl">{queue.length}</strong>
              <span className="mt-1 block text-xs text-paper/55">In your collection</span>
            </span>
            <span>
              <strong className="font-display text-3xl">{completed.length}</strong>
              <span className="mt-1 block text-xs text-paper/55">Reviewed this visit</span>
            </span>
          </div>
        </div>
        <div className="lab-card p-6">
          <NotebookPen size={22} className="text-tomato" />
          <h3 className="mt-4 font-display text-xl">A correct guess still needs work.</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Answers marked “I’m guessing” in Training or custom drills come here too. Accuracy and
            confidence tell different parts of the story.
          </p>
          <Link
            to="/training"
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-tomato"
          >
            Open the Training Room
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {["Due now", "All questions"].map((tab) => (
            <button
              key={tab}
              aria-pressed={scope === tab}
              onClick={() => {
                setScope(tab);
                setCompleted([]);
              }}
              className={scope === tab ? "lab-button" : "lab-button-secondary"}
            >
              {tab}
            </button>
          ))}
        </div>
        <label className="text-xs font-semibold">
          Skill
          <select
            aria-label="Revision skill"
            className="lab-input mt-1"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["All skills", ...skills].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      {active ? (
        <article className="lab-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-butter/15 px-6 py-4">
            <span className="text-xs font-semibold">
              {active.question.skill} ·{" "}
              {active.reason === "uncertain" ? "Uncertain answer" : "Missed question"}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              {active.misses} observation{active.misses === 1 ? "" : "s"} · {pending.length}{" "}
              remaining
            </span>
          </div>
          <div className="p-5 md:p-8">
            <QuestionAttempt
              question={active.question}
              value={response}
              onAnswer={setResponse}
              revealed={revealed}
            />
            {revealed && (
              <label className="mt-6 block text-xs font-semibold">
                My rule for next time
                <textarea
                  className="lab-input mt-2"
                  rows={2}
                  maxLength={1000}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Cover the modifier before checking the subject."
                />
              </label>
            )}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock3 size={14} />
                Recall first. Explanation second.
              </span>
              {!revealed ? (
                <button
                  className="lab-button disabled:opacity-40"
                  disabled={!answerIsValid(active.question, response)}
                  onClick={() => setRevealed(true)}
                >
                  Check my recall
                  <Check size={14} />
                </button>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <button className="lab-button-secondary" onClick={() => schedule(false)}>
                    <RotateCcw size={14} />
                    {isCorrect(active.question, response) ? "Still unsure" : "Try again later"}
                  </button>
                  {isCorrect(active.question, response) && (
                    <button className="lab-button" onClick={() => schedule(true)}>
                      I can explain this now
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </article>
      ) : (
        <div className="lab-card p-9 text-center">
          <Check size={28} className="mx-auto text-moss" />
          <h3 className="mt-4 font-display text-3xl">
            {queue.length ? "Your queue can rest." : "Your first breakthrough starts here."}
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
            {queue.length
              ? "You have finished the questions in this view. Come back when your next review is due, or explore another skill."
              : "Complete a Training Room session or mock exam. Missed questions and uncertain answers become a personal recall collection."}
          </p>
          <Link to="/training" className="lab-button mt-5">
            Train a useful skill
            <ArrowRight size={14} />
          </Link>
        </div>
      )}
      {queue.some((item) => item.record) && (
        <section className="mt-7 lab-card p-6">
          <h3 className="font-display text-xl">Coming back to your memory</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {queue
              .filter((item) => item.record)
              .slice(0, 6)
              .map((item) => (
                <div key={item.question.id} className="border-t border-line pt-3">
                  <span className="text-xs font-semibold">{item.question.skill}</span>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Next recall: {new Date(item.record!.dueAt).toLocaleDateString()} ·{" "}
                    {item.record!.level ? "Interval growing" : "Rebuild the pattern"}
                  </p>
                  {item.record!.note && (
                    <p className="mt-2 text-sm leading-6">“{item.record!.note}”</p>
                  )}
                </div>
              ))}
          </div>
        </section>
      )}
    </section>
  );
}
