import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { FileUp, Trash2 } from "lucide-react";
import { readExamPdf } from "@/lib/exam-ai.functions";
import { mergeExamPdf, type ExamPdfSet } from "@/lib/exam-ai/pdf-set";
import { aiSecondsPerQuestion } from "@/lib/exam-ai/profile";
import type { ExamPdfPart } from "@/lib/exam-ai/schemas";
import { PDF_MAX_BYTES, PDF_MAX_PAGES } from "@/lib/pdf-exam";
import { pdfStore, splitPdfs, type PdfFilePart } from "@/lib/pdf-files";
import { QuestionSet } from "../QuestionSet";
import { ErrorNote, ToolCard, primaryButton, quietButton, runAi, type ToolProps } from "./shared";

const store = pdfStore("preplira-exam-pdfs");

export function PdfPractice({ exam, profile, onUsed }: ToolProps) {
  const read = useServerFn(readExamPdf);
  const input = useRef<HTMLInputElement>(null);
  const [sets, setSets] = useState<ExamPdfSet[]>([]);
  const [plan, setPlan] = useState<{ title: string; parts: PdfFilePart[]; pages: number }>();
  const [progress, setProgress] = useState<{ done: number; total: number }>();
  const [open, setOpen] = useState<{ set: ExamPdfSet; timed: boolean }>();
  const [error, setError] = useState("");

  useEffect(() => {
    void store("readonly", (s) => s.getAll())
      .then((rows) =>
        setSets(
          (rows as ExamPdfSet[])
            .filter((set) => set.exam === exam && set.subject === profile.id)
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
        ),
      )
      .catch(() => setError("This browser cannot save imported papers. Enable site storage."));
  }, [exam, profile.id]);

  async function choose(list: FileList | null) {
    setError("");
    setPlan(undefined);
    const files = [...(list ?? [])].slice(0, 2);
    if (!files.length) return;
    if (files.some((file) => file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)))
      return setError("Choose PDF files only.");
    if (files.some((file) => file.size > PDF_MAX_BYTES))
      return setError("Each PDF can be up to 20 MB.");
    try {
      const title = files[0]!.name.replace(/\.pdf$/i, "").slice(0, 80) || "My PDF";
      setPlan({ title, ...(await splitPdfs(files)) });
    } catch (problem) {
      setError(
        problem instanceof Error && /pages|large/i.test(problem.message)
          ? problem.message
          : "This PDF could not be opened. It may be damaged or password-protected.",
      );
    }
  }

  async function convert() {
    if (!plan) return;
    setError("");
    const total = plan.parts.length;
    setProgress({ done: 0, total });
    const results: (ExamPdfPart | null)[] = plan.parts.map(() => null);
    let stop = "";
    let next = 0;
    const worker = async () => {
      while (!stop && next < total) {
        const index = next++;
        const result = await runAi(
          () =>
            read({
              data: {
                ...plan.parts[index]!,
                name: plan.parts[index]!.name.slice(0, 160),
                exam,
                subject: profile.id,
              },
            }),
          "",
        );
        if (typeof result !== "string") results[index] = result.part;
        else if (/allowance|Pro|credits/.test(result)) stop = result;
        setProgress((now) => now && { ...now, done: now.done + 1 });
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    setProgress(undefined);
    onUsed();
    const readParts = results.filter((part) => part !== null);
    const set = mergeExamPdf(readParts, {
      id: crypto.randomUUID().slice(0, 8),
      exam,
      subject: profile.id,
      title: plan.title,
      createdAt: new Date().toISOString(),
    });
    if (!set.questions.length)
      return setError(
        stop ||
          "No multiple-choice questions were found. Pages must be clear, and written-answer questions are skipped.",
      );
    // Pages already read were paid for, so they are kept even when the allowance ran out.
    if (readParts.length < total)
      setError(
        `${total - readParts.length} of ${total} parts could not be read and were skipped. ${stop}`.trim(),
      );
    await store("readwrite", (s) => s.put(set)).catch(() => undefined);
    setSets((old) => [set, ...old]);
    setPlan(undefined);
    if (input.current) input.current.value = "";
  }

  if (open)
    return (
      <div className="grid gap-4">
        <button type="button" className={quietButton} onClick={() => setOpen(undefined)}>
          ← Back to my PDFs
        </button>
        <QuestionSet
          questions={open.set.questions}
          track={exam}
          area={profile.id}
          areaLabel={`${profile.name}: ${open.set.title}`}
          timeLimitSeconds={
            open.timed ? open.set.questions.length * aiSecondsPerQuestion(profile) : undefined
          }
        />
      </div>
    );

  return (
    <ToolCard
      title="Practice your own PDF"
      intro={`Upload an ${profile.name} paper you have the right to use, with its answer key if you have one. Preplira turns its multiple-choice questions into a practice set. The questions stay on this device.`}
    >
      <label className="block rounded-xl border border-dashed border-line p-4 text-sm font-semibold">
        <FileUp size={17} className="mr-2 inline" aria-hidden="true" />
        Choose up to two PDFs ({PDF_MAX_PAGES} pages in total)
        <input
          ref={input}
          className="mt-3 block w-full text-sm"
          type="file"
          accept="application/pdf,.pdf"
          multiple
          disabled={Boolean(progress)}
          onChange={(event) => void choose(event.target.files)}
        />
      </label>
      {plan && (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button
            type="button"
            className={primaryButton}
            disabled={Boolean(progress)}
            onClick={() => void convert()}
          >
            {progress
              ? `Reading part ${progress.done} of ${progress.total}…`
              : "Turn into practice"}
          </button>
          <span className="text-muted-foreground">
            {plan.pages} pages. Uses {plan.parts.length} of your monthly AI requests.
          </span>
        </div>
      )}
      <ErrorNote>{error}</ErrorNote>
      {sets.map((set) => (
        <article key={set.id} className="rounded-xl border border-line p-4">
          <h3 className="font-semibold">{set.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {set.questions.length} questions
            {set.solved > 0 && ` · ${set.solved} answers worked out by AI`}
            {set.skipped > 0 && ` · ${set.skipped} skipped`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className={quietButton}
              onClick={() => setOpen({ set, timed: true })}
            >
              Timed
            </button>
            <button
              type="button"
              className={quietButton}
              onClick={() => setOpen({ set, timed: false })}
            >
              Untimed
            </button>
            <button
              type="button"
              className={quietButton}
              aria-label={`Delete ${set.title}`}
              onClick={() => {
                void store("readwrite", (s) => s.delete(set.id)).catch(() => undefined);
                setSets((old) => old.filter((item) => item.id !== set.id));
              }}
            >
              <Trash2 size={15} aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </ToolCard>
  );
}
