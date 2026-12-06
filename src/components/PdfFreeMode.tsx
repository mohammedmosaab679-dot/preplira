import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { ExamFigureView } from "./ExamFigureView";
import { formatMathNotation } from "./MathNotation";
import { askQuestionAssistant } from "@/lib/ai-coach.functions";
import { isCorrect, type Difficulty, type ExamQuestion } from "@/lib/exam-bank";
import type { ExamState } from "@/lib/exam-engine";
import type { QuestionAssistantReply } from "@/lib/question-assistant";
import { LEVEL_LABEL, bankSeconds, createPdfExam, type PdfQuestionSet } from "@/lib/pdf-exam";

export function Passage({ q }: { q: ExamQuestion }) {
  if (!q.passage) return null;
  const at = q.underlinedText ? q.passage.indexOf(q.underlinedText) : -1;
  return (
    <p className="whitespace-pre-line text-[15px] leading-7">
      {at < 0 ? (
        q.passage
      ) : (
        <>
          {q.passage.slice(0, at)}
          <u>{q.underlinedText}</u>
          {q.passage.slice(at + q.underlinedText!.length)}
        </>
      )}
    </p>
  );
}

const LEVELS: Difficulty[] = ["foundation", "standard", "advanced"];
const LEVEL_STYLE: Record<Difficulty, string> = {
  foundation: "border-moss text-moss",
  standard: "border-butter text-ink dark:text-butter",
  advanced: "border-tomato text-tomato",
};

function Choice<T extends string | boolean>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly (readonly [T, string, string])[];
  onChange: (value: T) => void;
}) {
  const picked = options.find(([v]) => v === value);
  return (
    <fieldset className="mt-4">
      <legend className="text-sm font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map(([v, text]) => (
          <button
            key={String(v)}
            role="radio"
            aria-checked={value === v}
            className={`${value === v ? "lab-button" : "lab-button-secondary"} px-3 py-1.5 text-xs`}
            onClick={() => onChange(v)}
          >
            {text}
          </button>
        ))}
      </div>
      {picked && <p className="mt-2 text-xs leading-6 text-muted-foreground">{picked[2]}</p>}
    </fieldset>
  );
}

/** Free mode on a student's own PDF: question bank or Module 1 and 2, timed or untimed. */
export function PdfFreeMode({
  set,
  onStart,
  onExit,
}: {
  set: PdfQuestionSet;
  onStart: (exam: ExamState) => void;
  onExit: () => void;
}) {
  const [layout, setLayout] = useState<"bank" | "modules">("bank");
  const [untimed, setUntimed] = useState(true);
  const [tutor, setTutor] = useState(true);
  const [bank, setBank] = useState(false);
  const exam = useMemo(() => createPdfExam(set), [set]);

  if (bank)
    return <QuestionBank set={set} untimed={untimed} tutor={tutor} onExit={() => setBank(false)} />;

  return (
    <div className="mt-5">
      <button className="text-xs underline" onClick={onExit}>
        ← Back to my PDFs
      </button>
      <h3 className="mt-3 font-display text-2xl">Free mode · {set.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Practise this PDF your way. {set.questions.length} questions.
      </p>
      <Choice
        label="Layout"
        value={layout}
        onChange={setLayout}
        options={[
          [
            "bank",
            "Question bank",
            "Every question in one list with an Easy, Medium or Hard label in the corner. Filter by level, for example to see only Hard questions, and check each answer as you go.",
          ],
          [
            "modules",
            "Module 1 and Module 2",
            "The questions split into two modules like the digital SAT, with the review screen and your score at the end.",
          ],
        ]}
      />
      <Choice
        label="Timing"
        value={untimed}
        onChange={setUntimed}
        options={[
          [
            false,
            "Timed",
            "SAT pace: about 71 seconds per Reading and Writing question and 95 per Math question.",
          ],
          [true, "Untimed", "No clock. Take as long as you need."],
        ]}
      />
      {layout === "bank" && (
        <Choice
          label="AI tutor"
          value={tutor}
          onChange={setTutor}
          options={[
            [
              true,
              "With AI tutor",
              "A tutor sits beside each question: ask for a hint before you answer, or for the full steps after. Each request uses one of your monthly Pro AI requests.",
            ],
            [
              false,
              "On my own",
              "No tutor. You still see the answer and explanation when you check.",
            ],
          ]}
        />
      )}
      <div className="mt-6">
        {layout === "bank" ? (
          <button className="lab-button" onClick={() => setBank(true)}>
            Open the question bank <ArrowRight size={14} />
          </button>
        ) : exam ? (
          <button
            className="lab-button"
            onClick={() => {
              const fresh = createPdfExam(set) ?? exam;
              onStart(untimed ? { ...fresh, untimed: true } : fresh);
            }}
          >
            Start Module 1 <ArrowRight size={14} />
          </button>
        ) : (
          <p className="text-sm text-muted-foreground">
            This PDF has too few questions for two modules. Use the question bank instead.
          </p>
        )}
      </div>
    </div>
  );
}

const missKey = (id: string) => "preplira:pdf-misses:" + id;
function readMisses(id: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(missKey(id)) ?? "[]");
    return Array.isArray(value) ? value.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}
