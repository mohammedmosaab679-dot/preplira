import { ExamFigureView } from "@/components/ExamFigureView";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ExamWorkspace, ExamBreak, examTime as time } from "@/components/ExamWorkspace";
import { GeometryDiagram } from "@/components/GeometryDiagram";
import { formatMathNotation } from "@/components/MathNotation";
import { difficultyAdjustedScore, roundSectionEstimate } from "@/lib/practice-score";
import { ADAPTIVE_HARD_CUTOFFS, isCorrect } from "@/lib/exam-bank";
import { textForSavedPacketQuestion } from "@/lib/exact-math-packet";
import { PRIVATE_FULL_PAPERS, createPrivateExam } from "@/lib/private-question-pack";
import { ExamCreditReceipt } from "@/components/ExamCreditReceipt";
import { CreditRules } from "@/components/CreditRules";
import { PageShell } from "@/components/PageShell";
import { ExamLibrary } from "@/components/ExamLibrary";
import { ExamScoreHeader } from "@/components/ExamScoreHeader";
import { QuickStartExam, WeeklyBenchmark } from "@/components/ExamDiscovery";
import { TestDayRehearsal } from "@/components/TestDayRehearsal";
import { TestDayChoice } from "@/components/TestDayChoice";
import {
  advanceExam,
  prepareRealisticExam,
  adaptiveFormLimit,
  markForSolidGeometry,
  createFreeExam,
  createFreshExam,
  NEW_QUESTION_EXAMS,
  FREE_FULL_TESTS,
  FREE_TEST_TOTAL,
  freeFormLimit,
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
import { ArrowRight, Check, History, Play, SlidersHorizontal, Wrench } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useStudyHistory } from "@/hooks/use-study-history";
import { SatScoreEstimate } from "@/components/SatScoreEstimate";
import { CONFIDENCE } from "@/lib/confidence";
import { ExamPacingReplay, ReviewQuestionLink } from "@/components/ExamPacingReplay";
import { QuestionReviewActions } from "@/components/QuestionReviewActions";
import { examConfidence } from "@/lib/exam-engine";
import { SmartRedo } from "@/components/SmartRedo";
import { ChoiceReview } from "@/components/ChoiceReview";
import { wrongChoiceReason } from "@/lib/choice-review";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { useServerFn } from "@tanstack/react-start";
import { startFreeAdaptiveExam, startProExam } from "@/lib/pro-exams.functions";
import { FREE_ADAPTIVE_TESTS, isFreeAdaptivePaper } from "@/lib/free-adaptive";
import { useProAccess } from "@/hooks/use-pro-access";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { recordSeenExamQuestion } from "@/lib/fresh-test";
import { BENCHMARK_PREFIX } from "@/lib/weekly-benchmark";
import { pacingReplay } from "@/lib/exam-pacing";
import { createDatedPracticeExam } from "@/lib/dated-practice-exam";
import { PdfExamStudio } from "@/components/PdfExamStudio";
import { ModuleTwoSimulator } from "@/components/ModuleTwoSimulator";
import { ExamCenterShortcuts } from "@/components/ExamCenterShortcuts";
import {
  TIMED_DATED_FORMS,
  DECEMBER_FORECAST_FORM,
  datedFormNotice,
  datedFormTitle,
  type DatedFormId,
} from "@/lib/dated-practice-content";

type ExamStyle = "standard" | "adaptive" | "fresh";

