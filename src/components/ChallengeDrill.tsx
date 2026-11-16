import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock3, Target } from "lucide-react";
import { QuestionAttempt } from "./DrillPlayer";
import { isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import { answerIsValid, type DrillAnswer } from "@/lib/training";
import { confidenceChange, pacingBudget, trapForQuestion, trapProfile } from "@/lib/study-coach";
import { readHistory } from "@/lib/study-history";
import { examTime } from "./ExamWorkspace";

export function TrapReminder({ question }: { question: ExamQuestion }) {
  const [reminder, setReminder] = useState("");
  useEffect(() => {
    const tag = trapForQuestion(question),
      repeated = trapProfile(readHistory()).find((t) => t.id === tag?.id && t.count >= 2);
    setReminder(repeated?.tip ?? "");
  }, [question.id]);
  return reminder ? (
    <aside className="mb-5 rounded-xl border border-tomato/20 bg-tomato/5 p-4 text-xs leading-6">
      <strong className="block text-tomato">Your pattern reminder</strong>
      {reminder}
    </aside>
  ) : null;
}
export function ChallengeDrill({
  questions,
  mode,
  onExit,
  onFinish,
}: {
  questions: ExamQuestion[];
  mode: "time-bank" | "confidence";
  onExit: () => void;
  onFinish: (answers: DrillAnswer[]) => void;
}) {
  const [index, setIndex] = useState(0),
    [value, setValue] = useState(""),
    [revealed, setRevealed] = useState(false),
    [remaining, setRemaining] = useState(0),
    [stake, setStake] = useState(1),
    [points, setPoints] = useState(20),
    [answers, setAnswers] = useState<DrillAnswer[]>([]);
  const entered = useRef(Date.now()),
    valueRef = useRef(value),
    handled = useRef(false),
    finished = useRef(false),
    answersRef = useRef(answers),
    submitRef = useRef<() => void>(() => {});
  valueRef.current = value;
  answersRef.current = answers;
  const q = questions[index]!,
    correctCount = answers.filter((a, i) => isCorrect(questions[i]!, a.value)).length;
  const allowance = pacingBudget(q.section, index, correctCount),
    currentStake = Math.min(stake, points);
  const seconds = () => Math.max(0, Math.round(performanceNowElapsed() * 1000) / 1000);
  function performanceNowElapsed() {
    return (Date.now() - entered.current) / 1000;
  }
  function submit() {
    if (handled.current) return;
    handled.current = true;
    const correct = isCorrect(q, valueRef.current),
      change = confidenceChange(correct, currentStake);
    const answer: DrillAnswer = {
      value: valueRef.current,
      confidence: mode === "confidence" && currentStake >= 3 ? "sure" : "unsure",
      seconds: seconds(),
      ...(mode === "confidence" ? { stake: currentStake, pointChange: change } : {}),
    };
    setAnswers((old) => [...old, answer]);
    if (mode === "confidence") setPoints((p) => Math.max(0, p + change));
    setRevealed(true);
  }
  submitRef.current = submit;
  useEffect(() => {
    if (revealed || mode !== "time-bank") return;
    const update = () => {
      const left = Math.max(0, allowance - (Date.now() - entered.current) / 1000);
      setRemaining(left);
      if (left === 0) submitRef.current();
    };
    update();
    const timer = setInterval(update, 200);
    return () => clearInterval(timer);
  }, [index, mode, revealed, allowance]);
  function next() {
    if (index === questions.length - 1) {
      if (!finished.current) {
        finished.current = true;
        onFinish(answersRef.current);
      }
      return;
    }
    entered.current = Date.now();
    handled.current = false;
    setValue("");
    setStake(1);
    setRevealed(false);
    setIndex((n) => n + 1);
  }
  return (
    <section className="lab-card overflow-hidden" aria-label="Challenge practice session">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-ink px-6 py-5 text-paper">
        <div>
          <span className="lab-eyebrow text-butter">
            {mode === "time-bank" ? "Time-bank training" : "Confidence practice"}
          </span>
          <h2 className="mt-1 text-sm">
            Question {index + 1} of {questions.length}
          </h2>
        </div>
        <span className="flex items-center gap-2 font-mono text-xs">
          {mode === "time-bank" ? (
            <>
              <Clock3 size={14} />
              {examTime(Math.ceil(remaining))} · {allowance}s allowance
            </>
          ) : (
            <>
              <Target size={14} />
              {points} practice points
            </>
          )}
        </span>
        <button className="text-xs underline" onClick={onExit}>
          Leave practice
        </button>
      </div>
      <div className="p-6 md:p-8">
        <p className="mb-5 text-xs leading-6 text-muted-foreground">
          {mode === "time-bank"
            ? "Allowances start near the section average: 71s for R&W, 95s for Math. After every three completed questions, accuracy of at least 80% reduces the next allowance by two seconds, to a maximum reduction of twelve seconds. Timeouts reveal the method."
            : "Start with 20 practice points. Choose a stake before answering: a correct answer adds it; a miss subtracts it. Points have no cash value, purchases, or rewards. Zero points unlocks a no-stake reflection round."}
        </p>
        <TrapReminder question={q} />
        {mode === "confidence" && !revealed && (
          <fieldset className="mb-6 rounded-xl bg-butter/15 p-4">
            <legend className="px-2 text-xs font-semibold">
              How much confidence would you stake?
            </legend>
            <div className="flex flex-wrap gap-2">
              {[1, 3, 5]
                .filter((n) => n <= points)
                .map((n) => (
                  <button
                    key={n}
                    aria-pressed={currentStake === n}
                    className={currentStake === n ? "lab-button" : "lab-button-secondary"}
                    onClick={() => setStake(n)}
                  >
                    {n} · {n === 1 ? "Exploring" : n === 3 ? "Fairly sure" : "Very sure"}
                  </button>
                ))}
              {points === 0 && <span className="text-xs">0 · Reflection round</span>}
            </div>
          </fieldset>
        )}
        <QuestionAttempt question={q} value={value} onAnswer={setValue} revealed={revealed} />
        <div className="mt-6 border-t border-line pt-5">
          {revealed ? (
            <button className="lab-button" onClick={next}>
              {index === questions.length - 1 ? "Finish session" : "Next question"}
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              className="lab-button disabled:opacity-40"
              disabled={!answerIsValid(q, value)}
              onClick={submit}
            >
              Check answer{mode === "confidence" ? ` · ${currentStake} points` : ""}
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
