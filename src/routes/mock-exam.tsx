import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ExamWorkspace, ExamBreak, examTime as time } from "@/components/ExamWorkspace";
import { GeometryDiagram } from "@/components/GeometryDiagram";
import { formatMathNotation } from "@/components/MathNotation";
import { practiceSectionScore } from "@/lib/practice-score";
import { ADAPTIVE_HARD_CUTOFFS, isCorrect } from "@/lib/exam-bank";
import { textForSavedPacketQuestion } from "@/lib/exact-math-packet";
import { PRIVATE_PAPERS, createPrivateExam } from "@/lib/private-question-pack";
import { ExamCreditReceipt } from "@/components/ExamCreditReceipt";
import { CreditRules } from "@/components/CreditRules";
import { PageShell } from "@/components/PageShell";
import { ExamLibrary } from "@/components/ExamLibrary";
import { TestDayRehearsal } from "@/components/TestDayRehearsal";
import {
  advanceExam,
  ADAPTIVE_TESTS,
  createFreeExam,
  createFreshExam,
  NEW_QUESTION_EXAMS,
  FREE_FULL_TESTS,
  FREE_SECTION_TESTS,
  isValidExam,
  archiveExam,
  readExamArchive,
  resumeWithPacketText,
  resumeQuestionIndex,
  STAGES,
  examQuestions as examQs,
  scoreQuestions as scoreOf,
  type ExamState,
  type ExamMode,
} from "@/lib/exam-engine";
import { progressStorageKey, recordAttempt } from "@/lib/study-history";
import { ArrowRight, Check, History, Play } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { useServerFn } from "@tanstack/react-start";
import { startProExam } from "@/lib/pro-exams.functions";
import { useProAccess } from "@/hooks/use-pro-access";
import { ProFeatureGate } from "@/components/ProFeatureGate";

type ExamStyle = "standard" | "adaptive" | "fresh";

export const Route = createFileRoute("/mock-exam")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { mode?: ExamMode; style?: ExamStyle; paper?: number } => ({
    ...(["full", "rw", "math"].includes(String(search["mode"]))
      ? { mode: search["mode"] as ExamMode }
      : {}),
    style:
      search["style"] === "adaptive"
        ? "adaptive"
        : search["style"] === "fresh"
          ? "fresh"
          : "standard",
    paper: Math.min(FREE_FULL_TESTS, Math.max(1, Math.floor(Number(search["paper"])) || 1)),
  }),
  head: () => ({
    meta: [
      { title: "Full-Length SAT Mock Exam | Preplira" },
      {
        name: "description",
        content:
          "A full-length four-module SAT practice simulator with study tools, adaptive sections and detailed review.",
      },
    ],
  }),
  component: MockExam,
});

const STORAGE_KEY = "sel:mock-exam:v1";

function MockExam() {
  const { user, loading } = useAuth();
  if (loading)
    return (
      <PageShell kicker="Practice exams" title="Exam Center">
        <p>Loading your practice history…</p>
      </PageShell>
    );
  return <MockExamSession key={user?.id ?? "guest"} userId={user?.id} />;
}

