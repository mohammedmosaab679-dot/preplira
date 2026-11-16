import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calculator,
  Check,
  ChevronDown,
  Grid2X2,
  Highlighter,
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
import { STAGES, type ExamState } from "@/lib/exam-engine";
import type { ExamQuestion } from "@/lib/exam-bank";

export const examTime = (seconds: number) =>
  `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.max(0, seconds) % 60).padStart(2, "0")}`;
export const hasExamAnswer = (exam: ExamState, id: string) => Boolean(exam.answers[id]?.trim());

type Props = {
  exam: ExamState;
  index: number;
  remaining: number;
  onChange: (edit: (old: ExamState) => ExamState) => void;
  onNavigate: (index: number) => void;
  onSubmit: () => void;
  onExit: () => void;
};
type Panel = "directions" | "questions" | "notes" | "exit" | "submit" | null;

function QuestionGrid({
  exam,
  questions,
  current,
  onSelect,
}: {
  exam: ExamState;
  questions: ExamQuestion[];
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

export function ExamWorkspace({
  exam,
  index,
  remaining,
  onChange,
  onNavigate,
  onSubmit,
  onExit,
}: Props) {
  const info = STAGES[exam.stage]!;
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
  const [hint, setHint] = useState("");
  const [reader, setReader] = useState(false);
  const [readerY, setReaderY] = useState(0);
  const [passageWidth, setPassageWidth] = useState(50);
  const passageRef = useRef<HTMLParagraphElement>(null);
  const passageScrollRef = useRef<HTMLElement>(null);
  const questionScrollRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ownsFullscreen = useRef(false);
  const hasFiveMinuteWarning = remaining <= 300;
  const timerVisible = !hiddenTimer || hasFiveMinuteWarning;
  const response = exam.answers[q.id] ?? "";
  const flagged = exam.flags.includes(q.id);
  const excluded = exam.excluded[q.id] ?? [];
  const mark = exam.highlights[q.id] ?? "";
  const markAt = mark ? q.passage.indexOf(mark) : -1;
  const answered = questions.filter((item) => hasExamAnswer(exam, item.id)).length;
  const marked = questions.filter((item) => exam.flags.includes(item.id)).length;

  useEffect(() => {
    setPanel(null);
    setReview(false);
    setShowCalc(
      exam.stage >= 3 &&
        (typeof window.matchMedia !== "function" ||
          window.matchMedia("(min-width: 901px)").matches),
    );
    setShowReference(false);
    setHiddenTimer(false);
    setEliminating(false);
  }, [exam.stage]);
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
  const navigate = (next: number) => {
    setReview(false);
    setPanel(null);
    onNavigate(next);
  };
  const highlight = () => {
    const selection = window.getSelection();
    const text = selection?.toString().trim() ?? "";
    if (
      !text ||
      !selection?.anchorNode ||
      !selection.focusNode ||
      !passageRef.current?.contains(selection.anchorNode) ||
      !passageRef.current.contains(selection.focusNode)
    ) {
      setHint("Select text in the passage, then choose Highlight.");
      return;
    }
    onChange((old) => ({ ...old, highlights: { ...old.highlights, [q.id]: text } }));
    selection.removeAllRanges();
    setHint("Highlight saved.");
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
      <div className="exam-accent-rule" />
      <header className="exam-header">
        <div className="exam-section-heading">
          <h1>
            {info.name}: {info.module}
          </h1>
          <button className="exam-text-button" onClick={() => setPanel("directions")}>
            Directions
            <ChevronDown size={14} />
          </button>
        </div>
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
          <button
            className="exam-text-button"
            disabled={hasFiveMinuteWarning}
            onClick={() => setHiddenTimer((value) => !value)}
          >
            {hasFiveMinuteWarning ? "Time remaining" : hiddenTimer ? "Show" : "Hide"}
          </button>
        </div>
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
          ) : (
            <button className="exam-tool-button" onClick={() => setPanel("notes")}>
              <Highlighter size={18} />
              <span>Highlights & Notes</span>
            </button>
          )}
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
            className="exam-tool-button exam-fullscreen-button"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {fullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            <span>{fullscreen ? "Window" : "Fullscreen"}</span>
          </button>
          <button
            className="exam-tool-button"
            aria-label="Save and exit exam"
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
              {info.name} · {info.module}
            </span>
            <h2 ref={headingRef} tabIndex={-1}>
              Check your work
            </h2>
            <p>
              You can review any question in this module. When you submit, this module closes and
              you cannot return.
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
              <span>Your answers are saved on this device. The timer is still running.</span>
            </div>
          </div>
        </main>
      ) : (
        <main
          className={`exam-canvas ${q.section === "math" ? "exam-math-canvas" : ""} ${showCalc && q.section === "math" ? "has-docked-calculator" : ""}`}
          style={{ "--exam-passage-width": `${passageWidth}%` } as CSSProperties}
        >
          {q.section === "rw" && (
            <>
              <section
                className="exam-passage-panel"
                ref={passageScrollRef}
                aria-label="Reading passage"
              >
                <div className="exam-passage-tools">
                  <button
                    className="exam-text-button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={highlight}
                  >
                    <Highlighter size={15} />
                    Highlight
                  </button>
                  <button
                    className="exam-text-button"
                    disabled={!mark}
                    onClick={() =>
                      onChange((old) => ({ ...old, highlights: { ...old.highlights, [q.id]: "" } }))
                    }
                  >
                    Clear highlight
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
                    {markAt >= 0 ? (
                      <>
                        {q.passage.slice(0, markAt)}
                        <mark>{mark}</mark>
                        {q.passage.slice(markAt + mark.length)}
                      </>
                    ) : (
                      q.passage
                    )}
                  </p>
                </div>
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
              <h2 className="exam-prompt" ref={headingRef} tabIndex={-1}>
                {q.prompt}
              </h2>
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
                    onChange={(event) => answer(event.target.value)}
                    autoComplete="off"
                    spellCheck={false}
                  />
                  <p>Enter a number, decimal, or fraction. Do not include units.</p>
                  <button
                    className="exam-text-button"
                    disabled={!response}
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
                    return (
                      <div key={k} className="exam-option-row">
                        <button
                          aria-pressed={selected}
                          aria-label={`Answer ${letter}: ${option}${eliminated ? ", eliminated" : ""}`}
                          className={`exam-option ${selected ? "is-selected" : ""} ${eliminated ? "is-eliminated" : ""}`}
                          onClick={() => {
                            answer(String(k));
                            if (eliminated) toggleExcluded(k);
                          }}
                        >
                          <span className="exam-option-letter">{letter}</span>
                          <span className="exam-option-text">{option}</span>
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
                    disabled={!response}
                    onClick={() => answer("")}
                  >
                    Clear answer
                  </button>
                </div>
              )}
              <button
                className="exam-question-notes exam-text-button"
                onClick={() => setPanel("notes")}
              >
                <NotebookPen size={15} />
                {exam.notes[q.id]?.trim() ? "View your note" : "Add a note"}
              </button>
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
        {hint}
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
            disabled={!review && index === 0}
            onClick={() => (review ? setReview(false) : navigate(index - 1))}
          >
            <ArrowLeft size={15} />
            Back
          </button>
          {review ? (
            <button className="exam-next-button" onClick={() => setPanel("submit")}>
              Submit module
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              className="exam-next-button"
              onClick={() =>
                index === questions.length - 1 ? setReview(true) : navigate(index + 1)
              }
            >
              {index === questions.length - 1 ? "Review module" : "Next"}
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </footer>

      {panel === "questions" && (
        <ExamModal
          panel={panel}
          setPanel={setPanel}
          title={`${info.name}: ${info.module}`}
          description="Choose a question to return to it. Only this module is available."
          wide
        >
          <QuestionGrid exam={exam} questions={questions} current={index} onSelect={navigate} />
          <button
            className="exam-next-button justify-center"
            onClick={() => {
              setPanel(null);
              setReview(true);
            }}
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
          description="Your module timer continues while you view directions."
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
              Use the question menu to move anywhere within this module. Submitted modules cannot be
              reopened. When time runs out, the module submits automatically.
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
          title={`Notes · Question ${index + 1}`}
          description="Notes stay with this question and are saved as you type."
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
          {mark && (
            <div className="exam-note-highlight">
              <span>Saved passage highlight</span>
              <mark>{mark}</mark>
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
          title="Save and leave this sitting?"
          description="Your answers, notes, marks, and current question will be kept on this device. The current module's timer continues while you are away."
        >
          <div className="exam-dialog-actions">
            <button className="exam-back-button" onClick={() => setPanel(null)}>
              Keep testing
            </button>
            <button className="exam-next-button" onClick={onExit}>
              Save & exit
              <LogOut size={15} />
            </button>
          </div>
        </ExamModal>
      )}
      {panel === "submit" && (
        <ExamModal
          panel={panel}
          setPanel={setPanel}
          title={`Submit ${info.module}?`}
          description="Once submitted, you cannot return to this module."
        >
          <p className="exam-submit-summary">
            {questions.length - answered
              ? `${questions.length - answered} question${questions.length - answered === 1 ? " is" : "s are"} unanswered.`
              : "You have answered every question."}{" "}
            {marked ? `${marked} marked for review.` : ""}
          </p>
          <div className="exam-dialog-actions">
            <button className="exam-back-button" onClick={() => setPanel(null)}>
              Keep reviewing
            </button>
            <button className="exam-next-button" onClick={onSubmit}>
              Submit module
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
  onContinue: () => void;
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
        <button className="exam-next-button" onClick={onContinue}>
          Start Math now
          <ArrowRight size={16} />
        </button>
      </main>
      <footer>Your Reading & Writing answers are saved. Submitted modules are closed.</footer>
    </div>
  );
}
