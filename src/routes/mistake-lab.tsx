import { createFileRoute, redirect } from "@tanstack/react-router";
import { RevisionRoom as MistakeReview } from "@/components/RevisionRoom";
import { takeQuestionHandoff, type QuestionAssistantHandoff } from "@/lib/question-assistant";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { generateDrill } from "@/lib/ai-coach.functions";
import { AiUsageMeter } from "@/components/AiUsageMeter";
import { PageShell, LoginGate } from "@/components/PageShell";
import { QuizRunner, type QuizResult } from "@/components/QuizRunner";
import { useAuth } from "@/hooks/use-auth";
import type { Question } from "@/lib/question-bank";
import { examQuestions, readExamArchive } from "@/lib/exam-engine";
import { isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { pacingReplay } from "@/lib/exam-pacing";
import { formatMathNotation } from "@/components/MathNotation";
import { GeometryDiagram } from "@/components/GeometryDiagram";

export const Route = createFileRoute("/mistake-lab")({
  beforeLoad: () => {
    throw redirect({
      to: "/dashboard",
      search: { view: "revision", ai: true },
      hash: "ai-mistake-lab",
    });
  },
  head: () => ({
    meta: [
      { title: "AI Mistake Lab — targeted SAT R&W practice · Preplira" },
      {
        name: "description",
        content:
          "Paste a SAT Reading & Writing question you missed and get new targeted practice questions with explanations.",
      },
      { property: "og:title", content: "AI Mistake Lab — turn misses into practice" },
      {
        property: "og:description",
        content: "Submit a missed SAT question; AI writes fresh drills on the same skill and trap.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MistakeLab,
});

const input =
  "w-full rounded-xl border-2 border-line bg-paper p-3 text-sm focus:border-ink focus:outline-none";

type ExamMistake = { question: ExamQuestion; number: number; picked: string; reason?: string };

export function MistakeLab({
  embedded = false,
  showAi = false,
  examStartedAt,
  pacing = false,
}: {
  embedded?: boolean;
  showAi?: boolean;
  examStartedAt?: string | undefined;
  pacing?: boolean;
} = {}) {
  const { user, loading } = useAuth();
  const gen = useServerFn(generateDrill);
  const [examMistakes, setExamMistakes] = useState<ExamMistake[]>([]);
  const [selectedMistake, setSelectedMistake] = useState("");
  const [passage, setPassage] = useState("");
  const [question, setQuestion] = useState("");
  const [choices, setChoices] = useState(["", "", "", ""]);
  const [mine, setMine] = useState(0);
  const [imported, setImported] = useState<{ user: string; value: QuestionAssistantHandoff }>();
  const [importedPick, setImportedPick] = useState("");
  const [right, setRight] = useState(1);
  const [count, setCount] = useState(3);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [drill, setDrill] = useState<{
    diagnosis: string;
    skill: string;
    questions: Question[];
  } | null>(null);
  const [score, setScore] = useState<QuizResult | null>(null);

  useEffect(() => {
    const exam =
      !loading && examStartedAt
        ? readExamArchive(user?.id).find(
            (item) => item.startedAt === examStartedAt && item.stage === 5,
          )
        : undefined;
    const mistakes =
      exam && pacing
        ? pacingReplay(exam)
            .focus.slice(0, 5)
            .map((item) => ({
              question: item.question,
              number:
                examQuestions(exam).findIndex((question) => question.id === item.question.id) + 1,
              picked: exam.answers[item.question.id] ?? "",
              reason: item.guessed ? "Correct guess" : item.rushed ? "Rushed miss" : "Above pace",
            }))
        : exam
          ? examQuestions(exam).flatMap((question, index) => {
              const picked = exam.answers[question.id] ?? "";
              return isCorrect(question, picked) ? [] : [{ question, number: index + 1, picked }];
            })
          : [];
    setExamMistakes(mistakes);
    setSelectedMistake(mistakes[0]?.question.id ?? "");
    setDrill(null);
    setScore(null);
    setError("");
  }, [examStartedAt, loading, user?.id, pacing]);
  useEffect(() => {
    if (!user?.id || !showAi || examStartedAt) return;
    const value = takeQuestionHandoff(user.id, "revision");
    if (value?.mistake) setImported({ user: user.id, value });
  }, [user?.id, showAi, examStartedAt]);
  const transferred = imported?.user === user?.id && !examStartedAt ? imported?.value : undefined;
  const importedQuestion = transferred?.mistake;
  const mistake = examMistakes.find((item) => item.question.id === selectedMistake);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (
      importedQuestion &&
      importedPick.trim() &&
      importedPick.trim() === String(importedQuestion.answer)
    ) {
      return setError(
        "Enter the answer you originally tried, or leave it blank if you skipped it.",
      );
    }
    if (!importedQuestion && !mistake && mine === right)
      return setError("Your answer and the correct answer are the same — pick the one you chose.");
    setBusy(true);
    setError("");
    setDrill(null);
    setScore(null);
    try {
      const res = await gen({
        data:
          importedQuestion && transferred
            ? {
                passage: importedQuestion.passage,
                question: importedQuestion.question,
                section: transferred.subject,
                choices: importedQuestion.input === "choice" ? importedQuestion.choices : [],
                yourAnswer:
                  importedQuestion.input === "choice" && importedPick ? Number(importedPick) : -1,
                correctAnswer: importedQuestion.input === "choice" ? importedQuestion.answer : 0,
                count,
                ...(importedQuestion.input === "number"
                  ? { numeric: { picked: importedPick.trim(), correct: importedQuestion.answer } }
                  : {}),
              }
            : mistake
              ? {
                  passage: mistake.question.passage,
                  question: mistake.question.prompt,
                  section: mistake.question.section,
                  choices: mistake.question.choices,
                  yourAnswer: mistake.picked ? Number(mistake.picked) : -1,
                  correctAnswer: Number(mistake.question.answer),
                  count,
                  ...(mistake.question.input === "number"
                    ? {
                        yourAnswer: -1,
                        correctAnswer: 0,
                        numeric: { picked: mistake.picked, correct: mistake.question.answer },
                      }
                    : {}),
                }
              : {
                  section: "rw",
                  passage,
                  question,
                  choices: choices.map((c) => c.trim()),
                  yourAnswer: mine,
                  correctAnswer: right,
                  count,
                },
      });
      if ("error" in res) setError(res.error);
      else setDrill(res);
    } catch {
      setError("Please fill in the passage, question and all four choices.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell
      embedded={embedded}
      kicker="Mistake Lab"
      title="Turn a miss into a method."
      intro="Your missed questions, the reasoning behind them, and a second chance to recognize the pattern. Review first, then practice with purpose."
    >
      <MistakeReview />
      {pacing && examMistakes.length > 0 && (
        <section id="pacing-drill" className="lab-card mt-9 scroll-mt-28 p-6">
          <h2 className="font-display text-2xl">Pacing drill</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Retry up to three flagged questions from this exam. Aim for a steady pace and check each
            answer.
          </p>
          {examMistakes.slice(0, 3).map(({ question, number, reason }) => (
            <PacingRetry
              question={question}
              number={number}
              reason={reason}
              key={examStartedAt + question.id}
            />
          ))}
        </section>
      )}
      <details id="ai-mistake-lab" key={String(showAi)} open={showAi} className="mt-9 lab-card p-6">
        <summary className="cursor-pointer font-display text-2xl">
          Bring another question to the AI coach +
        </summary>
        <p className="mt-3 mb-5 text-sm text-muted-foreground">
          Paste a question from your own study session to generate a targeted drill.
        </p>
        {loading ? null : !user ? (
          <LoginGate
            what="use the AI Mistake Lab"
            returnTo={
              examStartedAt
                ? "/dashboard?view=revision&ai=true&exam=" +
                  encodeURIComponent(examStartedAt) +
                  (pacing ? "&focus=pacing" : "") +
                  "#ai-mistake-lab"
                : "/mistake-lab"
            }
          />
        ) : (
          <ProFeatureGate
            title="Targeted AI drills are included in Pro."
            description="Mistake Lab turns the questions you miss into new practice drills aimed at the exact skill you got wrong. The AI Chatbot stays free every month."
          >
            <div className="mb-4 flex justify-end">
              <AiUsageMeter refreshKey={busy} />
            </div>
            <div className="grid gap-6">
              <form
                onSubmit={submit}
                className="grid gap-4 rounded-2xl bg-card p-6 outline-1 -outline-offset-1 outline-ink/10"
              >
                {examMistakes.length > 0 && (
                  <label className="grid gap-1 text-sm font-semibold">
                    {pacing
                      ? "Choose a question from your pacing replay"
                      : "Choose a missed question from your exam"}
                    <select
                      className={input}
                      disabled={busy}
                      value={selectedMistake}
                      onChange={(event) => {
                        setSelectedMistake(event.target.value);
                        setDrill(null);
                        setScore(null);
                        setError("");
                      }}
                    >
                      {examMistakes.map(({ question, number, reason }) => (
                        <option key={question.id} value={question.id}>
                          Question {number} ·{" "}
                          {question.section === "math" ? "Math" : "Reading & Writing"} ·{" "}
                          {question.skill}
                          {reason ? ` · ${reason}` : ""}
                        </option>
                      ))}
                      <option value="">Enter a different question</option>
                    </select>
                  </label>
                )}
                {examStartedAt && !examMistakes.length && (
                  <p className="text-sm text-muted-foreground">
                    {pacing
                      ? "There are no pacing flags saved for this sitting on this device."
                      : "This sitting has no missed questions saved on this device."}
                  </p>
                )}
                {importedQuestion ? (
                  <div className="space-y-3 rounded-xl border border-line p-4 text-sm">
                    <p className="font-semibold">From Question Assistant</p>
                    <p className="text-muted-foreground">
                      Check the transcription and answer before generating your drill.
                    </p>
                    {importedQuestion.passage && (
                      <p className="whitespace-pre-wrap">{importedQuestion.passage}</p>
                    )}
                    <p>{formatMathNotation(importedQuestion.question)}</p>
                    <p>
                      Answer:{" "}
                      {formatMathNotation(
                        importedQuestion.input === "choice"
                          ? importedQuestion.choices[importedQuestion.answer]!
                          : importedQuestion.answer,
                      )}
                    </p>
                    <label className="grid gap-1 font-semibold">
                      Your original answer
                      {importedQuestion.input === "choice" ? (
                        <select
                          className={input}
                          value={importedPick}
                          onChange={(event) => setImportedPick(event.target.value)}
                        >
                          <option value="">Skipped</option>
                          {importedQuestion.choices.map((choice, i) => (
                            <option key={i} value={i}>
                              {choice}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          className={input}
                          value={importedPick}
                          maxLength={100}
                          onChange={(event) => setImportedPick(event.target.value)}
                          placeholder="Leave blank if skipped"
                        />
                      )}
                    </label>
                    <button
                      type="button"
                      className="underline"
                      onClick={() => {
                        setImported(undefined);
                        setImportedPick("");
                        setError("");
                      }}
                    >
                      Remove imported question
                    </button>
                  </div>
                ) : mistake ? (
                  <div className="space-y-3 rounded-xl border border-line p-4 text-sm">
                    {mistake.question.passage && (
                      <p className="whitespace-pre-wrap">{mistake.question.passage}</p>
                    )}
                    <p className="font-semibold">{mistake.question.prompt}</p>
                    <p>
                      Your answer:{" "}
                      {mistake.picked
                        ? mistake.question.input === "choice"
                          ? mistake.question.choices[Number(mistake.picked)]
                          : mistake.picked
                        : "Skipped"}
                    </p>
                    <p>
                      Correct answer:{" "}
                      {mistake.question.input === "choice"
                        ? mistake.question.choices[Number(mistake.question.answer)]
                        : mistake.question.answer}
                    </p>
                  </div>
                ) : (
                  <>
                    <label className="grid gap-1 text-sm font-semibold">
                      Passage
                      <textarea
                        required
                        rows={4}
                        className={input}
                        value={passage}
                        onChange={(e) => setPassage(e.target.value)}
                      />
                    </label>
                    <label className="grid gap-1 text-sm font-semibold">
                      Question
                      <input
                        required
                        className={input}
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Which choice completes the text…"
                      />
                    </label>
                    <div className="grid gap-2">
                      <span className="text-sm font-semibold">
                        Choices — tap ✗ for your pick, ✓ for the correct one
                      </span>
                      {choices.map((c, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="w-5 font-mono text-xs font-bold">
                            {String.fromCharCode(65 + i)}
                          </span>
                          <input
                            required
                            className={input}
                            value={c}
                            onChange={(e) =>
                              setChoices((cs) => cs.map((x, k) => (k === i ? e.target.value : x)))
                            }
                          />
                          <button
                            type="button"
                            onClick={() => setMine(i)}
                            className={`rounded-lg px-3 py-2 text-xs font-bold ${mine === i ? "bg-tomato text-tomato-ink" : "bg-ink/5"}`}
                          >
                            ✗
                          </button>
                          <button
                            type="button"
                            onClick={() => setRight(i)}
                            className={`rounded-lg px-3 py-2 text-xs font-bold ${right === i ? "bg-moss text-paper" : "bg-ink/5"}`}
                          >
                            ✓
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold">New questions:</span>
                  {[2, 3, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setCount(n)}
                      className={`rounded-full px-4 py-1.5 text-sm font-semibold ${count === n ? "bg-ink text-paper" : "bg-ink/5"}`}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    disabled={busy}
                    className="ml-auto rounded-full bg-tomato px-6 py-2.5 font-semibold text-tomato-ink disabled:opacity-50"
                  >
                    {busy ? "Coach is writing…" : "Generate my drill"}
                  </button>
                </div>
                {error && (
                  <p className="rounded-lg bg-tomato/10 px-3 py-2 text-sm text-tomato">{error}</p>
                )}
              </form>

              {drill && (
                <>
                  <div className="rounded-2xl bg-butter/25 p-6">
                    <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                      Diagnosis · {drill.skill}
                    </div>
                    <p className="mt-2 text-pretty">{drill.diagnosis}</p>
                  </div>
                  {score ? (
                    <div className="rounded-2xl bg-moss p-6 text-paper">
                      <div className="font-display text-4xl font-bold">
                        {score.correct} / {drill.questions.length}
                      </div>
                      <p>
                        AI-generated drills improve your practice record but do not award
                        leaderboard credits, because their answer keys are not part of the
                        server-verified question bank.
                      </p>
                    </div>
                  ) : (
                    <QuizRunner
                      questions={drill.questions}
                      feedback="instant"
                      title="Targeted drill"
                      onFinish={setScore}
                    />
                  )}
                </>
              )}
            </div>
          </ProFeatureGate>
        )}
      </details>
    </PageShell>
  );
}

function PacingRetry({
  question,
  number,
  reason,
}: {
  question: ExamQuestion;
  number: number;
  reason?: string | undefined;
}) {
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  return (
    <details className="mt-4 rounded-xl border border-line p-4">
      <summary className="cursor-pointer font-semibold">
        Question {number} · {question.skill} · {reason}
      </summary>
      <form
        className="mt-3 space-y-3 text-sm"
        onSubmit={(event) => {
          event.preventDefault();
          setChecked(true);
        }}
      >
        {question.passage && <p className="whitespace-pre-wrap">{question.passage}</p>}
        <p className="font-semibold">
          {question.section === "math" ? formatMathNotation(question.prompt) : question.prompt}
        </p>
        {question.section === "math" && <GeometryDiagram question={question} />}
        {question.input === "choice" ? (
          <fieldset className="grid gap-2">
            <legend className="sr-only">Answer choices</legend>
            {question.choices.map((choice, index) => (
              <label
                key={index}
                className="flex items-start gap-2 rounded-lg border border-line p-2"
              >
                <input
                  type="radio"
                  name="answer"
                  value={index}
                  required
                  checked={answer === String(index)}
                  onChange={(event) => {
                    setAnswer(event.target.value);
                    setChecked(false);
                  }}
                />
                <span>{question.section === "math" ? formatMathNotation(choice) : choice}</span>
              </label>
            ))}
          </fieldset>
        ) : (
          <label className="grid gap-1">
            Your answer
            <input
              className={input}
              required
              value={answer}
              onChange={(event) => {
                setAnswer(event.target.value);
                setChecked(false);
              }}
            />
          </label>
        )}
        <button type="submit" className="lab-button-secondary">
          Check answer
        </button>
        {checked && (
          <div role="status">
            <strong>{isCorrect(question, answer) ? "Correct." : "Review the solution."}</strong>{" "}
            {question.section === "math"
              ? formatMathNotation(question.explanation)
              : question.explanation}
          </div>
        )}
      </form>
    </details>
  );
}