function saveMisses(id: string, misses: string[]) {
  try {
    localStorage.setItem(missKey(id), JSON.stringify(misses));
  } catch {
    // Private browsing can refuse storage; the misses then last only for this visit.
  }
}

function clock(seconds: number) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function QuestionBank({
  set,
  untimed,
  tutor,
  onExit,
}: {
  set: PdfQuestionSet;
  untimed: boolean;
  tutor: boolean;
  onExit: () => void;
}) {
  const [levels, setLevels] = useState<Difficulty[]>(LEVELS);
  const [section, setSection] = useState<"all" | "rw" | "math">("all");
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [misses, setMisses] = useState<string[]>(() => readMisses(set.id));
  // The misses being redone, fixed when the student starts the redo so right answers stay on screen.
  const [redo, setRedo] = useState<string[] | null>(null);

  const both =
    set.questions.some((q) => q.section === "rw") &&
    set.questions.some((q) => q.section === "math");
  const shown = set.questions.filter(
    (q) =>
      levels.includes(q.difficulty) &&
      (section === "all" || q.section === section) &&
      (!redo || redo.includes(q.id)),
  );
  // The questions the level and subject filters choose from: the misses while redoing them.
  const pool = set.questions.filter(
    (x) => (section === "all" || x.section === section) && (!redo || redo.includes(x.id)),
  );
  const q = shown[Math.min(index, shown.length - 1)];
  const timeUp = !untimed && endsAt !== null && now >= endsAt;

  useEffect(() => {
    if (untimed || endsAt === null) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [untimed, endsAt]);
  useEffect(() => setIndex(0), [levels, section, redo]);

  function check(question: ExamQuestion) {
    setChecked((old) => ({ ...old, [question.id]: true }));
    const ok = isCorrect(question, picked[question.id]);
    setMisses((old) => {
      const next = ok
        ? old.filter((id) => id !== question.id)
        : [...new Set([...old, question.id])];
      saveMisses(set.id, next);
      return next;
    });
  }

  function toggleMisses() {
    if (!redo) {
      // Redo the misses from a clean slate.
      const clear = <T,>(old: Record<string, T>) =>
        Object.fromEntries(Object.entries(old).filter(([id]) => !misses.includes(id)));
      setPicked(clear);
      setChecked(clear);
    }
    // A redo starts from every level, so no miss is hidden by an earlier filter.
    if (!redo) setLevels(LEVELS);
    setRedo(redo ? null : misses);
  }

  const done = shown.filter((x) => checked[x.id]);
  const right = done.filter((x) => isCorrect(x, picked[x.id]));

  if (!untimed && endsAt === null)
    return (
      <div className="mt-5">
        <button className="text-xs underline" onClick={onExit}>
          ← Back
        </button>
        <h3 className="mt-3 font-display text-2xl">Timed question bank</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {set.questions.length} questions · {clock(bankSeconds(set.questions))} at SAT pace. The
          clock starts when you press Start. Filtering by level keeps the same clock.
        </p>
        <button
          className="lab-button mt-4"
          onClick={() => {
            const start = Date.now();
            setNow(start);
            setEndsAt(start + bankSeconds(set.questions) * 1000);
          }}
        >
          Start
        </button>
      </div>
    );

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button className="text-xs underline" onClick={onExit}>
          ← Back
        </button>
        <span className="font-mono text-xs" role="timer" aria-live="off">
          {untimed ? "Untimed" : timeUp ? "Time is up" : clock(((endsAt ?? now) - now) / 1000)} ·{" "}
          {right.length}/{done.length} correct
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" aria-label="Filter by level">
        {LEVELS.map((level) => {
          const on = levels.includes(level);
          const count = pool.filter((x) => x.difficulty === level).length;
          return (
            <button
              key={level}
              aria-pressed={on}
              className={`${on ? "lab-button" : "lab-button-secondary"} px-3 py-1.5 text-xs`}
              onClick={() =>
                setLevels((old) =>
                  on ? (old.length > 1 ? old.filter((l) => l !== level) : old) : [...old, level],
                )
              }
            >
              {LEVEL_LABEL[level]} · {count}
            </button>
          );
        })}
        {(misses.length > 0 || redo) && (
          <button
            aria-pressed={Boolean(redo)}
            className={`${redo ? "lab-button" : "lab-button-secondary"} px-3 py-1.5 text-xs`}
            onClick={toggleMisses}
          >
            {redo ? "Back to all questions" : `Redo my misses · ${misses.length}`}
          </button>
        )}
        {both &&
          (
            [
              ["all", "Both"],
              ["rw", "English"],
              ["math", "Math"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              aria-pressed={section === value}
              className={`${section === value ? "lab-button" : "lab-button-secondary"} px-3 py-1.5 text-xs`}
              onClick={() => setSection(value)}
            >
              {label}
            </button>
          ))}
      </div>
      {!q ? (
        <div className="mt-6 text-sm text-muted-foreground">
          <p>
            {pool.length
              ? `None of these ${redo ? "misses" : "questions"} are at the levels you picked.`
              : redo
                ? "You have no misses left to redo in this subject."
                : "No questions in this subject."}
          </p>
          {pool.length > 0 && (
            <button
              className="lab-button-secondary mt-3 px-3 py-1.5 text-xs"
              onClick={() => setLevels(LEVELS)}
            >
              Show every level
            </button>
          )}
        </div>
      ) : timeUp ? (
        <div className="teacher-panel mt-5">
          <h3 className="font-display text-xl">Time is up</h3>
          <p className="mt-2 text-sm">
            You checked {done.length} questions and got {right.length} right. You can keep going
            without the clock.
          </p>
          <button className="lab-button mt-3" onClick={() => setEndsAt(Number.POSITIVE_INFINITY)}>
            Keep practising
          </button>
        </div>
      ) : (
        <div className={tutor ? "mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]" : "mt-5"}>
          <BankQuestion
            key={q.id}
            q={q}
            number={shown.indexOf(q) + 1}
            total={shown.length}
            picked={picked[q.id]}
            checked={Boolean(checked[q.id])}
            onPick={(value) => setPicked((old) => ({ ...old, [q.id]: value }))}
            onCheck={() => check(q)}
            onMove={(step) => setIndex((i) => Math.max(0, Math.min(shown.length - 1, i + step)))}
          />
          {tutor && <Tutor key={`tutor-${q.id}`} q={q} answered={Boolean(checked[q.id])} />}
        </div>
      )}
    </div>
  );
}

function BankQuestion({
  q,
  number,
  total,
  picked,
  checked,
  onPick,
  onCheck,
  onMove,
}: {
  q: ExamQuestion;
  number: number;
  total: number;
  picked: string | undefined;
  checked: boolean;
  onPick: (value: string) => void;
  onCheck: () => void;
  onMove: (step: number) => void;
}) {
  const ok = checked && isCorrect(q, picked);
  return (
    <article className="relative rounded-2xl border border-line p-5">
      <span
        className={`absolute right-4 top-4 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${LEVEL_STYLE[q.difficulty]}`}
      >
        {LEVEL_LABEL[q.difficulty]}
      </span>
      <p className="pr-20 font-mono text-[10px] text-muted-foreground">
        Question {number} of {total} · {q.section === "rw" ? "Reading and Writing" : "Math"} ·{" "}
        {q.skill}
      </p>
      <div className="mt-4 space-y-3">
        {q.figure && <ExamFigureView figure={q.figure} />}
        <Passage q={q} />
        <p className="font-semibold">{q.prompt}</p>
        {q.input === "choice" ? (
          <div className="grid gap-2">
            {q.choices.map((choice, i) => {
              const tone = checked
                ? String(i) === q.answer
                  ? "border-moss bg-moss/10"
                  : String(i) === picked
                    ? "border-tomato bg-tomato/10"
                    : ""
                : String(i) === picked
                  ? "border-ink bg-ink/5"
                  : "";
              return (
                <button
                  key={i}
                  className={`rounded-xl border border-line px-4 py-3 text-left text-sm ${tone}`}
                  disabled={checked}
                  aria-pressed={String(i) === picked}
                  onClick={() => onPick(String(i))}
                >
                  <strong className="mr-2">{"ABCD"[i]}</strong>
                  {choice}
                </button>
              );
            })}
          </div>
        ) : (
          <input
            value={picked ?? ""}
            onChange={(event) => onPick(event.target.value)}
            disabled={checked}
            inputMode="decimal"
            aria-label="Your answer"
            className="rounded-xl border border-line px-4 py-2"
          />
        )}
        {!checked ? (
          <button className="lab-button" disabled={!picked?.trim()} onClick={onCheck}>
            Check answer
          </button>
        ) : (
          <div role="status">
            <p className={ok ? "font-semibold text-moss" : "font-semibold text-tomato"}>
              {ok
                ? "Correct"
                : `Not quite. Answer: ${q.input === "choice" ? "ABCD"[Number(q.answer)] : q.answer}`}
            </p>
            {q.explanation && (
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {formatMathNotation(q.explanation)}
              </p>
            )}
          </div>
        )}
      </div>
      <div className="mt-5 flex justify-between">
        <button className="lab-button-secondary" disabled={number <= 1} onClick={() => onMove(-1)}>
          <ArrowLeft size={14} /> Previous
        </button>
        <button
          className="lab-button-secondary"
          disabled={number >= total}
          onClick={() => onMove(1)}
        >
          Next <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}

function questionText(q: ExamQuestion) {
  const parts = [
    q.passage,
    q.underlinedText ? `(Underlined: ${q.underlinedText})` : "",
    q.prompt,
    q.input === "choice" ? q.choices.map((c, i) => `${"ABCD"[i]}) ${c}`).join("\n") : "",
  ];
  return parts.filter(Boolean).join("\n\n").slice(0, 2200);
}

function Tutor({ q, answered }: { q: ExamQuestion; answered: boolean }) {
  const ask = useServerFn(askQuestionAssistant);
  const [reply, setReply] = useState<QuestionAssistantReply>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run(mode: "hint" | "explain") {
    if (busy) return;
    setBusy(true);
    setError("");
    setReply(undefined);
    try {
      const result = await ask({
        data: { subject: q.section, mode, question: questionText(q), work: "" },
      });
      if ("error" in result) throw new Error(result.error);
      setReply(result);
    } catch (problem) {
      setError(
        problem instanceof Error ? problem.message : "The tutor could not answer right now.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside className="rounded-2xl border border-line p-5" aria-label="AI tutor">
      <h4 className="flex items-center gap-2 font-display text-lg">
        <Sparkles size={16} className="text-tomato" aria-hidden="true" /> AI tutor
      </h4>
      <p className="mt-1 text-xs leading-6 text-muted-foreground">
        {answered
          ? "Ask for the full steps to see how this question works."
          : "Stuck? Ask for a hint that does not give the answer away."}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          className="lab-button-secondary px-3 py-1.5 text-xs"
          disabled={busy}
          onClick={() => void run("hint")}
        >
          Hint
        </button>
        <button
          className="lab-button-secondary px-3 py-1.5 text-xs"
          disabled={busy}
          onClick={() => void run("explain")}
        >
          Explain the steps
        </button>
      </div>
      {busy && (
        <p className="mt-3 text-xs text-muted-foreground" role="status">
          Thinking…
        </p>
      )}
      {error && (
        <p className="mt-3 text-sm text-tomato" role="alert">
          {error}
        </p>
      )}
      {reply?.status === "clarify" && <p className="mt-3 text-sm">{reply.message}</p>}
      {reply?.status === "ready" && (
        <div className="mt-3 text-sm leading-7">
          <ol className="list-decimal space-y-1 pl-5">
            {reply.steps.map((step, i) => (
              <li key={i}>{formatMathNotation(step)}</li>
            ))}
          </ol>
          {reply.answer && <p className="mt-2 font-semibold">{formatMathNotation(reply.answer)}</p>}
          <p className="mt-2 text-xs text-muted-foreground">{reply.takeaway}</p>
        </div>
      )}
    </aside>
  );
}
