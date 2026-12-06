import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CloudRain, FileUp, Play, SlidersHorizontal, Trash2 } from "lucide-react";
import { ProFeatureGate } from "./ProFeatureGate";
import { ExamFigureView } from "./ExamFigureView";
import { Passage, PdfFreeMode } from "./PdfFreeMode";
import { extractPdfQuestions } from "@/lib/ai-coach.functions";
import { isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import type { ExamState } from "@/lib/exam-engine";
import { RAIN_DURATIONS, type RainDuration } from "@/lib/competitive";
import {
  PDF_MAX_BYTES,
  PDF_MAX_PAGES,
  PDF_PAGES_PER_PART,
  PDF_PART_MAX_BYTES,
  createPdfExam,
  mergePdfParts,
  nextRainQuestion,
  pdfSetSection,
  rainLevel,
  type PdfSection,
  type PdfPart,
  type PdfQuestionSet,
} from "@/lib/pdf-exam";

const DB = "preplira-pdf-exams";
function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("sets", { keyPath: "id" });
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
async function store<T>(
  mode: IDBTransactionMode,
  work: (s: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await database();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction("sets", mode);
      const r = work(tx.objectStore("sets"));
      let result: T;
      r.onsuccess = () => {
        result = r.result;
      };
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

function toBase64(bytes: Uint8Array) {
  let out = "";
  for (let i = 0; i < bytes.length; i += 0x8000)
    out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(out);
}

type Part = {
  name: string;
  dataBase64: string;
  firstPage: number;
  lastPage: number;
  contextPage: boolean;
};

/** Splits each PDF into parts of a few pages; each part after the first repeats one page. */
async function splitPdfs(files: File[]): Promise<{ parts: Part[]; pages: number }> {
  const { PDFDocument } = await import("pdf-lib");
  const parts: Part[] = [];
  let pages = 0;
  for (const file of files) {
    const source = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
    const count = source.getPageCount();
    pages += count;
    if (pages > PDF_MAX_PAGES)
      throw new Error(`PDFs can have up to ${PDF_MAX_PAGES} pages in total.`);
    for (let start = 0; start < count; start += PDF_PAGES_PER_PART) {
      const end = Math.min(count, start + PDF_PAGES_PER_PART);
      const from = start === 0 ? 0 : start - 1;
      const doc = await PDFDocument.create();
      const copied = await doc.copyPages(
        source,
        Array.from({ length: end - from }, (_, i) => from + i),
      );
      copied.forEach((page) => doc.addPage(page));
      const bytes = await doc.save();
      if (bytes.length > PDF_PART_MAX_BYTES)
        throw new Error(
          `Pages ${start + 1}–${end} of ${file.name} are too large to read. Try a smaller or compressed PDF.`,
        );
      parts.push({
        name: file.name,
        dataBase64: toBase64(bytes),
        firstPage: start + 1,
        lastPage: end,
        contextPage: start > 0,
      });
    }
  }
  return { parts, pages };
}

export function PdfExamStudio({ onStart }: { onStart: (exam: ExamState) => void }) {
  return (
    <section id="pdf-exam" className="lab-card mb-6 scroll-mt-28 p-6">
      <span className="lab-eyebrow text-tomato">Pro · Your own papers</span>
      <h2 className="mt-2 font-display text-2xl">Turn a PDF into a digital exam</h2>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
        Upload a practice test you have the right to use, and its answer key if it is separate.
        Preplira reads the questions and gives them back as a timed digital SAT with Module 1 and
        Module 2, or as a Question Rain run. Your PDF and its questions stay on this device.
      </p>
      <ProFeatureGate
        title="Practice your own PDFs like the digital SAT."
        description="Pro turns a practice-test PDF into a timed digital exam with Module 1 and Module 2, or into a Question Rain run, with review and explanations."
      >
        <Studio onStart={onStart} />
      </ProFeatureGate>
    </section>
  );
}

function Studio({ onStart }: { onStart: (exam: ExamState) => void }) {
  const read = useServerFn(extractPdfQuestions);
  const input = useRef<HTMLInputElement>(null);
  const [sets, setSets] = useState<PdfQuestionSet[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [plan, setPlan] = useState<{ parts: Part[]; pages: number } | null>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState("");
  const [rain, setRain] = useState<PdfQuestionSet | null>(null);
  const [free, setFree] = useState<PdfQuestionSet | null>(null);

  useEffect(() => {
    void store("readonly", (s) => s.getAll())
      .then((rows) =>
        setSets((rows as PdfQuestionSet[]).sort((a, b) => b.createdAt.localeCompare(a.createdAt))),
      )
      .catch(() => setError("This browser cannot save imported exams. Enable site storage."));
  }, []);

  async function choose(list: FileList | null) {
    setError("");
    setPlan(null);
    const picked = [...(list ?? [])].slice(0, 2);
    if (!picked.length) return;
    if (picked.some((f) => f.type !== "application/pdf" && !/\.pdf$/i.test(f.name)))
      return setError("Choose PDF files only.");
    if (picked.some((f) => f.size > PDF_MAX_BYTES)) return setError("Each PDF can be up to 20 MB.");
    setFiles(picked);
    try {
      setPlan(await splitPdfs(picked));
    } catch (problem) {
      setError(
        problem instanceof Error && /pages|large/.test(problem.message)
          ? problem.message
          : "This PDF could not be opened. It may be damaged or password-protected.",
      );
    }
  }

  async function convert() {
    if (!plan) return;
    setError("");
    setProgress({ done: 0, total: plan.parts.length });
    const results: (PdfPart | null)[] = plan.parts.map(() => null);
    let stop = "";
    let failed = 0;
    let next = 0;
    const worker = async () => {
      while (!stop && next < plan.parts.length) {
        const i = next++;
        let outcome: Awaited<ReturnType<typeof read>> | null = null;
        for (let attempt = 0; attempt < 2 && !outcome; attempt++) {
          try {
            outcome = await read({ data: plan.parts[i]! });
          } catch {
            outcome = null;
          }
        }
        if (outcome && "part" in outcome) results[i] = outcome.part;
        else if (outcome && "error" in outcome && /allowance|Pro|credits/.test(outcome.error))
          stop = outcome.error;
        else failed++;
        setProgress((p) => (p ? { ...p, done: p.done + 1 } : p));
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    setProgress(null);
    if (stop) return setError(stop);
    const title = files[0]!.name.replace(/\.pdf$/i, "").slice(0, 80) || "My PDF exam";
    const set = mergePdfParts(
      results.filter((part): part is PdfPart => part !== null),
      title,
      crypto.randomUUID().slice(0, 8),
    );
    if (!set.questions.length)
      return setError(
        "No SAT questions with answers were found in this PDF. Scanned pages must be clear, and each question needs its answer choices.",
      );
    if (failed) setError(`${failed} part(s) of the PDF could not be read and were skipped.`);
    await store("readwrite", (s) => s.put(set)).catch(() => undefined);
    setSets((old) => [set, ...old]);
    setPlan(null);
    setFiles([]);
    if (input.current) input.current.value = "";
  }

  async function remove(id: string) {
    await store("readwrite", (s) => s.delete(id)).catch(() => undefined);
    setSets((old) => old.filter((set) => set.id !== id));
  }

  if (rain) return <PdfQuestionRain set={rain} onExit={() => setRain(null)} />;
  if (free) return <PdfFreeMode set={free} onStart={onStart} onExit={() => setFree(null)} />;

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-3">
        <input
          ref={input}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          className="sr-only"
          aria-label="Choose a practice-test PDF and, optionally, its answer key"
          onChange={(event) => void choose(event.target.files)}
        />
        <button
          className="lab-button"
          disabled={Boolean(progress)}
          onClick={() => input.current?.click()}
        >
          <FileUp size={15} />
          Choose PDF
        </button>
        <span className="text-xs text-muted-foreground">
          Test and answer key: up to 2 files, {PDF_MAX_PAGES} pages, 20 MB each.
        </span>
      </div>
      {plan && !progress && (
        <div className="teacher-panel mt-4">
          <p className="text-sm">
            <strong>{files.map((f) => f.name).join(" + ")}</strong> · {plan.pages} pages
          </p>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">
            Reading it uses {plan.parts.length} of your monthly Pro AI requests (one per{" "}
            {PDF_PAGES_PER_PART} pages). The pages are sent to our AI provider only to read the
            questions and are not stored. You can retake the exam afterwards for free.
          </p>
          <button className="lab-button mt-3" onClick={() => void convert()}>
            Read the questions
          </button>
        </div>
      )}
      {progress && (
        <div className="mt-4" role="status">
          <p className="text-sm font-semibold">
            Reading your PDF… {progress.done} of {progress.total} parts
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
            <div
              className="h-full bg-moss transition-all"
              style={{ width: `${(100 * progress.done) / progress.total}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            This can take a few minutes for a full test. Keep this page open.
          </p>
        </div>
      )}
      {error && (
        <p className="mt-3 text-sm text-tomato" role="alert">
          {error}
        </p>
      )}
      {sets.length > 0 && (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {sets.map((set) => (
            <SetCard
              key={set.id}
              set={set}
              onStart={onStart}
              onRain={setRain}
              onFree={setFree}
              onRemove={(id) => void remove(id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function SetCard({
  set,
  onStart,
  onRain,
  onFree,
  onRemove,
}: {
  set: PdfQuestionSet;
  onStart: (exam: ExamState) => void;
  onRain: (set: PdfQuestionSet) => void;
  onFree: (set: PdfQuestionSet) => void;
  onRemove: (id: string) => void;
}) {
  const rw = set.questions.filter((q) => q.section === "rw").length;
  const math = set.questions.length - rw;
  const choices = (
    [
      ["both", "Both"],
      ["rw", "English only"],
      ["math", "Math only"],
    ] as const
  ).filter(([value]) =>
    value === "both" ? rw > 0 && math > 0 : value === "rw" ? rw > 0 : math > 0,
  );
  const [section, setSection] = useState<PdfSection>(choices[0]?.[0] ?? "both");
  const chosen = pdfSetSection(set, section);
  const exam = createPdfExam(chosen);
  return (
    <li className="teacher-panel flex flex-col">
      <h3 className="font-display text-xl">{set.title}</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        {rw} Reading and Writing · {math} Math ·{" "}
        {set.labelledModules ? "modules from the PDF" : "modules laid out by SAT rules"}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        {set.keyed} answers from the PDF
        {set.solved > 0 && ` · ${set.solved} worked out by AI (check them in review)`}
        {set.dropped > 0 && ` · ${set.dropped} skipped without an answer`}
      </p>
      {choices.length > 1 && (
        <div
          className="mt-4 flex flex-wrap gap-2"
          role="radiogroup"
          aria-label={`Sections of ${set.title}`}
        >
          {choices.map(([value, label]) => (
            <button
              key={value}
              role="radio"
              aria-checked={section === value}
              className={`${section === value ? "lab-button" : "lab-button-secondary"} px-3 py-1.5 text-xs`}
              onClick={() => setSection(value)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <ul className="mt-4 grid gap-3">
        <li>
          {exam ? (
            <button className="lab-button" onClick={() => onStart(createPdfExam(chosen) ?? exam)}>
              <Play size={14} />
              Digital exam
            </button>
          ) : (
            <span className="text-xs text-muted-foreground">Too few questions for modules.</span>
          )}
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            A timed digital SAT: Module 1, then Module 2, with the review screen and a score at the
            end.
          </p>
        </li>
        <li>
          <button className="lab-button-secondary" onClick={() => onRain(chosen)}>
            <CloudRain size={14} />
            Question Rain
          </button>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            One question at a time against the clock. Answer right and the next one gets harder.
          </p>
        </li>
        <li>
          <button className="lab-button-secondary" onClick={() => onFree(chosen)}>
            <SlidersHorizontal size={14} />
            Free mode (custom)
          </button>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Your choice of layout: a question bank with Easy, Medium and Hard labels you can filter
            (for example only Hard), or Module 1 and Module 2. Timed or untimed, with an optional AI
            tutor.
          </p>
        </li>
      </ul>
      <button
        className="mt-4 self-start text-xs text-muted-foreground underline"
        aria-label={`Delete ${set.title}`}
        onClick={() => onRemove(set.id)}
      >
        <Trash2 size={12} className="mr-1 inline" />
        Delete
      </button>
    </li>
  );
}

function clock(seconds: number) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

type RainAnswer = { q: ExamQuestion; picked: string; ok: boolean };

/** Question Rain on the student's own questions: one at a time, the level follows the streak. */
function PdfQuestionRain({ set, onExit }: { set: PdfQuestionSet; onExit: () => void }) {
  const [duration, setDuration] = useState<RainDuration>(600);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [answers, setAnswers] = useState<RainAnswer[]>([]);
  const [current, setCurrent] = useState<ExamQuestion | undefined>();
  const [typed, setTyped] = useState("");
  const [flash, setFlash] = useState<RainAnswer | null>(null);

  const streak = (() => {
    let n = 0;
    for (let i = answers.length - 1; i >= 0 && answers[i]!.ok; i--) n++;
    return n;
  })();
  const over = endsAt !== null && (now >= endsAt || (!current && !flash));

  useEffect(() => {
    if (endsAt === null || over) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [endsAt, over]);

  function begin() {
    setAnswers([]);
    setCurrent(nextRainQuestion(set.questions, new Set(), 0));
    setEndsAt(Date.now() + duration * 1000);
    setNow(Date.now());
  }

  function answer(picked: string) {
    if (!current || flash || over) return;
    const result = { q: current, picked, ok: isCorrect(current, picked) };
    const next = [...answers, result];
    setAnswers(next);
    setFlash(result);
    setTyped("");
    setTimeout(() => {
      let run = 0;
      for (let i = next.length - 1; i >= 0 && next[i]!.ok; i--) run++;
      setCurrent(nextRainQuestion(set.questions, new Set(next.map((a) => a.q.id)), run, current));
      setFlash(null);
    }, 900);
  }

  if (endsAt === null)
    return (
      <div className="mt-5 teacher-panel">
        <h3 className="font-display text-2xl">Question Rain · {set.title}</h3>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          Answer as many as you can before time runs out. Three right in a row brings medium
          questions; six brings the hardest. A miss starts the streak again.
        </p>
        <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Rain length">
          {RAIN_DURATIONS.map((seconds) => (
            <button
              key={seconds}
              role="radio"
              aria-checked={duration === seconds}
              className={duration === seconds ? "lab-button" : "lab-button-secondary"}
              onClick={() => setDuration(seconds)}
            >
              {seconds / 60} min
            </button>
          ))}
        </div>
        <div className="mt-5 flex gap-2">
          <button className="lab-button" onClick={begin}>
            <CloudRain size={14} />
            Start the rain
          </button>
          <button className="lab-button-secondary" onClick={onExit}>
            Back
          </button>
        </div>
      </div>
    );

  if (over) {
    const right = answers.filter((a) => a.ok).length;
    const missed = answers.filter((a) => !a.ok);
    return (
      <div className="mt-5 teacher-panel">
        <h3 className="font-display text-2xl">
          {right} correct of {answers.length}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {set.title} · {clock(duration)} rain
          {answers.length === set.questions.length && " · every question answered"}
        </p>
        {missed.length > 0 && (
          <ol className="mt-5 space-y-4">
            {missed.map(({ q, picked }) => (
              <li key={q.id} className="border-t border-line pt-4 text-sm">
                <p className="font-semibold">{q.prompt}</p>
                <p className="mt-1 text-muted-foreground">
                  Your answer:{" "}
                  {q.input === "choice" ? (q.choices[Number(picked)] ?? "(none)") : picked}
                  {" · "}Correct: {q.input === "choice" ? q.choices[Number(q.answer)] : q.answer}
                </p>
                <p className="mt-1">{q.explanation}</p>
              </li>
            ))}
          </ol>
        )}
        <div className="mt-5 flex gap-2">
          <button className="lab-button" onClick={() => setEndsAt(null)}>
            Rain again
          </button>
          <button className="lab-button-secondary" onClick={onExit}>
            Done
          </button>
        </div>
      </div>
    );
  }

  const q = flash?.q ?? current!;
  return (
    <div className="mt-5 teacher-panel">
      <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
        <span>
          <CloudRain size={14} className="mr-1 inline" />
          {clock((endsAt - now) / 1000)} left
        </span>
        <span>
          {answers.filter((a) => a.ok).length} correct · streak {streak} ·{" "}
          {rainLevel(streak) === "foundation"
            ? "easier"
            : rainLevel(streak) === "standard"
              ? "medium"
              : "hardest"}
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {q.figure && <ExamFigureView figure={q.figure} />}
        <Passage q={q} />
        <p className="font-semibold">{q.prompt}</p>
        {q.input === "choice" ? (
          <div className="grid gap-2">
            {q.choices.map((choice, i) => {
              const shown = flash
                ? String(i) === q.answer
                  ? "border-moss bg-moss/10"
                  : String(i) === flash.picked
                    ? "border-tomato bg-tomato/10"
                    : ""
                : "";
              return (
                <button
                  key={i}
                  className={`rounded-xl border border-line px-4 py-3 text-left text-sm ${shown}`}
                  disabled={Boolean(flash)}
                  onClick={() => answer(String(i))}
                >
                  <strong className="mr-2">{"ABCD"[i]}</strong>
                  {choice}
                </button>
              );
            })}
          </div>
        ) : (
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (typed.trim()) answer(typed.trim());
            }}
          >
            <input
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              disabled={Boolean(flash)}
              inputMode="decimal"
              aria-label="Your answer"
              className="rounded-xl border border-line px-4 py-2"
            />
            <button className="lab-button" disabled={Boolean(flash)}>
              Submit
            </button>
          </form>
        )}
        {flash && (
          <p
            role="status"
            className={flash.ok ? "font-semibold text-moss" : "font-semibold text-tomato"}
          >
            {flash.ok
              ? "Correct"
              : `Not quite. Answer: ${q.input === "choice" ? "ABCD"[Number(q.answer)] : q.answer}`}
          </p>
        )}
      </div>
      <button className="mt-5 text-xs underline" onClick={() => setEndsAt(now)}>
        End the rain now
      </button>
    </div>
  );
}
