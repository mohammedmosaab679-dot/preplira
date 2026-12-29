import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ImagePlus, Sparkles } from "lucide-react";
import { DesmosGraph } from "@/components/DesmosGraph";
import { formatMathNotation } from "@/components/MathNotation";
import { askExamQuestion } from "@/lib/exam-ai.functions";
import { AI_KINDS, type AiHelpMode } from "@/lib/exam-ai/profile";
import type { ExamHelpReply } from "@/lib/exam-ai/schemas";
import { QUESTION_IMAGE_TYPES } from "@/lib/question-assistant";
import { MAX_ORIGINAL_IMAGE_BYTES, prepareImage } from "@/lib/question-image";
import { PracticePill } from "../PracticePill";
import { ErrorNote, ToolCard, primaryButton, runAi, type ToolProps } from "./shared";

export function QuestionHelp({ exam, profile, onUsed }: ToolProps) {
  const ask = useServerFn(askExamQuestion);
  const kind = AI_KINDS[profile.kind];
  const modes: { id: AiHelpMode; label: string; note: string }[] = [
    { id: "hint", label: "Hint first", note: "One nudge, never the answer" },
    { id: "explain", label: "Explain it", note: "The full reasoning, checked" },
    { id: "check", label: "Check my work", note: "Finds the first mistake" },
    { id: "special", label: kind.special.label, note: kind.special.hint },
  ];
  const [mode, setMode] = useState<AiHelpMode>("hint");
  const [question, setQuestion] = useState("");
  const [work, setWork] = useState("");
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState("");
  const [reply, setReply] = useState<ExamHelpReply>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const show = profile.kind === "code" ? (text: string) => text : formatMathNotation;
  const ready =
    Boolean(file || question.trim()) && (mode !== "check" || Boolean(file || work.trim()));

  useEffect(() => {
    if (!file) return setPreview("");
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (busy || !ready) return;
    setBusy(true);
    setError("");
    setReply(undefined);
    const result = await runAi(
      async () =>
        ask({
          data: {
            exam,
            subject: profile.id,
            mode,
            question,
            work: mode === "check" ? work : "",
            image: file ? await prepareImage(file) : undefined,
          },
        }),
      "That request did not go through. Try a clear picture or type the question.",
    );
    if (typeof result === "string") setError(result);
    else setReply(result);
    setBusy(false);
    onUsed();
  }

  return (
    <ToolCard
      title="Question help"
      intro={`Type or photograph one ${profile.name} question and choose the kind of help you want.`}
    >
      <form className="grid gap-4" onSubmit={(event) => void send(event)}>
        <fieldset disabled={busy} className="grid min-w-0 gap-4">
          <div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Kind of help">
              {modes.map((item) => (
                <PracticePill
                  key={item.id}
                  active={mode === item.id}
                  onClick={() => setMode(item.id)}
                >
                  {item.label}
                </PracticePill>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {modes.find((item) => item.id === mode)!.note}
            </p>
          </div>
          <label className="block text-sm font-semibold">
            Question
            <textarea
              className={`lab-input mt-2 min-h-28 ${profile.kind === "code" ? "font-mono text-sm" : ""}`}
              value={question}
              maxLength={4000}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Paste the question with its choices, or add a picture below."
            />
          </label>
          {mode === "check" && (
            <label className="block text-sm font-semibold">
              {kind.workLabel}
              <textarea
                className="lab-input mt-2 min-h-24"
                value={work}
                maxLength={2500}
                onChange={(event) => setWork(event.target.value)}
              />
            </label>
          )}
          <label className="block rounded-xl border border-dashed border-line p-4 text-sm font-semibold">
            <ImagePlus size={17} className="mr-2 inline" aria-hidden="true" />
            Add a picture
            <input
              className="mt-3 block w-full text-sm"
              type="file"
              accept={QUESTION_IMAGE_TYPES.join(",")}
              onChange={(event) => {
                const next = event.target.files?.[0];
                const allowed =
                  !next ||
                  (next.size <= MAX_ORIGINAL_IMAGE_BYTES &&
                    QUESTION_IMAGE_TYPES.some((type) => type === next.type));
                setError(allowed ? "" : "Choose a PNG, JPEG or WebP picture under 15 MB.");
                if (!allowed) event.target.value = "";
                setFile(allowed ? next : undefined);
              }}
            />
            <span className="mt-2 block text-xs font-normal text-muted-foreground">
              Crop out names and personal details. The picture is sent to the AI and not kept here.
            </span>
          </label>
          {preview && (
            <img
              src={preview}
              alt="Your question"
              className="max-h-64 w-fit max-w-full rounded-lg border border-line object-contain"
            />
          )}
        </fieldset>
        <button className={primaryButton} disabled={busy || !ready}>
          <Sparkles size={16} aria-hidden="true" /> {busy ? "Working on it…" : "Get help"}
        </button>
      </form>
      <ErrorNote>{error}</ErrorNote>
      {reply?.status === "clarify" && (
        <p role="status" className="rounded-xl border border-line p-4 text-sm">
          {reply.message}
        </p>
      )}
      {reply?.status === "ready" && (
        <section
          className="rounded-xl border border-line bg-paper p-5"
          aria-label="Explanation"
          aria-live="polite"
        >
          <h3 className="font-display text-xl font-semibold">{reply.skill}</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7">
            {reply.steps.map((step, index) => (
              <li key={index} className="whitespace-pre-wrap">
                {show(step)}
              </li>
            ))}
          </ol>
          {!!reply.entries?.length && (
            <div className="mt-4 rounded-lg border border-line p-3 text-sm">
              <h4 className="font-semibold">Enter these in Desmos</h4>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                {reply.entries.map((entry, index) => (
                  <li key={index}>
                    <code className="break-all">{entry}</code>
                  </li>
                ))}
              </ol>
              {reply.readout && <p className="mt-2">{show(reply.readout)}</p>}
              <details className="mt-3">
                <summary className="cursor-pointer font-semibold">Open a calculator</summary>
                <DesmosGraph compact />
              </details>
            </div>
          )}
          {reply.answer && <p className="mt-3 font-semibold">{show(reply.answer)}</p>}
          <p className="mt-2 text-sm text-muted-foreground">Tip: {show(reply.takeaway)}</p>
        </section>
      )}
    </ToolCard>
  );
}
