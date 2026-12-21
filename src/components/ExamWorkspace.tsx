import { ExamFigureView } from "./ExamFigureView";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calculator,
  Check,
  ChevronDown,
  Grid2X2,
  Highlighter,
  Lock,
  LogOut,
  Maximize2,
  Minimize2,
  NotebookPen,
  RotateCcw,
  Strikethrough,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FormulaReference } from "@/components/ExamCalculator";
import { CalculatorDock } from "@/components/CalculatorDock";
import { GeometryDiagram } from "@/components/GeometryDiagram";
import { formatMathNotation } from "@/components/MathNotation";
import { ConfidenceCheck } from "./ConfidenceCheck";
import type { Confidence } from "@/lib/confidence";
import { examConfidence, STAGES, type ExamState } from "@/lib/exam-engine";
import type { ExamHighlight } from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";

export const examTime = (seconds: number) =>
  `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.max(0, seconds) % 60).padStart(2, "0")}`;
export const hasExamAnswer = (exam: Pick<ExamState, "answers">, id: string) =>
  Boolean(exam.answers[id]?.trim());

type WorkspaceQuestion = Omit<ExamQuestion, "answer" | "explanation">;
export type WorkspaceState = Pick<
  ExamState,
  | "stage"
  | "answers"
  | "flags"
  | "excluded"
  | "notes"
  | "highlights"
  | "startedAt"
  | "unsure"
  | "confidence"
> & {
  modules: Record<string, WorkspaceQuestion[]>;
};

type Props<T extends WorkspaceState> = {
  exam: T;
  index: number;
  remaining: number | null;
  onChange: (edit: (old: T) => T) => void;
  onNavigate: (index: number) => void;
  onSubmit: () => void;
  onExit: () => void;
  onPause?: () => void;
  paused?: boolean;
  onConfidence?: (id: string, value: Confidence | undefined) => void;
  session?: {
    name: string;
    module: string;
    single?: boolean;
    shared?: boolean;
  };
  onCheckpoint?: () => Promise<void>;
  error?: string;
};
type Panel = "directions" | "questions" | "notes" | "exit" | "submit" | null;

function markedText(
  text: string,
  area: ExamHighlight["area"],
  highlights: ExamHighlight[],
  math = false,
  underlinedParts: string[] = [],
) {
  let searchFrom = 0;
  const underlines = underlinedParts.flatMap((part) => {
    const start = text.indexOf(part, searchFrom);
    if (!part || start < 0) return [];
    searchFrom = start + part.length;
    return [{ start, length: part.length }];
  });
  function formatRange(start: number, end: number) {
    const slice = text.slice(start, end);
    if (math) return formatMathNotation(slice);
    const parts: ReactNode[] = [];
    let cursor = start;
    for (const underline of underlines) {
      const from = Math.max(cursor, underline.start);
      const to = Math.min(end, underline.start + underline.length);
      if (from >= to) continue;
      parts.push(text.slice(cursor, from), <u key={from}>{text.slice(from, to)}</u>);
      cursor = to;
    }
    parts.push(text.slice(cursor, end));
    return <Fragment key={`underline-${start}`}>{parts}</Fragment>;
  }
  let offset = 0;
  const parts: ReactNode[] = [];
  for (const { start, end } of highlights
    .filter((h) => h.area === area)
    .sort((a, b) => a.start - b.start)) {
    if (start < offset || end <= start || end > text.length) continue;
    parts.push(formatRange(offset, start), <mark key={start}>{formatRange(start, end)}</mark>);
    offset = end;
  }
  parts.push(formatRange(offset, text.length));
  return parts;
}

function QuestionGrid({
  exam,
  questions,
  current,
  onSelect,
}: {
  exam: WorkspaceState;
  questions: WorkspaceQuestion[];
  current: number;
  onSelect: (index: number) => void;
}) {
  return (
    <>
      <div className="exam-grid-legend">
        <span>
          <i className="exam-legend-answered" />
          Answered
        </span>
        <span>
          <i />
          Unanswered
        </span>
        <span>
          <Bookmark size={14} fill="currentColor" />
          Marked for review
        </span>
      </div>
      <div className="exam-question-grid">
        {questions.map((q, i) => {
          const answered = hasExamAnswer(exam, q.id),
            flagged = exam.flags.includes(q.id);
          return (
            <button
              type="button"
              key={q.id}
              aria-label={`Question ${i + 1}, ${answered ? "answered" : "unanswered"}${flagged ? ", marked for review" : ""}`}
              aria-current={i === current ? "step" : undefined}
              className={`exam-grid-question ${answered ? "is-answered" : ""} ${i === current ? "is-current" : ""}`}
              onClick={() => onSelect(i)}
            >
              {i + 1}
              {flagged && <Bookmark className="exam-grid-bookmark" size={13} fill="currentColor" />}
            </button>
          );
        })}
      </div>
    </>
  );
}

