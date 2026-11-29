import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import { PRACTICE_DIFFICULTY_LABELS } from "@/lib/practice-bank";
import { practicePromptKey, rotatePracticeQuestions } from "@/lib/practice-variety";
import { isReviewedPractice } from "@/lib/reviewed-practice";
import { TOPIC_DRILL_SOURCE } from "@/lib/sat-estimate";
import type { StudyAttempt } from "@/lib/study-history";
import { answerIsValid, saveDrill, type DrillAnswer } from "@/lib/training";
import { ConfidenceCheck } from "./ConfidenceCheck";
import { QuestionAttempt } from "./DrillPlayer";
import { SatScoreEstimate } from "./SatScoreEstimate";

const SAVE_BATCH = 20;

function shuffle<T>(items: readonly T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

function drawRound(
  questions: ExamQuestion[],
  previous: ExamQuestion[],
  history: StudyAttempt[] = [],
) {
  const attempted = new Set(
    history.flatMap(({ items }) =>
      items.flatMap((item) =>
        item.examDetail && item.picked !== "(skipped)" ? [practicePromptKey(item.examDetail)] : [],
      ),
    ),
  );
  const unseen = { rw: [] as ExamQuestion[], math: [] as ExamQuestion[] };
  const reviewed = { rw: [] as ExamQuestion[], math: [] as ExamQuestion[] };
  const shuffled = shuffle(questions);
  for (const question of [
    ...shuffled.filter(isReviewedPractice),
    ...shuffled.filter((q) => !isReviewedPractice(q)),
  ]) {
    const group = attempted.has(practicePromptKey(question)) ? reviewed : unseen;
    group[question.section].push(question);
  }
  const queue: ExamQuestion[] = [];
  for (const group of [unseen, reviewed]) {
    const prior = [...previous, ...queue.slice(-4)];
    const english = rotatePracticeQuestions(
      group.rw,
      prior.filter((q) => q.section === "rw"),
    );
    const math = rotatePracticeQuestions(
      group.math,
      prior.filter((q) => q.section === "math"),
    );
    for (let i = 0; i < Math.max(english.length, math.length); i++) {
      if (english[i]) queue.push(english[i]!);
      if (math[i]) queue.push(math[i]!);
    }
  }
  return queue;
}
function saveTopicAnswers(
  batch: { question: ExamQuestion; answer: DrillAnswer }[],
  userId?: string,
) {
  if (batch.length) {
    saveDrill(
      TOPIC_DRILL_SOURCE,
      batch.map((row) => row.question),
      batch.map((row) => row.answer),
      crypto.randomUUID(),
      userId,
    );
  }
}

export function OpenTopicDrill({
  questions,
  history,
  userId,
  onExit,
}: {
  questions: ExamQuestion[];
  history: StudyAttempt[];
  userId: string | undefined;
  onExit: () => void;
}) {
  const [queue, setQueue] = useState(() => {
    const recent = history
      .slice(0, 4)
      .flatMap(({ items }) =>
        [...items]
          .reverse()
          .flatMap((item) =>
            item.examDetail && item.picked !== "(skipped)" ? [item.examDetail] : [],
          ),
      );
    const prior = [
      ...recent.filter((q) => q.section === "rw").slice(0, 4),
      ...recent.filter((q) => q.section === "math").slice(0, 4),
    ].reverse();
    return drawRound(questions, prior, history);
  });
  const [index, setIndex] = useState(0);
  const [enteredAt, setEnteredAt] = useState(Date.now);
  const [answer, setAnswer] = useState<DrillAnswer>({ value: "", seconds: 0 });
  const [pending, setPending] = useState<
    { question: ExamQuestion; answer: DrillAnswer; ok: boolean }[]
  >([]);
  const [checked, setChecked] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const question = queue[index]!;

  const unsaved = useRef(pending);
  useEffect(() => {
    function flush() {
      const batch = unsaved.current;
      unsaved.current = [];
      saveTopicAnswers(batch, userId);
    }
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [userId]);

  function save(batch: typeof pending) {
    unsaved.current = [];
    saveTopicAnswers(batch, userId);
    setPending([]);
  }
  function check() {
    const ok = isCorrect(question, answer.value);
    const batch = [
      ...unsaved.current,
      {
        question,
        answer: { ...answer, seconds: Math.round((Date.now() - enteredAt) / 1000) },
        ok,
      },
    ];
    if (batch.length === SAVE_BATCH) save(batch);
    else {
      unsaved.current = batch;
      setPending(batch);
    }
    setChecked(checked + 1);
    setCorrect(correct + Number(ok));
    setRevealed(true);
  }

  function next() {
    if (index + 1 === queue.length) {
      const prior = queue.slice(-12);
      const next = drawRound(questions, prior);
      if (next.length > 1 && practicePromptKey(next[0]!) === practicePromptKey(question)) {
        next.push(next.shift()!);
      }
      setQueue(next);
      setIndex(0);
    } else setIndex(index + 1);
    setAnswer({ value: "", seconds: 0 });
    setEnteredAt(Date.now());
    setRevealed(false);
  }

  return (
    <section className="lab-card p-5" aria-label="Active topic practice">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold">
            {finished ? "Topic drill results" : "Your topic drill"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
            {checked} answered
            {checked > 0 &&
              ` · ${correct} correct · ${Math.round((100 * correct) / checked)}% accuracy`}
          </p>
        </div>
        <button
          type="button"
          className="lab-button-secondary"
          onClick={() => {
            if (finished || !checked) onExit();
            else {
              save(unsaved.current);
              setFinished(true);
            }
          }}
        >
          {finished ? "Back to Question Bank" : "End practice"}
        </button>
      </div>
      <SatScoreEstimate history={history} liveAnswers={pending} />
      {!finished && (
        <>
          <p className="mb-3 text-sm font-semibold">
            {question.section === "rw" ? "English" : "Math"} · {question.skill} ·{" "}
            {PRACTICE_DIFFICULTY_LABELS[question.difficulty]}
          </p>
          <QuestionAttempt
            key={question.id}
            question={question}
            value={answer.value}
            onAnswer={(value) => setAnswer({ ...answer, value })}
            revealed={revealed}
            calculatorKey="sel:topic-drill-desmos"
          />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <ConfidenceCheck
              value={answer.confidence}
              onSelect={(confidence) => setAnswer({ ...answer, confidence })}
              disabled={revealed}
            />
            {revealed ? (
              <button type="button" className="lab-button" onClick={next}>
                Next question <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                className="lab-button disabled:opacity-40"
                disabled={!answerIsValid(question, answer.value)}
                onClick={check}
              >
                Check answer <Check size={15} />
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