function MockExamSession({ userId }: { userId: string | undefined }) {
  const storageKey = progressStorageKey(STORAGE_KEY, userId);
  const syncKey = progressStorageKey("sel:last-synced-exam", userId);
  const search = Route.useSearch();
  const { allowed: hasPro, checking: checkingPro } = useProAccess();
  const startPaid = useServerFn(startProExam);
  const [starting, setStarting] = useState(false),
    [startError, setStartError] = useState("");

  const [exam, setExam] = useState<ExamState | null>(null);
  const [resume, setResume] = useState<ExamState | null>(null);
  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(0);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [mode, setMode] = useState<ExamMode>(Route.useSearch().mode ?? "full");
  const [style, setStyle] = useState<ExamStyle>(Route.useSearch().style ?? "standard");
  const [paper, setPaper] = useState(Route.useSearch().paper ?? 1);
  const [archive, setArchive] = useState<ExamState[]>([]);
  const resumable = resume && resumeWithPacketText(resume);
  useEffect(() => {
    if (!exam) {
      setMode(search.mode ?? "full");
      setStyle(search.style ?? "standard");
      setPaper(search.paper ?? 1);
    }
  }, [search.mode, search.style, search.paper]);
  const transitionRef = useRef(false);
  useEffect(() => {
    transitionRef.current = false;
  }, [exam?.stage]);

  useEffect(() => {
    setNow(Date.now());
    setArchive(readExamArchive(userId));
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const value = JSON.parse(raw) as ExamState;
        if (isValidExam(value)) setResume(value);
      }
    } catch {
      /* guest browsing */
    }
  }, []);
  useEffect(() => {
    if (!exam) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(exam));
    } catch {
      /* private browsing */
    }
  }, [exam]);
  useEffect(() => {
    if (!exam || exam.stage >= 5) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, [exam?.stage]);

  useEffect(() => {
    if (!exam || exam.stage === 2 || exam.stage >= 5) return undefined;
    const id = exam.modules[exam.stage]?.[index]?.id;
    if (!id) return undefined;
    const timer = setInterval(
      () =>
        setExam((old) =>
          old ? { ...old, times: { ...old.times, [id]: (old.times?.[id] ?? 0) + 1 } } : old,
        ),
      1000,
    );
    return () => clearInterval(timer);
  }, [exam?.stage, index, Boolean(exam)]);
  const testLimit =
    style === "adaptive"
      ? ADAPTIVE_TESTS
      : style === "fresh"
        ? NEW_QUESTION_EXAMS
        : mode === "full"
          ? FREE_FULL_TESTS
          : FREE_SECTION_TESTS;
  const start = async () => {
    if ((style === "adaptive" && !hasPro) || starting) return;
    setStarting(true);
    setStartError("");
    try {
      setExam(
        style === "adaptive"
          ? await startPaid({ data: { mode, paper: Math.min(ADAPTIVE_TESTS, paper) } })
          : style === "fresh"
            ? createFreshExam(paper)
            : createFreeExam(mode, paper),
      );
      setResume(null);
      setIndex(0);
      setScoreSaved(false);
    } catch {
      setStartError(
        "An active Pro membership and a working connection are required to start this exam.",
      );
    } finally {
      setStarting(false);
    }
    setNow(Date.now());
  };
  const advance = useCallback(() => {
    if (transitionRef.current) return;
    transitionRef.current = true;
    setExam((current) => (current ? advanceExam(current) : current));
    setIndex(0);
    setNow(Date.now());
  }, []);
  useEffect(() => {
    if (exam && exam.stage < 5 && now >= exam.deadline && now > 0) advance();
  }, [exam?.stage, exam?.deadline, now, advance]);
  useEffect(() => {
    if (!exam || exam.stage !== 5 || scoreSaved) return;
    setScoreSaved(true);
    archiveExam(exam, userId);
    if (exam.privatePaper) return;
    let synced = false;
    try {
      synced = localStorage.getItem(syncKey) === exam.startedAt;
    } catch {}
    const questions = examQs(exam);
    const items = questions.map((q) => ({
      questionId: q.id,
      examDetail: q,
      skill: q.skill,
      question: q.prompt,
      picked:
        q.input === "choice"
          ? (q.choices[Number(exam.answers[q.id])] ?? "(skipped)")
          : (exam.answers[q.id] ?? "(skipped)"),
      correct: q.input === "choice" ? q.choices[Number(q.answer)]! : q.answer,
      ok: isCorrect(q, exam.answers[q.id]),
      seconds: exam.times?.[q.id] ?? 0,
      ...(q.input === "choice"
        ? {
            detail: {
              skill: q.skill,
              passage: q.passage,
              question: q.prompt,
              options: q.choices.map((text, i) => ({
                text,
                why:
                  i === Number(q.answer)
                    ? q.explanation
                    : `This option is incorrect. ${q.explanation}`,
              })),
              answer: Number(q.answer),
            },
            answerIndex: exam.answers[q.id] === undefined ? null : Number(exam.answers[q.id]),
          }
        : {}),
    }));
    const source =
      exam.mode === "rw"
        ? "Reading & Writing mock"
        : exam.mode === "math"
          ? "Math mock"
          : "Full SAT mock";
    recordAttempt(
      {
        id: exam.startedAt,
        source,
        at: exam.submittedAt ?? new Date().toISOString(),
        items,
      },
      userId,
    );
    if (synced || !userId || !isSupabaseConfigured()) return;
    void supabase
      .from("study_results")
      .insert({
        user_id: userId,
        source,
        items: JSON.parse(JSON.stringify(items)),
        created_at: exam.submittedAt ?? new Date().toISOString(),
      })
      .then(({ error }) => {
        if (error) console.warn("Could not sync exam report:", error.message);
        else localStorage.setItem(syncKey, exam.startedAt);
      });
  }, [exam?.stage, scoreSaved, userId]);

  if (!exam)
    return (
      <PageShell
        kicker="Exam Center"
        title="A clear head. A complete test."
        intro="Put your skills together in a focused section or the full SAT schedule. Your working and answers are saved as you go."
      >
        <nav aria-label="Exam center sections" className="lab-exam-shortcuts">
          <a href="#exam-simulator">Take a mock exam</a>

          <a href="#exam-library">1,000 free practice tests</a>
          <a href="#test-day-rehearsal">Test-day rehearsal</a>
        </nav>
        {resume && (resume.adaptive === false || hasPro) && resume.stage < 5 && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-moss/25 bg-moss/10 p-5">
            <span>
              <strong className="text-sm">You have an exam in progress.</strong>
              <span className="mt-1 block text-xs text-muted-foreground">
                {STAGES[resume.stage]?.name} · {STAGES[resume.stage]?.module} · saved{" "}
                {new Date(resume.startedAt).toLocaleDateString()}
              </span>
              {!resumable && (
                <span className="mt-2 block text-sm">
                  This attempt uses an older question set. Start a fresh attempt for the text
                  version.
                </span>
              )}
            </span>
            {resumable && (
              <button
                onClick={() => {
                  setIndex(resumeQuestionIndex(resumable));
                  setExam(resumable);
                  setResume(null);
                  setNow(Date.now());
                }}
                className="lab-button"
              >
                <Play size={14} />
                Resume exam
              </button>
            )}
          </div>
        )}
        {PRIVATE_PAPERS.length > 0 && (
          <section className="lab-card mb-6 p-5" aria-labelledby="local-practice-papers">
            <h2 id="local-practice-papers" className="font-display text-2xl">
              Local practice papers
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Timed practice from your local question pack. Scores stay on this device.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PRIVATE_PAPERS.map((paper) => (
                <button
                  key={paper.id}
                  className="lab-button-secondary"
                  onClick={() => {
                    const time = Date.now();
                    setExam(createPrivateExam(paper, time));
                    setIndex(0);
                    setResume(null);
                    setScoreSaved(false);
                    setNow(time);
                  }}
                >
                  <Play size={14} /> {paper.title}
                </button>
              ))}
            </div>
          </section>
        )}
        <section className="mb-6 rounded-2xl border border-line p-5">
          <div className="flex flex-wrap gap-3" aria-label="Exam type">
            <button
              className={style === "standard" ? "lab-button" : "lab-button-secondary"}
              onClick={() => setStyle("standard")}
            >
              Free · Non-adaptive
            </button>
            <button
              className={style === "adaptive" ? "lab-button" : "lab-button-secondary"}
              onClick={() => setStyle("adaptive")}
            >
              Pro · Adaptive
            </button>
            <button
              className={style === "fresh" ? "lab-button" : "lab-button-secondary"}
              onClick={() => {
                setStyle("fresh");
                setMode("full");
              }}
            >
              Free · New Questions
            </button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {style === "standard"
              ? "Take a complete practice test for free. Module 2 is always hard, regardless of your Module 1 score. Everyone sees the same questions for each test number."
              : style === "fresh"
                ? "Full-length exams with questions found in no other Preplira test. Module 2 has long Reading passages and multi-step Math, and is always hard."
                : "Module 2 adjusts to your performance in Module 1. An active Pro membership is required."}
          </p>
          {style === "adaptive" && (
            <p className="mt-2 text-xs text-muted-foreground">
              The harder Module 2 opens after at least{" "}
              {mode !== "math" &&
                `${ADAPTIVE_HARD_CUTOFFS.rw.correct}/${ADAPTIVE_HARD_CUTOFFS.rw.total} in Reading & Writing`}
              {mode === "full" && " and "}
              {mode !== "rw" &&
                `${ADAPTIVE_HARD_CUTOFFS.math.correct}/${ADAPTIVE_HARD_CUTOFFS.math.total} in Math`}
              . Each subject routes independently.
            </p>
          )}
          {
            <label className="mt-4 block text-sm">
              Practice test number
              <select
                className="lab-input mt-2 max-w-xs"
                value={Math.min(testLimit, paper)}
                onChange={(e) => setPaper(Number(e.target.value))}
              >
                {Array.from({ length: testLimit }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {style === "adaptive"
                      ? "Adaptive Test"
                      : style === "fresh"
                        ? "New Questions Exam"
                        : "Practice Test"}{" "}
                    {i + 1}
                  </option>
                ))}
              </select>
            </label>
          }
        </section>
        <ExamAccess paid={style === "adaptive"}>
          {startError && (
            <p role="alert" className="mb-4 text-sm text-tomato">
              {startError}
            </p>
          )}
          <div id="exam-simulator" className="scroll-mt-28 grid gap-5 xl:grid-cols-[1.6fr_1fr]">
            <section className="lab-card p-6 md:p-8">
              <div className="lab-eyebrow text-tomato">Choose your sitting</div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ["full", "Full SAT", "98 questions", "134 min + break"],
                    ["rw", "Reading & Writing", "54 questions", "64 minutes"],
                    ["math", "Math", "44 questions", "70 minutes"],
                  ] as const
                ).map(([value, title, count, duration]) => (
                  <button
                    key={value}
                    onClick={() => setMode(value)}
                    className={`rounded-2xl border p-5 text-left transition-all ${mode === value ? "border-tomato bg-tomato/5" : "border-line hover:border-ink"}`}
                  >
                    <span
                      className={`mb-4 grid size-5 place-items-center rounded-full border ${mode === value ? "border-tomato bg-tomato text-paper" : "border-line"}`}
                    >
                      {mode === value && <Check size={12} />}
                    </span>
                    <strong className="block text-sm">{title}</strong>
                    <span className="mt-3 block font-mono text-[10px] text-muted-foreground">
                      {count}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">{duration}</span>
                  </button>
                ))}
              </div>
              <div className="mt-7 grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                {[
                  style === "adaptive"
                    ? "Timed, adaptive modules"
                    : "Timed modules · hard Module 2",
                  "Flag and eliminate answers",
                  "Desmos + formula reference",
                  "Autosaved answers and notes",
                  "Question-by-question replay",
                  "Skill-based performance report",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check size={13} className="shrink-0 text-moss" />
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-8 border-t border-line pt-6">
                <button
                  disabled={starting}
                  onClick={() => void start()}
                  className="lab-button bg-tomato disabled:opacity-40"
                >
                  Start {mode === "full" ? "full SAT" : mode === "rw" ? "R&W" : "Math"} mock
                  <ArrowRight size={15} />
                </button>
                <p className="mt-3 text-xs leading-6 text-muted-foreground">
                  Find a quiet place. Submitted modules cannot be revisited. Starting a new exam
                  replaces your in-progress sitting.
                </p>
              </div>
            </section>
            <aside className="rounded-2xl bg-ink p-7 text-paper">
              <div className="lab-eyebrow text-butter">The sitting at a glance</div>
              <h2 className="mt-3 font-display text-2xl">One module at a time.</h2>
              {STAGES.filter((_, i) => mode === "full" || (mode === "rw" ? i < 2 : i >= 3)).map(
                (stage, i) => (
                  <div
                    key={stage.module + stage.name}
                    className="flex items-center justify-between gap-3 border-b border-paper/10 py-4"
                  >
                    <span className="text-xs">
                      {stage.name}
                      <span className="mt-1 block text-paper/50">{stage.module}</span>
                    </span>
                    <span className="font-mono text-[10px] text-butter">
                      {stage.seconds / 60} min {stage.count ? `· ${stage.count}Q` : ""}
                    </span>
                  </div>
                ),
              )}
              <p className="mt-5 text-xs leading-6 text-paper/55">
                Original practice questions. Unofficial skill accuracy; no claimed College Board
                scaled score.
              </p>
              <Link
                to="/real-exams"
                className="mt-4 inline-block text-xs font-semibold text-butter"
              >
                Browse all 1,000 free practice tests →
              </Link>
            </aside>
          </div>
        </ExamAccess>
        <CreditRules />
        <ExamLibrary />
        <TestDayRehearsal />
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <span className="text-sm text-muted-foreground">
            Need a smaller Reading & Writing check?
          </span>
          <div className="flex flex-wrap gap-5 text-xs font-semibold">
            <Link to="/diagnostic" className="text-tomato">
              10-question diagnostic →
            </Link>
            <Link to="/full-test">Short timed test →</Link>
          </div>
        </div>
        <section className="mt-9">
          <div className="flex items-center gap-2">
            <History size={18} className="text-tomato" />
            <h2 className="font-display text-2xl">Your exam history</h2>
          </div>
          {archive.length ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {archive.map((a) => {
                const qs = examQs(a);
                return (
                  <button
                    key={a.startedAt}
                    onClick={() => {
                      setExam(a);
                      setScoreSaved(true);
                    }}
                    className="lab-card flex items-center justify-between gap-3 p-5 text-left hover:bg-butter/15"
                  >
                    <span>
                      <strong className="block text-sm">
                        {a.mode === "rw" ? "R&W" : a.mode === "math" ? "Math" : "Full SAT"} mock
                      </strong>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {new Date(a.startedAt).toLocaleDateString()} · {qs.length} questions
                      </span>
                    </span>
                    <span className="font-mono text-xs text-moss">
                      {Math.round((100 * scoreOf(a, qs)) / Math.max(1, qs.length))}% →
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 lab-card p-6 text-sm text-muted-foreground">
              Your completed exams and replays will appear here. Start a sitting to build your
              history.
            </div>
          )}
        </section>
      </PageShell>
    );

  if (exam.adaptive !== false && !checkingPro && !hasPro)
    return (
      <PageShell kicker="Pro exams" title="Your saved exam is waiting.">
        <ProFeatureGate title="Continue your adaptive exam with Pro.">
          <span />
        </ProFeatureGate>
      </PageShell>
    );
  if (exam.adaptive !== false && checkingPro)
    return (
      <PageShell kicker="Pro exams" title="Checking your membership…">
        <p>Your saved exam stays on this device.</p>
      </PageShell>
    );
  if (exam.stage === 5) {
    const questions = examQs(exam);
    const correct = scoreOf(exam, questions);
    const segments = (
      [
        ["Reading & Writing", questions.filter((q) => q.section === "rw")],
        ["Math", questions.filter((q) => q.section === "math")],
      ] as const
    )
      .filter(([, qs]) => qs.length > 0)
      .map(([name, qs]) => ({
        name,
        correct: scoreOf(exam, qs),
        total: qs.length,
      }));
    const practiceScore = segments.reduce(
      (sum, section) => sum + practiceSectionScore(section.correct, section.total),
      0,
    );
    const skills = [...new Set(questions.map((q) => q.skill))];
    const missedCount = questions.length - correct;
    return (
      <div className="min-h-screen bg-paper px-5 py-10 text-ink">
        <div className="mx-auto max-w-5xl">
          <Link to="/dashboard" className="text-sm font-semibold text-tomato">
            ← My dashboard
          </Link>
          <h1 className="mt-5 font-display text-5xl font-bold">Exam complete. Time to improve.</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            The practice estimate converts raw accuracy to a 200–800 score for each subject. College
            Board uses its own scoring method.
          </p>
          {exam.privatePaper ? (
            <p className="mt-3 text-sm text-muted-foreground">
              {exam.privatePaper} · Saved on this device
            </p>
          ) : (
            <ExamCreditReceipt exam={exam} />
          )}
          <section
            className="mt-6 rounded-2xl border border-line bg-card p-6"
            aria-label="Estimated practice score"
          >
            <h2 className="text-sm font-semibold text-muted-foreground">
              Estimated practice score
            </h2>
            <p className="mt-2 font-display text-5xl font-bold">
              {practiceScore}{" "}
              <span className="text-xl text-muted-foreground">/ {800 * segments.length}</span>
            </p>
            {segments.length === 2 && (
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {segments.map(({ name, correct, total }) => (
                  <li key={name}>
                    {name} <strong>{practiceSectionScore(correct, total)} / 800</strong>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Metric
              name="Total accuracy"
              value={`${Math.round((correct / questions.length) * 100)}%`}
            />
            {segments.map(({ name, correct, total }) => (
              <Metric key={name} name={name} value={correct + " / " + total} />
            ))}
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.5fr]">
            <div className="rounded-2xl bg-card p-6">
              <h2 className="font-display text-2xl font-semibold">Performance by skill</h2>
              {skills.map((skill) => {
                const qs = questions.filter((q) => q.skill === skill);
                return (
                  <div key={skill} className="mt-4">
                    <div className="flex justify-between gap-2 text-sm">
                      <span>{skill}</span>
                      <span>
                        {scoreOf(exam, qs)}/{qs.length}
                      </span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-ink/10">
                      <div
                        className="h-2 rounded-full bg-moss"
                        style={{ width: `${(scoreOf(exam, qs) / qs.length) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-2xl bg-card p-6">
              <h2 className="font-display text-2xl font-semibold">Question-by-question review</h2>
              <div className="mt-4 max-h-[540px] space-y-2 overflow-y-auto">
                {questions.map((original, i) => {
                  const display = textForSavedPacketQuestion(original);
                  const q = display ?? original;
                  return (
                    <details key={q.id} className="rounded-xl border border-line p-3">
                      <summary className="cursor-pointer text-sm font-semibold">
                        {isCorrect(q, exam.answers[q.id]) ? "✓" : "✗"} Question {i + 1} · {q.skill}
                      </summary>
                      {q.source && <p className="mt-2 text-xs text-muted-foreground">{q.source}</p>}
                      <p className="mt-2 whitespace-pre-wrap text-sm">{q.passage}</p>
                      {!display ? (
                        <p className="mt-2 text-sm text-muted-foreground">
                          This archived question’s text is unavailable.
                        </p>
                      ) : q.artwork ? (
                        <img
                          className="mt-2 max-w-full rounded-md bg-white"
                          src={q.artwork}
                          alt={q.prompt}
                        />
                      ) : (
                        <p className="mt-2 whitespace-pre-wrap text-sm">
                          {q.section === "math" ? formatMathNotation(q.prompt) : q.prompt}
                        </p>
                      )}
                      <GeometryDiagram question={q} />
                      <p className="mt-2 text-sm">
                        Your answer:{" "}
                        {q.input === "number"
                          ? (exam.answers[q.id] ?? "Skipped")
                          : (q.choices[Number(exam.answers[q.id])] ?? "Skipped")}
                      </p>
                      <p className="text-sm font-semibold">
                        Correct: {q.input === "number" ? q.answer : q.choices[Number(q.answer)]}
                      </p>
                      <p className="mt-1 text-sm leading-7 text-muted-foreground">
                        {q.section === "math" ? formatMathNotation(q.explanation) : q.explanation}
                      </p>
                      <p className="mt-2 font-mono text-[10px] text-muted-foreground">
                        Time spent: {time(exam.times?.[q.id] ?? 0)}
                      </p>
                    </details>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => {
                try {
                  localStorage.removeItem(storageKey);
                } catch {}
                setArchive(readExamArchive(userId));
                setExam(null);
                setResume(null);
                setScoreSaved(false);
              }}
              className="rounded-full bg-tomato px-6 py-3 font-bold text-paper"
            >
              Take another exam
            </button>
            <Link to="/dashboard" className="rounded-full border border-ink px-6 py-3 font-bold">
              Dashboard →
            </Link>
            {missedCount > 0 && !exam.privatePaper && (
              <Link
                to="/dashboard"
                search={{ view: "revision", ai: true, exam: exam.startedAt }}
                hash="ai-mistake-lab"
                onClick={() => archiveExam(exam, userId)}
                className="rounded-full border border-ink px-6 py-3 font-bold"
              >
                Send {missedCount} {missedCount === 1 ? "mistake" : "mistakes"} to AI Mistake Lab →
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }
  const left = Math.max(0, Math.ceil((exam.deadline - now) / 1000));
  if (exam.stage === 2) return <ExamBreak remaining={left} onContinue={advance} />;
  if (!exam.modules[exam.stage]?.[index]) return <p>Loading the module…</p>;
  return (
    <ExamWorkspace
      key={exam.startedAt}
      exam={exam}
      index={index}
      remaining={left}
      onChange={(edit) => setExam((old) => (old ? edit(old) : old))}
      onNavigate={(next) => {
        setIndex(next);
        setExam((old) => (old ? { ...old, questionIndex: next } : old));
      }}
      onSubmit={advance}
      onExit={() => {
        setResume(exam);
        setExam(null);
      }}
    />
  );
}

function Metric({ name, value }: { name: string; value: string }) {
  return (
    <div className="rounded-2xl bg-card p-6">
      <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{name}</div>
      <div className="mt-2 font-display text-4xl font-bold">{value}</div>
    </div>
  );
}

function ExamAccess({ paid, children }: { paid: boolean; children: import("react").ReactNode }) {
  return paid ? (
    <ProFeatureGate title="A full adaptive sitting, with room to review.">
      {children}
    </ProFeatureGate>
  ) : (
    <>{children}</>
  );
}
