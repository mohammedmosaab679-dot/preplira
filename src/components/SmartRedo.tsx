import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { DrillPlayer, DrillReport } from "@/components/DrillPlayer";
import { isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import type { ExamState } from "@/lib/exam-engine";
import {
  makeRedoPlan,
  readRedoPlans,
  REDO_DELAY,
  redoPriorities,
  redoQuestions,
  saveRedoPlan,
  type RedoPlan,
} from "@/lib/smart-redo";
import { LAB_EVENT, saveDrill, type DrillAnswer } from "@/lib/training";

type Run = { plan: RedoPlan; followUp: boolean; questions: ExamQuestion[] };

export function SmartRedo({ exam, userId }: { exam?: ExamState; userId: string | undefined }) {
  const [plans, setPlans] = useState<RedoPlan[]>([]);
  const [now, setNow] = useState(0);
  const [run, setRun] = useState<Run>();
  const [answers, setAnswers] = useState<DrillAnswer[]>();
  const [error, setError] = useState("");
  const priorities = exam ? redoPriorities(exam) : [];
  const visible = exam ? plans.filter((plan) => plan.examId === exam.startedAt) : plans;
  const current = visible[0];

  useEffect(() => {
    function refresh() {
      setPlans(readRedoPlans(userId));
      setNow(Date.now());
    }
    refresh();
    const tick = window.setInterval(refresh, 60_000);
    window.addEventListener(LAB_EVENT, refresh);
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(tick);
      window.removeEventListener(LAB_EVENT, refresh);
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [userId]);

  function start(plan: RedoPlan | undefined, followUp: boolean) {
    setError("");
    const chosen = plan ?? (exam && makeRedoPlan(exam, userId));
    if (!chosen) {
      setError("There aren’t any unused practice questions for these skills.");
      return;
    }
    const questions = redoQuestions(chosen, followUp);
    if (!questions.length) {
      setError("This drill’s questions are unavailable.");
      return;
    }
    setRun({ plan: chosen, followUp, questions });
    setAnswers(undefined);
  }

  function finish(drill: Run, submitted: DrillAnswer[]) {
    const score = {
      total: drill.questions.length,
      correct: drill.questions.filter((question, index) =>
        isCorrect(question, submitted[index]?.value),
      ).length,
      at: Date.now(),
    };
    const latest =
      readRedoPlans(userId).find((plan) => plan.examId === drill.plan.examId) ?? drill.plan;
    const round = drill.followUp ? "followUp" : "first";
    if (!latest[round]) {
      const updated = { ...latest, [round]: score };
      if (!saveRedoPlan(updated, userId)) {
        setError("Your browser couldn’t save the follow-up schedule.");
      } else {
        setPlans(readRedoPlans(userId));
      }
      saveDrill(
        "Smart Redo · " + (drill.followUp ? "Follow-up" : "First drill"),
        drill.questions,
        submitted,
        "smart-redo:" + drill.plan.examId + ":" + round,
        userId,
      );
    }
    setAnswers(submitted);
  }

  if (!run && !visible.length && (!exam || !priorities.length)) return null;
  const title = run?.followUp ? "Smart Redo follow-up" : "Smart Redo drill";
  function closeRun() {
    setRun(undefined);
    setAnswers(undefined);
  }

  return (
    <section
      id="smart-redo"
      className="lab-card my-6 scroll-mt-24 p-6"
      aria-labelledby="smart-redo-heading"
    >
      <h2 id="smart-redo-heading" className="font-display text-2xl">
        Smart Redo
      </h2>
      {error && (
        <p className="mt-2 text-sm text-tomato" role="alert">
          {error}
        </p>
      )}
      {run ? (
        <div className="mt-4">
          {answers ? (
            <>
              <DrillReport title={title} questions={run.questions} answers={answers} />
              <button type="button" className="lab-button-secondary mt-4" onClick={closeRun}>
                Back to Smart Redo
              </button>
            </>
          ) : (
            <DrillPlayer
              title={title}
              questions={run.questions}
              timed={false}
              onExit={closeRun}
              onFinish={(submitted) => finish(run, submitted)}
            />
          )}
        </div>
      ) : exam && !current ? (
        <>
          <p className="mt-2 text-sm text-muted-foreground">
            Try up to five different questions on the skills that cost you the most points or that
            you marked as unsure or guessed.
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
            {priorities.map((skill) => (
              <li key={skill.section + skill.name}>
                {skill.name} · {skill.flagged} to revisit
              </li>
            ))}
          </ul>
          <button type="button" className="lab-button mt-4" onClick={() => start(undefined, false)}>
            Start Smart Redo
          </button>
        </>
      ) : (
        <div className="mt-3 space-y-3">
          {visible
            .slice()
            .sort((a, b) => Number(Boolean(a.followUp)) - Number(Boolean(b.followUp)))
            .slice(0, 5)
            .map((plan) => {
              const due = (plan.first?.at ?? 0) + REDO_DELAY;
              const ready =
                !!plan.first && !plan.followUp && plan.drills[1].length > 0 && now >= due;
              return (
                <div className="rounded-xl border border-line p-4" key={plan.examId}>
                  <strong className="text-sm">{plan.skills.join(" · ")}</strong>
                  {plan.first && (
                    <p className="mt-2 text-sm">
                      First drill {plan.first.correct}/{plan.first.total}
                      {plan.followUp &&
                        " · Follow-up " + plan.followUp.correct + "/" + plan.followUp.total}
                    </p>
                  )}
                  {ready && (
                    <button
                      type="button"
                      className="lab-button mt-3"
                      onClick={() => start(plan, true)}
                    >
                      Start follow-up drill
                    </button>
                  )}
                  {!plan.first && (
                    <button
                      type="button"
                      className="lab-button mt-3"
                      onClick={() => start(plan, false)}
                    >
                      Start Smart Redo
                    </button>
                  )}
                  {plan.first && !plan.followUp && !ready && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {plan.drills[1].length
                        ? "Fresh follow-up opens " +
                          new Date(due).toLocaleDateString(undefined, {
                            month: "long",
                            day: "numeric",
                          }) +
                          "."
                        : "No unused questions are available for a follow-up on these skills."}
                    </p>
                  )}
                </div>
              );
            })}
          <p className="text-xs text-muted-foreground">
            Your follow-up schedule is saved in this browser.
          </p>
          {exam && (
            <Link
              to="/dashboard"
              hash="smart-redo"
              className="text-sm font-semibold text-tomato underline"
            >
              Find your follow-up on the dashboard
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