function ExamModal({
  panel,
  setPanel,
  title,
  description,
  children,
  wide = false,
}: {
  panel: Panel;
  setPanel: (panel: Panel) => void;
  title: string;
  description: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <Dialog
      open={Boolean(panel)}
      onOpenChange={(open) => {
        if (!open) setPanel(null);
      }}
    >
      <DialogContent className={`exam-dialog ${wide ? "sm:max-w-2xl" : ""}`}>
        <DialogTitle className="pr-6 text-xl font-bold">{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  );
}

export function ExamWorkspace<T extends WorkspaceState>({
  exam,
  index,
  remaining,
  onChange,
  onNavigate,
  onSubmit,
  onExit,
  onPause,
  paused = false,
  onConfidence,
  session,
  onCheckpoint,
  error,
}: Props<T>) {
  const info = session ?? STAGES[exam.stage]!;
  const submitLabel = session?.single ? "Submit test" : "Submit module";
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const questions = exam.modules[exam.stage] ?? [];
  const q = questions[index]!;
  const [panel, setPanel] = useState<Panel>(null);
  const [review, setReview] = useState(false);
  const [hiddenTimer, setHiddenTimer] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [eliminating, setEliminating] = useState(false);
  const [showCalc, setShowCalc] = useState(q.section === "math");
  const [showReference, setShowReference] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  // Optional Test day mode: fullscreen is required, right-click is off and leaving the tab is counted.
  const [testDay, setTestDay] = useState(false);
  const [awayCount, setAwayCount] = useState(0);
  const canFullscreen =
    typeof document !== "undefined" && Boolean(document.documentElement?.requestFullscreen);
  const [hint, setHint] = useState("");
  const [reader, setReader] = useState(false);
  const [readerY, setReaderY] = useState(0);
  const [passageWidth, setPassageWidth] = useState(50);
  const passageRef = useRef<HTMLParagraphElement>(null);
  const canvasRef = useRef<HTMLElement>(null);
  const passageScrollRef = useRef<HTMLElement>(null);
  const questionScrollRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ownsFullscreen = useRef(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem("preplira-test-day-mode") === "1") setTestDay(true);
    } catch {
      /* storage is unavailable */
    }
  }, []);
  useEffect(() => {
    if (!testDay) return;
    const noMenu = (event: Event) => event.preventDefault();
    const away = () => {
      if (document.visibilityState === "hidden") setAwayCount((n) => n + 1);
    };
    document.addEventListener("contextmenu", noMenu);
    document.addEventListener("visibilitychange", away);
    return () => {
      document.removeEventListener("contextmenu", noMenu);
      document.removeEventListener("visibilitychange", away);
    };
  }, [testDay]);
  const hasFiveMinuteWarning = remaining !== null && remaining <= 300;
  const timerVisible = !hiddenTimer || hasFiveMinuteWarning;
  const timed = remaining !== null;
  const response = exam.answers[q.id] ?? "";
  const flagged = exam.flags.includes(q.id);
  const excluded = exam.excluded[q.id] ?? [];
  const savedHighlights = exam.highlights[q.id];
  const oldOffset =
    typeof savedHighlights === "string" && savedHighlights
      ? q.passage.indexOf(savedHighlights)
      : -1;
  const highlights: ExamHighlight[] = Array.isArray(savedHighlights)
    ? savedHighlights
    : oldOffset >= 0 && typeof savedHighlights === "string"
      ? [{ area: "passage", start: oldOffset, end: oldOffset + savedHighlights.length }]
      : [];
  const promptText = q.section === "math" && q.passage ? `${q.passage}\n\n${q.prompt}` : q.prompt;
  const saveHighlights = (update: (items: ExamHighlight[]) => ExamHighlight[]) =>
    onChange((old) => {
      const current = old.highlights[q.id];
      return {
        ...old,
        highlights: {
          ...old.highlights,
          [q.id]: update(Array.isArray(current) ? current : highlights),
        },
      };
    });
  const answered = questions.filter((item) => hasExamAnswer(exam, item.id)).length;
  const marked = questions.filter((item) => exam.flags.includes(item.id)).length;

  useEffect(() => {
    setPanel(null);
    setReview(false);
    setHint("");
    setShowCalc(
      q.section === "math" &&
        (typeof window.matchMedia !== "function" ||
          window.matchMedia("(min-width: 901px)").matches),
    );
    setShowReference(false);
    setHiddenTimer(false);
    setEliminating(false);
  }, [exam.stage, q.section]);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const changed = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", changed);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("fullscreenchange", changed);
      if (ownsFullscreen.current && document.fullscreenElement)
        void document.exitFullscreen?.().catch(() => {});
    };
  }, []);
  useEffect(() => {
    setHint("");
    setReaderY(0);
    if (canvasRef.current) canvasRef.current.scrollTop = 0;
    if (passageScrollRef.current) passageScrollRef.current.scrollTop = 0;
    if (questionScrollRef.current) questionScrollRef.current.scrollTop = 0;
    headingRef.current?.focus({ preventScroll: true });
  }, [index, review, exam.stage]);

  const answer = (value: string) =>
    onChange((old) => {
      const answers = { ...old.answers };
      if (value.trim()) answers[q.id] = value;
      else delete answers[q.id];
      return { ...old, answers };
    });
  const checkpoint = (next: () => void) => {
    if (!onCheckpoint) {
      next();
      return;
    }
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setHint("");
    void onCheckpoint()
      .then(next, (error: unknown) => {
        setHint(error instanceof Error ? error.message : "Your answer could not be saved.");
      })
      .finally(() => {
        savingRef.current = false;
        setSaving(false);
      });
  };
  const navigate = (next: number) =>
    checkpoint(() => {
      setReview(false);
      setPanel(null);
      onNavigate(next);
    });
  const openReview = () =>
    checkpoint(() => {
      setPanel(null);
      setReview(true);
    });
  /** Highlights the selected passage or question text. Returns false when nothing usable is selected. */
  const highlight = (quiet = false) => {
    const selection = window.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : undefined;
    const area =
      range && passageRef.current?.contains(range.commonAncestorContainer) ? "passage" : "prompt";
    const target = area === "passage" ? passageRef.current : headingRef.current;
    if (
      review ||
      !selection ||
      !range ||
      !range.toString().trim() ||
      !target?.contains(range.commonAncestorContainer)
    ) {
      if (!quiet) setHint("Select passage or question text, then choose Annotate.");
      return false;
    }
    const prefix = document.createRange();
    prefix.selectNodeContents(target);
    prefix.setEnd(range.startContainer, range.startOffset);
    const start = prefix.toString().length;
    const end = start + range.toString().length;
    if (highlights.some((mark) => mark.area === area && start < mark.end && end > mark.start)) {
      setHint("That selection overlaps a saved highlight.");
      return false;
    }
    saveHighlights((items) => [...items, { area, start, end }]);
    selection.removeAllRanges();
    setHint("Highlight saved.");
    return true;
  };
  // Like the real test app: select text, then Annotate highlights it and opens the note box.
  const annotate = () => {
    highlight(true);
    setPanel("notes");
  };
  const toggleExcluded = (option: number) =>
    onChange((old) => {
      const current = old.excluded[q.id] ?? [];
      return {
        ...old,
        excluded: {
          ...old.excluded,
          [q.id]: current.includes(option)
            ? current.filter((n) => n !== option)
            : [...current, option],
        },
      };
    });
  const toggleTestDay = async () => {
    const next = !testDay;
    setTestDay(next);
    try {
      window.localStorage.setItem("preplira-test-day-mode", next ? "1" : "0");
    } catch {
      /* storage is unavailable */
    }
    if (next && canFullscreen && !document.fullscreenElement) {
      try {
        await document.documentElement.requestFullscreen();
        ownsFullscreen.current = true;
      } catch {
        /* the overlay asks again */
      }
    }
  };
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        ownsFullscreen.current = true;
      } else setHint("Fullscreen is unavailable here. The exam already fills this window.");
    } catch {
      setHint("Fullscreen is unavailable here. The exam already fills this window.");
    }
  };

  return (
    <div
      className={`exam-workspace ${largeText ? "exam-large-text" : ""}`}
      data-testid="exam-workspace"
    >
      {testDay && canFullscreen && !fullscreen && (
        <div
          role="alertdialog"
          aria-label="Test day mode"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-background p-6 text-center"
        >
          <Lock size={32} />
          <h2 className="text-2xl font-semibold">Test day mode is on</h2>
          <p className="max-w-md">
            The exam needs the whole screen. Go back to fullscreen to see your questions. The timer
            keeps running.
            {awayCount > 0 &&
              ` You left the exam tab ${awayCount} ${awayCount === 1 ? "time" : "times"}.`}
          </p>
          <button className="exam-tool-button" onClick={toggleFullscreen}>
            <Maximize2 size={18} />
            <span>Return to fullscreen</span>
          </button>
          <button className="underline" onClick={toggleTestDay}>
            Turn off Test day mode
          </button>
        </div>
      )}
      <div className="exam-accent-rule" />
      <header className="exam-header">
        <div className="exam-section-heading">
          <h1>
            {info.name}
            {info.module ? `: ${info.module}` : ""}
          </h1>
          <button className="exam-text-button" onClick={() => setPanel("directions")}>
            Directions
            <ChevronDown size={14} />
          </button>
        </div>
        {timed ? (
          <div
            className={`exam-timer ${hasFiveMinuteWarning ? "exam-timer-warning" : ""} ${!timerVisible ? "is-hidden" : ""}`}
          >
            <span
              className="exam-time"
              aria-label={
                timerVisible
                  ? `${Math.floor(remaining / 60)} minutes ${remaining % 60} seconds remaining`
                  : "Timer hidden"
              }
            >
              {timerVisible ? examTime(remaining) : "Time remaining"}
            </span>
            {onPause && (
              <button className="exam-text-button" onClick={onPause}>
                {paused ? "Resume timer" : "Pause timer"}
              </button>
            )}
            <button
              className="exam-text-button"
              disabled={hasFiveMinuteWarning}
              onClick={() => setHiddenTimer((value) => !value)}
            >
              {hasFiveMinuteWarning ? "Time remaining" : hiddenTimer ? "Show" : "Hide"}
            </button>
          </div>
        ) : (
          <div className="exam-timer" />
        )}
        <div className="exam-tools">
          {q.section === "math" ? (
            <>
              <button className="exam-tool-button" onClick={() => setShowReference(true)}>
                <NotebookPen size={18} />
                <span>Reference</span>
              </button>
              <button
                className="exam-tool-button"
                aria-expanded={showCalc}
                aria-controls="exam-desmos-dock"
                onClick={() => {
                  setReview(false);
                  setShowCalc((value) => !value);
                }}
              >
                <Calculator size={18} />
                <span>{showCalc ? "Hide calculator" : "Calculator"}</span>
              </button>
            </>
          ) : null}
          <button
            className="exam-tool-button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={annotate}
          >
            <NotebookPen size={18} />
            <span>Annotate</span>
          </button>
          <button
            className="exam-tool-button"
            aria-label="Toggle larger exam text"
            aria-pressed={largeText}
            onClick={() => setLargeText((value) => !value)}
          >
            <span className="exam-aa">Aa</span>
            <span>Text size</span>
          </button>
          <button
            className="exam-tool-button"
            onClick={toggleTestDay}
            aria-pressed={testDay}
            aria-label="Test day mode: required fullscreen, no right-click, tab leaves counted"
          >
            <Lock size={18} />
            <span>{testDay ? "Test day: on" : "Test day"}</span>
          </button>
          <button
            className="exam-tool-button exam-fullscreen-button"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {fullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            <span>{fullscreen ? "Window" : "Fullscreen"}</span>
          </button>
          <button
            className="exam-tool-button"
            aria-label={session ? "Exit exam" : "Save and exit exam"}
            onClick={() => setPanel("exit")}
          >
            <LogOut size={18} />
            <span>Exit</span>
          </button>
        </div>
      </header>
      <div className="exam-timing-alert" role="status" aria-live="polite">
        {hasFiveMinuteWarning
          ? "5 minutes or less remain in this module. The timer stays visible."
          : ""}
      </div>

      {review ? (
        <main className="exam-review" ref={questionScrollRef}>
          <div className="exam-review-content">
            <span className="exam-review-eyebrow">
              {[info.name, info.module].filter(Boolean).join(" · ")}
            </span>
            <h2 ref={headingRef} tabIndex={-1}>
              Check your work
            </h2>
            <p>
              {session?.shared
                ? "Check your answers before submitting. The next module opens on the shared timer."
                : session?.single
                  ? "Review any question before you submit your answers."
                  : "You can review any question in this module. When you submit, this module closes and you cannot return."}
            </p>
            <div className="exam-review-stats">
              <span>
                <strong>{answered}</strong> answered
              </span>
              <span>
                <strong>{questions.length - answered}</strong> unanswered
              </span>
              <span>
                <strong>{marked}</strong> marked for review
              </span>
            </div>
            <QuestionGrid exam={exam} questions={questions} current={index} onSelect={navigate} />
            <div className="exam-review-callout">
              <Check size={18} />
              <span>
                {session?.shared
                  ? "Your answers have been saved to the room."
                  : session
                    ? "Your answers are ready to submit."
                    : "Your answers are saved on this device."}
                {timed ? " The timer is still running." : ""}
              </span>
            </div>
          </div>
        </main>
      ) : (
        <main
          ref={canvasRef}
          className={`exam-canvas ${q.section === "math" || q.artwork ? "exam-math-canvas" : ""} ${showCalc && q.section === "math" ? "has-docked-calculator" : ""}`}
          style={{ "--exam-passage-width": `${passageWidth}%` } as CSSProperties}
        >
          {q.section === "rw" && !q.artwork && (
            <>
              <section
                className="exam-passage-panel"
                ref={passageScrollRef}
                aria-label="Reading passage"
              >
                <div className="exam-passage-tools">
                  <button
                    className="exam-text-button"
                    disabled={!highlights.some((mark) => mark.area === "passage")}
                    onClick={() =>
                      saveHighlights((items) => items.filter((mark) => mark.area !== "passage"))
                    }
                  >
                    <Highlighter size={15} />
                    Clear highlights
                  </button>
                  <button
                    className="exam-text-button"
                    aria-pressed={reader}
                    onClick={() => setReader((value) => !value)}
                  >
                    Line reader
                  </button>
                </div>
                {reader && (
                  <div className="exam-reader-controls">
                    <span>Focus line</span>
                    <button
                      className="exam-text-button"
                      aria-label="Move line reader up"
                      onClick={() => setReaderY((y) => Math.max(0, y - 34))}
                    >
                      ↑
                    </button>
                    <button
                      className="exam-text-button"
                      aria-label="Move line reader down"
                      onClick={() =>
                        setReaderY((y) =>
                          Math.min(
                            Math.max(0, (passageRef.current?.offsetHeight ?? 34) - 34),
                            y + 34,
                          ),
                        )
                      }
                    >
                      ↓
                    </button>
                  </div>
                )}
                {q.source && <p className="mb-3 text-sm text-muted-foreground">{q.source}</p>}
                <div
                  className="exam-passage-text-wrap"
                  onPointerMove={(event) => {
                    if (reader && event.pointerType !== "touch") {
                      const rect = event.currentTarget.getBoundingClientRect();
                      setReaderY(
                        Math.max(0, Math.min(rect.height - 34, event.clientY - rect.top - 17)),
                      );
                    }
                  }}
                >
                  {reader && (
                    <div className="exam-line-reader" aria-hidden="true" style={{ top: readerY }} />
                  )}
                  <p ref={passageRef} className="exam-passage-text">
                    {markedText(
                      q.passage,
                      "passage",
                      highlights,
                      false,
                      q.underlinedParts ?? (q.underlinedText ? [q.underlinedText] : []),
                    )}
                  </p>
                </div>
                {q.figure && <GeometryDiagram question={q} />}
              </section>
              <div className="exam-divider">
                <button
                  aria-label="Expand reading passage"
                  title="Expand passage"
                  onClick={() => setPassageWidth((value) => (value === 60 ? 50 : 60))}
                >
                  <ArrowRight size={13} />
                </button>
                <span />
                <button
                  aria-label="Expand question panel"
                  title="Expand question"
                  onClick={() => setPassageWidth((value) => (value === 40 ? 50 : 40))}
                >
                  <ArrowLeft size={13} />
                </button>
              </div>
            </>
          )}
          <section
            className="exam-question-panel"
            ref={questionScrollRef}
            aria-label={`Question ${index + 1}`}
          >
            <div className="exam-question-content">
              <div className="exam-question-bar">
                <span className="exam-question-number">{index + 1}</span>
                <button
                  className={`exam-mark-button ${flagged ? "is-marked" : ""}`}
                  aria-pressed={flagged}
                  onClick={() =>
                    onChange((old) => ({
                      ...old,
                      flags: old.flags.includes(q.id)
                        ? old.flags.filter((id) => id !== q.id)
                        : [...old.flags, q.id],
                    }))
                  }
                >
                  <Bookmark size={18} fill={flagged ? "currentColor" : "none"} />
                  {flagged ? "Marked for Review" : "Mark for Review"}
                </button>
                {q.input === "choice" && (
                  <button
                    className={`exam-eliminate-toggle ${eliminating ? "is-active" : ""}`}
                    aria-label="Toggle answer elimination"
                    aria-pressed={eliminating}
                    onClick={() => setEliminating((value) => !value)}
                  >
                    <Strikethrough size={18} />
                    ABC
                  </button>
                )}
              </div>
              <div className="exam-question-body">
                <h2 className="exam-prompt" ref={headingRef} tabIndex={-1}>
                  {q.artwork
                    ? q.source
                    : markedText(promptText, "prompt", highlights, q.section === "math")}
                </h2>
                {q.artwork ? (
                  <img
                    className="mb-5 max-w-full rounded-md bg-white"
                    src={q.artwork}
                    alt={q.prompt}
                  />
                ) : null}
                <GeometryDiagram question={q} />
                {q.input === "number" ? (
                  <div className="exam-numeric">
                    <label htmlFor={`response-${q.id}`}>Your answer</label>
                    <input
                      id={`response-${q.id}`}
                      aria-label="Numeric response"
                      inputMode="decimal"
                      type="text"
                      maxLength={28}
                      value={response}
                      disabled={saving}
                      onChange={(event) => answer(event.target.value)}
                      autoComplete="off"
                      spellCheck={false}
                    />
                    <p>Enter a number, decimal, or fraction. Do not include units.</p>
                    <button
                      className="exam-text-button"
                      disabled={saving || !response}
                      onClick={() => answer("")}
                    >
                      Clear answer
                    </button>
                    <button className="exam-text-button" onClick={() => setPanel("directions")}>
                      How to enter your answer
                      <ChevronDown size={13} />
                    </button>
                  </div>
                ) : (
                  <div className="exam-options" role="group" aria-label="Answer choices">
                    {q.choices.map((option, k) => {
                      const eliminated = excluded.includes(k),
                        selected = response === String(k),
                        letter = String.fromCharCode(65 + k);
                      const letterOnly = q.artwork && option === letter;
                      return (
                        <div key={k} className="exam-option-row">
                          <button
                            disabled={saving}
                            aria-pressed={selected}
                            aria-label={`Answer ${letter}${letterOnly ? "" : ": " + option}${eliminated ? ", eliminated" : ""}`}
                            className={`exam-option ${selected ? "is-selected" : ""} ${eliminated ? "is-eliminated" : ""}`}
                            onClick={() => {
                              answer(String(k));
                              if (eliminated) toggleExcluded(k);
                            }}
                          >
                            <span className="exam-option-letter">{letter}</span>
                            <span className="exam-option-text min-w-0 flex-1">
                              {q.choiceFigures?.[k] && (
                                <ExamFigureView figure={q.choiceFigures[k]!} />
                              )}
                              {letterOnly
                                ? "Select this choice"
                                : q.section === "math"
                                  ? formatMathNotation(option)
                                  : option}
                            </span>
                          </button>
                          {(eliminating || eliminated) && (
                            <button
                              className="exam-option-eliminator"
                              aria-label={`${eliminated ? "Restore" : "Eliminate"} answer ${letter}`}
                              onClick={() => toggleExcluded(k)}
                            >
                              {eliminated ? <RotateCcw size={17} /> : <X size={19} />}
                            </button>
                          )}
                        </div>
                      );
                    })}
                    <button
                      className="exam-clear-answer exam-text-button"
                      disabled={saving || !response}
                      onClick={() => answer("")}
                    >
                      Clear answer
                    </button>
                  </div>
                )}
                {onConfidence && (
                  <div className="my-3">
                    <ConfidenceCheck
                      value={examConfidence(exam, q.id)}
                      onSelect={(value) => onConfidence(q.id, value)}
                    />
                  </div>
                )}
                {onCheckpoint && (
                  <button
                    className="exam-text-button"
                    disabled={saving}
                    onClick={() => checkpoint(() => setHint("Answer saved."))}
                  >
                    {saving ? "Saving…" : "Save answer"}
                  </button>
                )}
              </div>
            </div>
          </section>
          {q.section === "math" && (
            <CalculatorDock
              exam
              id="exam-desmos-dock"
              open={showCalc}
              onClose={() => setShowCalc(false)}
              storageKey={`sel:exam-desmos:${exam.startedAt}`}
            />
          )}
        </main>
      )}
      <p className="exam-feedback" role="status" aria-live="polite">
        {panel ? "" : hint || error}
      </p>
      <footer className="exam-footer">
        <div className="exam-footer-brand">
          <img src="/preplira-logo.png" alt="Preplira" />
          <div>
            <strong>Preplira</strong>
            <span>Practice exam</span>
          </div>
        </div>
        <button className="exam-question-menu" onClick={() => setPanel("questions")}>
          <Grid2X2 size={16} />
          {review ? "Question menu" : `Question ${index + 1} of ${questions.length}`}
          <ChevronDown size={14} />
        </button>
        <div className="exam-navigation">
          <button
            className="exam-back-button"
            disabled={saving || (!review && index === 0)}
            onClick={() => (review ? setReview(false) : navigate(index - 1))}
          >
            <ArrowLeft size={15} />
            Back
          </button>
          {review ? (
            <button className="exam-next-button" onClick={() => setPanel("submit")}>
              {submitLabel}
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              className="exam-next-button"
              disabled={saving}
              onClick={() => (index === questions.length - 1 ? openReview() : navigate(index + 1))}
            >
              {index === questions.length - 1
                ? session?.single
                  ? "Review answers"
                  : "Review module"
                : "Next"}
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </footer>

      {panel === "questions" && (
        <ExamModal
          panel={panel}
          setPanel={setPanel}
          title={[info.name, info.module].filter(Boolean).join(": ")}
          description="Choose a question to return to it. Only this module is available."
          wide
        >
          <QuestionGrid exam={exam} questions={questions} current={index} onSelect={navigate} />
          <button
            className="exam-next-button justify-center"
            disabled={saving}
            onClick={openReview}
          >
            Go to module review
            <ArrowRight size={15} />
          </button>
        </ExamModal>
      )}
      {panel === "directions" && (
        <ExamModal
          panel={panel}
          setPanel={setPanel}
          title={`${info.name} directions`}
          description={
            timed
              ? "Your timer continues while you view directions."
              : "Review these directions at any time during the test."
          }
          wide
        >
          <div className="exam-directions">
            {q.section === "rw" ? (
              <>
                <p>
                  Read each passage and question carefully. Choose the single best answer from the
                  four choices.
                </p>
                <p>
                  You can highlight passage text, take notes, cross out choices, and mark questions
                  to review later.
                </p>
              </>
            ) : (
              <>
                <p>
                  Solve each problem using the information provided. For multiple-choice questions,
                  choose one answer. For student-produced responses, enter your answer in the
                  response field.
                </p>
                <p>
                  Enter whole numbers, decimals, or fractions such as <strong>3/2</strong>. Do not
                  enter units, commas, or a mixed number such as 1 1/2. Use <strong>1.5</strong> or{" "}
                  <strong>3/2</strong> instead.
                </p>
                <p>
                  Use the Desmos calculator and reference sheet from the toolbar whenever you need
                  them.
                </p>
              </>
            )}
            <p>
              Use the question menu to move between questions.
              {timed ? " When time runs out, this section closes automatically." : ""}
            </p>
          </div>
          <button className="exam-next-button justify-center" onClick={() => setPanel(null)}>
            Return to exam
          </button>
        </ExamModal>
      )}
      {panel === "notes" && (
        <ExamModal
          panel={panel}
          setPanel={setPanel}
          title={`Annotations · Question ${index + 1}`}
          description="To highlight, select passage or question text, then press Annotate. Add a note to a highlight or to the whole question."
        >
          <label className="exam-note-label" htmlFor="exam-note">
            Your working and reminders
          </label>
          <textarea
            id="exam-note"
            className="exam-note-input"
            rows={7}
            value={exam.notes[q.id] ?? ""}
            onChange={(event) =>
              onChange((old) => ({
                ...old,
                notes: { ...old.notes, [q.id]: event.target.value.slice(0, 5000) },
              }))
            }
            placeholder="Write a note for yourself…"
          />
          {highlights.length > 0 && (
            <div className="grid max-h-[32vh] gap-3 overflow-auto pr-2">
              {highlights.map((highlight, i) => (
                <div key={`${highlight.area}-${highlight.start}`} className="exam-note-highlight">
                  <mark>
                    {(highlight.area === "passage" ? q.passage : promptText).slice(
                      highlight.start,
                      highlight.end,
                    )}
                  </mark>
                  <textarea
                    aria-label={`Note for highlight ${i + 1}`}
                    className="exam-note-input mt-2"
                    rows={2}
                    maxLength={1000}
                    placeholder="Add a note to this highlight…"
                    value={highlight.note ?? ""}
                    onChange={(event) => {
                      const note = event.currentTarget.value;
                      saveHighlights((items) =>
                        items.map((item, j) => (j === i ? { ...item, note } : item)),
                      );
                    }}
                  />
                  <button
                    className="exam-text-button mt-1"
                    aria-label={`Remove highlight ${i + 1}`}
                    onClick={() => saveHighlights((items) => items.filter((_, j) => j !== i))}
                  >
                    Remove highlight
                  </button>
                </div>
              ))}
            </div>
          )}
          <button className="exam-next-button justify-center" onClick={() => setPanel(null)}>
            Done
          </button>
        </ExamModal>
      )}
      {panel === "exit" && (
        <ExamModal
          panel={panel}
          setPanel={setPanel}
          title={
            session?.shared
              ? "Finish this session early?"
              : session
                ? "Leave this test?"
                : "Save and leave this sitting?"
          }
          description={
            session?.shared
              ? "This locks your current answers and score. You cannot resume this sitting."
              : session
                ? "Your work in this test will be lost."
                : "Your answers, notes, marks, and current question will be kept on this device. The current module's timer continues while you are away."
          }
        >
          {hint && (
            <p role="alert" className="text-sm">
              {hint}
            </p>
          )}
          <div className="exam-dialog-actions">
            <button className="exam-back-button" onClick={() => setPanel(null)}>
              Keep testing
            </button>
            <button
              className="exam-next-button"
              disabled={saving}
              onClick={() => checkpoint(onExit)}
            >
              {session?.shared ? "Lock my result" : session ? "Leave test" : "Save & exit"}
              <LogOut size={15} />
            </button>
          </div>
        </ExamModal>
      )}
      {panel === "submit" && (
        <ExamModal
          panel={panel}
          setPanel={setPanel}
          title={`${submitLabel}?`}
          description="Once submitted, you cannot change these answers."
        >
          <p className="exam-submit-summary">
            {questions.length - answered
              ? `${questions.length - answered} question${questions.length - answered === 1 ? " is" : "s are"} unanswered.`
              : "You have answered every question."}{" "}
            {marked ? `${marked} marked for review.` : ""}
          </p>
          {hint && (
            <p role="alert" className="text-sm">
              {hint}
            </p>
          )}
          <div className="exam-dialog-actions">
            <button className="exam-back-button" onClick={() => setPanel(null)}>
              Keep reviewing
            </button>
            <button
              className="exam-next-button"
              disabled={saving}
              onClick={() =>
                checkpoint(() => {
                  setPanel(null);
                  onSubmit();
                })
              }
            >
              {submitLabel}
              <ArrowRight size={15} />
            </button>
          </div>
        </ExamModal>
      )}
      {showReference && <FormulaReference onClose={() => setShowReference(false)} />}
    </div>
  );
}

export function ExamBreak({
  remaining,
  onContinue,
}: {
  remaining: number;
  onContinue?: () => void;
}) {
  return (
    <div className="exam-break">
      <div className="exam-accent-rule" />
      <header>
        <img src="/preplira-logo.png" alt="Preplira" />
        <span>Preplira · Practice exam</span>
        <span>
          Reading & Writing submitted
          <Check size={16} />
        </span>
      </header>
      <main>
        <span className="exam-review-eyebrow">Scheduled break</span>
        <h1>Take a breath.</h1>
        <p>
          Step away, stretch, and reset. Your Math section starts automatically when the break ends.
        </p>
        <div className="exam-break-clock">
          <span>{examTime(remaining)}</span>
          <small>Break time remaining</small>
        </div>
        <div className="exam-break-next">
          <span>Up next</span>
          <strong>Math · Module 1</strong>
          <span>22 questions · 35 minutes</span>
        </div>
        {onContinue && (
          <button className="exam-next-button" onClick={onContinue}>
            Start Math now
            <ArrowRight size={16} />
          </button>
        )}
      </main>
      <footer>Your Reading & Writing answers are saved. Submitted modules are closed.</footer>
    </div>
  );
}