export const Route = createFileRoute("/mock-exam")({
  validateSearch: (
    search: Record<string, unknown>,
  ): {
    mode?: ExamMode;
    style?: ExamStyle;
    paper?: number;
    benchmark?: string;
    dated?: DatedFormId;
    /** Set by a test card: start that test straight away instead of showing its options. */
    start?: true;
  } => ({
    ...(search["start"] === true || search["start"] === "true" || search["start"] === 1
      ? { start: true as const }
      : {}),
    ...(["full", "rw", "math"].includes(String(search["mode"]))
      ? { mode: search["mode"] as ExamMode }
      : {}),
    style:
      search["style"] === "adaptive"
        ? "adaptive"
        : search["style"] === "fresh"
          ? "fresh"
          : "standard",
    // Clamped to the number of free tests in the page itself, which keeps the exam engine
    // out of the bundle every page loads.
    paper: Math.max(1, Math.floor(Number(search["paper"])) || 1),
    // Past-paper practice was withdrawn; only the December forecast is still offered here.
    // Earlier past-paper attempts keep grading from their seeds.
    ...(search["dated"] === DECEMBER_FORECAST_FORM.id
      ? { dated: search["dated"] as DatedFormId }
      : {}),
    ...(typeof search["benchmark"] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(search["benchmark"])
      ? { benchmark: search["benchmark"] }
      : {}),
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

/** A free practice test number within the tests that exist. */
const freePaper = (paper: number | undefined) => Math.min(FREE_FULL_TESTS, paper ?? 1);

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
  const studyHistory = useStudyHistory();
  const storageKey = progressStorageKey(STORAGE_KEY, userId);
  const syncKey = progressStorageKey("sel:last-synced-exam", userId);
  const search = Route.useSearch();
  const selectedDated = TIMED_DATED_FORMS.find((form) => form.id === search.dated);
  const isForecast = selectedDated?.id === DECEMBER_FORECAST_FORM.id;
  const { allowed: hasPro, checking: checkingPro } = useProAccess();
  const startPaid = useServerFn(startProExam);
  const startFreeAdaptive = useServerFn(startFreeAdaptiveExam);
  const [starting, setStarting] = useState(false),
    [startError, setStartError] = useState("");

  const [exam, setExam] = useState<ExamState | null>(null);
  const [resume, setResume] = useState<ExamState | null>(null);
  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(0);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [mode, setMode] = useState<ExamMode>(Route.useSearch().mode ?? "full");
  const [style, setStyle] = useState<ExamStyle>(Route.useSearch().style ?? "standard");
  const [paper, setPaper] = useState(freePaper(Route.useSearch().paper));
  const [archive, setArchive] = useState<ExamState[]>([]);
  const [untimed, setUntimed] = useState(false);
  const resumable = resume && resumeWithPacketText(resume);
  useEffect(() => {
    if (!exam) {
      setMode(search.mode ?? "full");
      setStyle(search.style ?? "standard");
      setPaper(freePaper(search.paper));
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
    const sitting = exam.startedAt;
    const stage = exam.stage;
    if (!id) return undefined;
    const timer = setInterval(
      () =>
        setExam((old) =>
          old &&
          document.visibilityState !== "hidden" &&
          old.startedAt === sitting &&
          old.stage === stage
            ? { ...old, times: { ...old.times, [id]: (old.times?.[id] ?? 0) + 1 } }
            : old,
        ),
      1000,
    );
    return () => clearInterval(timer);
  }, [exam?.stage, index, Boolean(exam)]);
  const currentQuestion = exam?.modules[exam.stage]?.[index];
  useEffect(() => {
    if (currentQuestion && exam && exam.stage < 5 && !exam.privatePaper) {
      recordSeenExamQuestion(currentQuestion, userId);
    }
  }, [currentQuestion, exam?.stage, userId]);

  // Leaving the exam (save and exit, results, or another page) also leaves fullscreen; the break keeps it.
  const inExam = Boolean(exam) && (exam?.stage ?? 5) < 5;
  const wasInExam = useRef(false);
  useEffect(() => {
    const leave = () => {
      if (document.fullscreenElement) void document.exitFullscreen?.().catch(() => {});
    };
    if (wasInExam.current && !inExam) leave();
    wasInExam.current = inExam;
  }, [inExam]);
  useEffect(
    () => () => {
      if (wasInExam.current && document.fullscreenElement)
        void document.exitFullscreen?.().catch(() => {});
    },
    [],
  );

  function startSession(next: ExamState) {
    next = prepareRealisticExam(next);
    window.scrollTo(0, 0);
    setExam(next);
    setResume(null);
    setIndex(0);
    setScoreSaved(false);
    setNow(Date.now());
  }

  // A test card asks to start its test at once; wait until the chosen test and Pro status are known.
  const autoStarted = useRef(false);
  const [choosing, setChoosing] = useState(false);
  useEffect(() => {
    if (!search.start || exam || autoStarted.current || checkingPro) return;
    if (
      mode !== (search.mode ?? "full") ||
      style !== search.style ||
      paper !== freePaper(search.paper)
    )
      return;
    autoStarted.current = true;
    setChoosing(true);
    // Drop the start flag from the address, so a reload resumes this sitting instead of starting another.
    const url = new URL(window.location.href);
    url.searchParams.delete("start");
    window.history.replaceState(window.history.state, "", url);
  }, [
    search.start,
    search.mode,
    search.style,
    search.paper,
    mode,
    style,
    paper,
    checkingPro,
    exam,
  ]);

  // Without Pro, full-length Adaptive Tests 1–50 are free for signed-in students.
  const freeAdaptive =
    style === "adaptive" &&
    !hasPro &&
    isFreeAdaptivePaper(mode, Math.min(adaptiveFormLimit(mode), paper));
  const testLimit =
    style === "adaptive"
      ? adaptiveFormLimit(mode)
      : style === "fresh"
        ? NEW_QUESTION_EXAMS
        : freeFormLimit(mode);
  const start = async () => {
    if ((style === "adaptive" && !hasPro && !(freeAdaptive && userId)) || starting) return;
    setStarting(true);
    setStartError("");
    try {
      const chosen =
        style === "adaptive"
          ? markForSolidGeometry(
              hasPro
                ? await startPaid({
                    data: { mode, paper: Math.min(adaptiveFormLimit(mode), paper) },
                  })
                : await startFreeAdaptive({ data: { paper } }),
            )
          : style === "fresh"
            ? createFreshExam(paper)
            : markForSolidGeometry(createFreeExam(mode, paper));
      startSession(untimed ? { ...chosen, untimed: true } : chosen);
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
    if (!exam || exam.stage >= 5) return;
    // An untimed sitting never ends a module on the clock, and it skips the break.
    if (exam.untimed ? exam.stage === 2 : now >= exam.deadline && now > 0) advance();
  }, [exam?.stage, exam?.deadline, exam?.untimed, now, advance]);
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
      ...(exam.answers[q.id]?.trim() && examConfidence(exam, q.id)
        ? { confidence: examConfidence(exam, q.id)! }
        : {}),
      ...(q.input === "choice"
        ? {
            detail: {
              skill: q.skill,
              passage: q.passage,
              question: q.prompt,
              options: q.choices.map((text, i) => ({
                text:
                  q.choiceFigures?.[i]?.kind === "coordinate"
                    ? text + ": " + q.choiceFigures[i].description
                    : text,
                why:
                  i === Number(q.answer)
                    ? q.explanation
                    : wrongChoiceReason(q, i) + " " + q.explanation,
              })),
              answer: Number(q.answer),
            },
            answerIndex: exam.answers[q.id] === undefined ? null : Number(exam.answers[q.id]),
          }
        : {}),
    }));
    const completedDated = TIMED_DATED_FORMS.find((form) => form.id === exam.datedForm);
    const source = exam.moduleTwoDrill
      ? `${exam.moduleTwoLevel ? "Extreme" : "Hard"} Module 2 drill · ${exam.moduleTwoDrill === "rw" ? "Reading & Writing" : "Math"}`
      : completedDated
        ? datedFormTitle(completedDated)
        : exam.benchmarkWeek
          ? BENCHMARK_PREFIX + exam.benchmarkWeek
          : exam.mode === "rw"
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
        kicker={
          isForecast
            ? "Free forecast exam"
            : selectedDated
              ? "Past-paper practice"
              : "Practice tests"
        }
        title={selectedDated ? datedFormTitle(selectedDated) : "Exams"}
        intro={
          selectedDated
            ? datedFormNotice(selectedDated)
            : "Full practice tests, timed like the real SAT. Your answers save as you go."
        }
      >
        {choosing && (
          <TestDayChoice
            title={
              (style === "fresh"
                ? "New Questions Exam "
                : (style === "adaptive" ? "Adaptive " : "") +
                  (mode === "rw" ? "English" : mode === "math" ? "Math" : "Full-length") +
                  " Practice Test ") + paper
            }
            onCancel={() => setChoosing(false)}
            onChoose={(testDay) => {
              try {
                window.localStorage.setItem("preplira-test-day-mode", testDay ? "1" : "0");
              } catch {
                /* The exam still starts; Test day can be turned on inside it. */
              }
              if (testDay) void document.documentElement.requestFullscreen?.().catch(() => {});
              setChoosing(false);
              void start();
            }}
          />
        )}
        {selectedDated && (
          <section id="dated-practice" className="lab-card mb-6 scroll-mt-28 p-6">
            <p className="text-base">{selectedDated.focus}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Full-length · 98 questions · 134 minutes plus a 10-minute break
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className="lab-button"
                onClick={() => startSession(createDatedPracticeExam(selectedDated.id))}
              >
                Start this practice exam
              </button>
              <Link to="/december-outlook" className="lab-button-secondary">
                Read the December forecast
              </Link>
            </div>
          </section>
        )}
        {resume &&
          (resume.adaptive === false || resume.freeAdaptive || hasPro) &&
          resume.stage < 5 && (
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
        {!selectedDated && <ExamScoreHeader />}
        {!selectedDated && PRIVATE_FULL_PAPERS.length > 0 && (
          <section className="lab-card mb-6 p-5" aria-labelledby="past-papers">
            <h2 id="past-papers" className="font-display text-2xl">
              Past papers
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Full-length SAT practice. Scores stay on this device.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {PRIVATE_FULL_PAPERS.map((paper) => (
                <li key={paper.id}>
                  <button
                    type="button"
                    className="lab-button-secondary h-full w-full justify-start text-left"
                    onClick={() => startSession(createPrivateExam(paper))}
                  >
                    <Play size={14} className="shrink-0" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block">{paper.title}</span>
                      {paper.assembled && (
                        <span className="block text-xs font-normal text-muted-foreground">
                          Mixed-source practice
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        {!selectedDated && <ExamLibrary />}
        {!selectedDated && (
          <div id="quick-start" className="scroll-mt-28">
            <QuickStartExam key={userId ?? "guest"} userId={userId} onStart={startSession} />
          </div>
        )}
        {!selectedDated && (
          <ExamToolsFold>
            <ExamCenterShortcuts />
            <ModuleTwoSimulator onStart={startSession} />
            <PdfExamStudio onStart={startSession} />
            <TestDayRehearsal />
          </ExamToolsFold>
        )}
        <details
          className="exam-fold mb-6"
          open={Boolean(
            selectedDated ||
            search.benchmark ||
            search.mode ||
            search.style !== "standard" ||
            (search.paper ?? 1) > 1,
          )}
        >
          <summary>
            <span className="exam-fold-icon" aria-hidden="true">
              <SlidersHorizontal size={18} />
            </span>
            <span className="exam-fold-text">
              <strong>More test options</strong>
              <small>
                Pick an exact test number, take a Pro adaptive test that changes with your answers,
                or join this week’s benchmark to compare with others.
              </small>
            </span>
            <span className="exam-fold-open">Show</span>
          </summary>
          <div className="mt-5">
            <WeeklyBenchmark requestedWeek={search.benchmark} onStart={startSession} />
            <section className="mb-6 rounded-2xl border border-line p-5">
              <div className="flex flex-wrap gap-3" aria-label="Exam type">
                <button
                  className={style === "standard" ? "lab-button" : "lab-button-secondary"}
                  onClick={() => setStyle("standard")}
                >
                  Free practice test
                </button>
                <button
                  className={style === "adaptive" ? "lab-button" : "lab-button-secondary"}
                  onClick={() => setStyle("adaptive")}
                >
                  Adaptive test (Pro)
                </button>
                <button
                  className={style === "fresh" ? "lab-button" : "lab-button-secondary"}
                  onClick={() => {
                    setStyle("fresh");
                    setMode("full");
                  }}
                >
                  New-question test (free)
                </button>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {style === "standard"
                  ? "A free full practice test. Everyone who picks the same test number gets the same questions, so you can compare with friends."
                  : style === "fresh"
                    ? "Full-length tests made only of questions that appear in no other Preplira test."
                    : `Like the real SAT, the second module gets harder or easier depending on how you did in the first. Full-length Adaptive Tests 1–${FREE_ADAPTIVE_TESTS} are free with a free account; the rest are included with Pro.`}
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
                        {style === "adaptive" && !hasPro && isFreeAdaptivePaper(mode, i + 1)
                          ? " · free"
                          : ""}
                      </option>
                    ))}
                  </select>
                </label>
              }
            </section>
            <ExamAccess
              paid={style === "adaptive" && !freeAdaptive}
              signIn={style === "adaptive" && freeAdaptive && !userId}
            >
              {startError && (
                <p role="alert" className="mb-4 text-sm text-tomato">
                  {startError}
                </p>
              )}
              <div id="exam-simulator" className="scroll-mt-28 grid gap-5 xl:grid-cols-[1.6fr_1fr]">
                <section className="lab-card p-6 md:p-8">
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
                        <span className="mt-3 block font-mono text-[11px] text-muted-foreground">
                          {count}
                        </span>
                        <span className="mt-1 block text-xs text-muted-foreground">{duration}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-7 grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                    {[
                      (untimed ? "Untimed" : "Timed") +
                        (style === "adaptive" ? ", adaptive modules" : " modules · hard Module 2"),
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
                  <div className="mt-7" role="radiogroup" aria-label="Timing">
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          [false, "Timed"],
                          [true, "Untimed"],
                        ] as const
                      ).map(([value, label]) => (
                        <button
                          key={label}
                          role="radio"
                          aria-checked={untimed === value}
                          className={`${untimed === value ? "lab-button" : "lab-button-secondary"} px-3 py-1.5 text-xs`}
                          onClick={() => setUntimed(value)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-xs leading-6 text-muted-foreground">
                      {untimed
                        ? "No clock: take as long as you need on each module and submit it when you are ready. The break is skipped. Good for learning, but your pace will not match test day."
                        : "Real SAT timing: each module ends when its time runs out, with a 10-minute break between sections."}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-line pt-6">
                    <button
                      disabled={starting}
                      onClick={() => void start()}
                      className="lab-button bg-tomato disabled:opacity-40"
                    >
                      Start {untimed ? "untimed " : ""}
                      {mode === "full" ? "full SAT" : mode === "rw" ? "R&W" : "Math"} mock
                      <ArrowRight size={15} />
                    </button>
                    <p className="mt-3 text-xs leading-6 text-muted-foreground">
                      Find a quiet place. Submitted modules cannot be revisited. Starting a new exam
                      replaces your in-progress sitting.
                    </p>
                  </div>
                </section>
                <aside className="rounded-2xl bg-ink p-7 text-paper">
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
                        <span className="font-mono text-[11px] text-butter">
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
                    Browse all {FREE_TEST_TOTAL.toLocaleString("en-US")} free practice tests →
                  </Link>
                </aside>
              </div>
            </ExamAccess>
            <CreditRules />
          </div>
        </details>
        {selectedDated && <ExamLibrary />}
        {selectedDated && <TestDayRehearsal />}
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

  if (exam.adaptive !== false && !exam.freeAdaptive && !checkingPro && !hasPro)
    return (
      <PageShell kicker="Pro exams" title="Your saved exam is waiting.">
        <ProFeatureGate title="Continue your adaptive exam with Pro.">
          <span />
        </ProFeatureGate>
      </PageShell>
    );
  if (exam.adaptive !== false && !exam.freeAdaptive && checkingPro)
    return (
      <PageShell kicker="Pro exams" title="Checking your membership…">
        <p>Your saved exam stays on this device.</p>
      </PageShell>
    );
  if (exam.stage === 5) {
    const replay = pacingReplay(exam);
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
        estimatedScore: roundSectionEstimate(
          difficultyAdjustedScore(
            qs.map((q) => ({ difficulty: q.difficulty, ok: isCorrect(q, exam.answers[q.id]) })),
          ),
        ),
      }));
    const practiceScore = segments.reduce((sum, section) => sum + section.estimatedScore, 0);
    const skills = [...new Set(questions.map((q) => q.skill))];
    const missedCount = questions.length - correct;
    const dated = TIMED_DATED_FORMS.find((form) => form.id === exam.datedForm);
    return (
      <div className="min-h-screen bg-paper px-5 py-10 text-ink">
        <div className="mx-auto max-w-5xl">
          <Link to="/dashboard" className="text-sm font-semibold text-tomato">
            ← My dashboard
          </Link>
          <h1 className="mt-5 font-display text-5xl font-bold">
            {exam.moduleTwoDrill
              ? `${exam.moduleTwoLevel ? "Extreme" : "Hard"} Module 2 complete.`
              : "Exam complete. Time to improve."}
          </h1>
          {dated && (
            <p className="mt-3 text-sm">
              <strong>{datedFormTitle(dated)}</strong> · {datedFormNotice(dated)}
            </p>
          )}
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Each section estimate uses Preplira scoring and considers both correctness and question
            difficulty. Scores range from 200 to 800 per section.
          </p>
          {exam.moduleTwoDrill ? (
            <p className="mt-3 text-sm text-muted-foreground">
              One Module 2 is not a whole section, so there is no 200–800 score.{" "}
              {exam.moduleTwoLevel
                ? "This module is built from the hardest questions in each skill, tougher than the real thing on purpose. Getting most of it right means you are ready for 750+."
                : "On the real SAT, getting most of this module right is what puts a section score above 700."}
            </p>
          ) : exam.privatePaper ? (
            <p className="mt-3 text-sm text-muted-foreground">
              {exam.privatePaper} · Saved on this device
            </p>
          ) : (
            <ExamCreditReceipt exam={exam} />
          )}
          {!exam.moduleTwoDrill && (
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
                  {segments.map(({ name, estimatedScore }) => (
                    <li key={name}>
                      {name} <strong>{estimatedScore} / 800</strong>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Metric
              name="Total accuracy"
              value={`${Math.round((correct / questions.length) * 100)}%`}
            />
            {segments.map(({ name, correct, total }) => (
              <Metric key={name} name={name} value={correct + " / " + total} />
            ))}
          </div>
          {!exam.privatePaper && <SatScoreEstimate history={studyHistory} />}
          {(replay.guessed > 0 || replay.uncertainCorrect > 0 || replay.confidentMisses > 0) && (
            <section className="mt-6 rounded-2xl border border-line bg-card p-6">
              <h2 className="font-display text-2xl font-semibold">Confidence check</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {replay.guessed} correct guesses · {replay.uncertainCorrect} correct but unsure ·{" "}
                {replay.confidentMisses} confident misses
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {replay.rows
                  .filter((row) => row.guessed || row.uncertainCorrect || row.confidentMiss)
                  .map((row) => (
                    <li key={row.question.id}>
                      <ReviewQuestionLink id={row.question.id}>
                        {STAGES[row.stage]?.name} {STAGES[row.stage]?.module}, Q{row.number}
                      </ReviewQuestionLink>
                    </li>
                  ))}
              </ul>
            </section>
          )}
          {!exam.privatePaper && <SmartRedo key={exam.startedAt} exam={exam} userId={userId} />}
          <section className="mt-6 rounded-2xl bg-card p-6">
            <h2 className="font-display text-2xl font-semibold">How you used your time</h2>
            <ExamPacingReplay replay={replay} />
            {replay.focus.length > 0 && !exam.privatePaper && (
              <Link
                to="/dashboard"
                search={{ view: "revision", exam: exam.startedAt, focus: "pacing" }}
                hash="pacing-drill"
                onClick={() => archiveExam(exam, userId)}
                className="lab-button-secondary mt-4"
              >
                Open pacing drill in Mistake Lab
              </Link>
            )}
          </section>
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
                  const confidence = exam.answers[q.id]?.trim()
                    ? examConfidence(exam, q.id)
                    : undefined;
                  return (
                    <details
                      id={`review-${q.id}`}
                      key={q.id}
                      className="scroll-mt-4 rounded-xl border border-line p-3"
                    >
                      <summary className="cursor-pointer text-sm font-semibold">
                        {isCorrect(q, exam.answers[q.id]) ? "✓" : "✗"} Question {i + 1} · {q.skill}
                        {confidence && <> · {CONFIDENCE[confidence]}</>}
                      </summary>
                      {q.source && <p className="mt-2 text-xs text-muted-foreground">{q.source}</p>}
                      {q.sourceReferences && (
                        <ul aria-label="Question sources" className="mt-1 space-y-1 text-xs">
                          {q.sourceReferences.map(({ label, url }) => (
                            <li key={url}>
                              <a
                                className="underline"
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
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
                      {q.choiceFigures?.[Number(q.answer)] && (
                        <ExamFigureView figure={q.choiceFigures[Number(q.answer)]!} />
                      )}
                      {display && !exam.privatePaper && q.input === "choice" && (
                        <ChoiceReview question={q} picked={exam.answers[q.id]} />
                      )}
                      <p className="mt-1 text-sm leading-7 text-muted-foreground">
                        {q.section === "math" ? formatMathNotation(q.explanation) : q.explanation}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                        Time spent: {time(exam.times?.[q.id] ?? 0)}
                      </p>
                      {display && !exam.privatePaper && (
                        <QuestionReviewActions
                          question={q}
                          exclude={questions}
                          userId={userId}
                          location={
                            exam.catalogForm
                              ? "Practice Test " + exam.catalogForm
                              : (exam.datedForm ?? exam.benchmarkWeek ?? "Exam review")
                          }
                        />
                      )}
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
      remaining={exam.untimed ? null : left}
      onChange={(edit) => setExam((old) => (old ? edit(old) : old))}
      onNavigate={(next) => {
        setIndex(next);
        setExam((old) => (old ? { ...old, questionIndex: next } : old));
      }}
      onSubmit={advance}
      onConfidence={(id, value) =>
        setExam((old) => {
          if (!old) return old;
          const confidence = { ...old.confidence };
          if (value) confidence[id] = value;
          else delete confidence[id];
          return { ...old, confidence, unsure: (old.unsure ?? []).filter((entry) => entry !== id) };
        })
      }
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

function ExamAccess({
  paid,
  signIn,
  children,
}: {
  paid: boolean;
  signIn: boolean;
  children: import("react").ReactNode;
}) {
  if (signIn)
    return (
      <section className="lab-card p-6">
        <h2 className="font-display text-2xl">Sign in to take this adaptive test free.</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Full-length Adaptive Tests 1–{FREE_ADAPTIVE_TESTS} are free with a free account.
        </p>
        <Link
          to="/auth"
          search={{ returnTo: "/mock-exam?style=adaptive" }}
          className="lab-button mt-4"
        >
          Log in or create a free account
        </Link>
      </section>
    );
  return paid ? (
    <ProFeatureGate title="Adaptive practice is included in Pro.">{children}</ProFeatureGate>
  ) : (
    <>{children}</>
  );
}

const FOLDED_TOOLS = ["#module-two", "#pdf-exam", "#exam-tools"];

/** Module 2 drills, PDF import and the rest, folded under the test list; opens for links that point inside. */
function ExamToolsFold({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const open = () => {
      if (!FOLDED_TOOLS.includes(window.location.hash) || !ref.current) return;
      ref.current.open = true;
      document.querySelector(window.location.hash)?.scrollIntoView();
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return (
    <details ref={ref} id="exam-tools" className="exam-fold mb-4 scroll-mt-28">
      <summary>
        <span className="exam-fold-icon" aria-hidden="true">
          <Wrench size={18} />
        </span>
        <span className="exam-fold-text">
          <strong>More exam tools</strong>
          <small>
            Practise just the hard Module 2, turn a PDF test into a timed exam, or rehearse test day
            from check-in to the break.
          </small>
        </span>
        <span className="exam-fold-open">Show</span>
      </summary>
      <div className="mt-5">{children}</div>
    </details>
  );
}
