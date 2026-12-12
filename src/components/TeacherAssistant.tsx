import { AI_DAILY_LIMIT } from "@/lib/ai-usage-limit";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, X, Send, Paperclip, ArrowUpRight } from "lucide-react";
import { createTeacherDraft } from "@/lib/teacher-assistant.functions";
import { type HubDraft, type HubFile, MATERIAL_ACCEPT } from "@/lib/teacher-hub";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { hubDb, checkHub } from "@/hooks/use-teacher-workspace";

export function TeacherDraftReview({
  draft,
  onClose,
  onPublished,
}: {
  draft: HubDraft;
  onClose: () => void;
  onPublished: () => void;
}) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [due, setDue] = useState("");
  const content = draft.content;
  async function publish() {
    setBusy(true);
    setError("");
    try {
      const response = await hubDb().rpc("publish_teacher_draft", {
        _draft_id: draft.id,
        _due_at: due ? new Date(due).toISOString() : null,
      });
      checkHub(response.error);
      onPublished();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not publish the draft.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !busy) onClose();
      }}
    >
      <DialogContent className="max-h-[88dvh] overflow-y-auto border-line bg-paper sm:max-w-2xl">
        <DialogTitle className="font-display text-2xl">{draft.title}</DialogTitle>
        <DialogDescription>
          Review this AI draft for accuracy before sharing it. Answer keys stay private to you.
        </DialogDescription>
        {content.kind === "exam" && (
          <div className="space-y-4">
            <p className="whitespace-pre-wrap text-sm">{content.instructions}</p>
            {content.questions.map((question, index) => (
              <article key={index} className="rounded-xl border border-line p-4 text-sm leading-7">
                <p className="font-mono text-xs text-tomato">QUESTION {index + 1}</p>
                <p>{question.passage}</p>
                <p className="mt-2 font-semibold">{question.prompt}</p>
                <ol className="mt-2 list-inside list-[upper-alpha]">
                  {question.options.map((option, i) => (
                    <li key={i}>{option}</li>
                  ))}
                </ol>
                <details className="mt-3 rounded-lg bg-moss/10 p-3">
                  <summary className="cursor-pointer font-semibold">Teacher answer key</summary>
                  <p>
                    {"ABCD"[question.answer]}. {question.explanation}
                  </p>
                </details>
              </article>
            ))}
            {!draft.published_at && (
              <label className="block text-sm">
                Due date (optional)
                <input
                  className="lab-input mt-2"
                  type="datetime-local"
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                />
              </label>
            )}
          </div>
        )}
        {content.kind === "announcement" && (
          <p className="whitespace-pre-wrap rounded-xl bg-butter/15 p-5 text-sm leading-7">
            {content.body}
          </p>
        )}
        {content.kind === "sort" && (
          <div className="space-y-2">
            {content.files.map((file) => (
              <div key={file.id} className="rounded-lg border border-line p-3 text-sm">
                <strong>{file.title}</strong>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Move to {file.folder}
                </span>
              </div>
            ))}
          </div>
        )}
        {error && (
          <p role="alert" className="text-sm text-tomato">
            {error}
          </p>
        )}
        {!draft.published_at ? (
          <button
            disabled={busy}
            onClick={() => void publish()}
            className="lab-button w-full justify-center disabled:opacity-40"
          >
            {busy
              ? "Saving…"
              : content.kind === "sort"
                ? "Apply file organization"
                : "Publish to this course"}
            <ArrowUpRight size={16} />
          </button>
        ) : (
          <p className="text-sm text-moss">
            Published {new Date(draft.published_at).toLocaleString()}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function TeacherAssistant({
  courseId,
  files,
  onDraft,
  onUpload,
}: {
  courseId?: string | undefined;
  files: HubFile[];
  onDraft: (draft: HubDraft) => void;
  onUpload: (file: File) => Promise<boolean>;
}) {
  const [open, setOpen] = useState(false),
    [task, setTask] = useState<"exam" | "announcement" | "sort">("exam"),
    [prompt, setPrompt] = useState("");
  const [fileIds, setFileIds] = useState<string[]>([]),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const generate = useServerFn(createTeacherDraft);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const promptRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    setFileIds([]);
    setError("");
  }, [courseId]);
  useEffect(() => {
    if (!open) return;
    promptRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!courseId || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await generate({ data: { classId: courseId, task, prompt, fileIds } });
      if ("error" in result) setError(result.error);
      else {
        onDraft(result.draft);
        setOpen(false);
        setPrompt("");
      }
    } catch {
      setError("Could not reach the assistant. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="teacher-assistant">
      {open && (
        <section
          role="region"
          aria-label="Teacher AI assistant"
          className="teacher-assistant-panel"
        >
          <div className="flex items-center justify-between bg-ink p-5 text-paper">
            <div>
              <span className="flex items-center gap-2 font-semibold">
                <Sparkles size={17} /> Your teaching assistant
              </span>
              <p className="mt-1 text-xs text-paper/60">
                Prepare. Review. Publish. · Free for teachers
              </p>
            </div>
            <button aria-label="Close assistant" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <form onSubmit={submit} className="space-y-4 p-5">
            {!courseId && (
              <p className="rounded-xl bg-butter/20 p-3 text-sm">
                Create or select a course to begin.
              </p>
            )}
            <label className="block text-xs font-semibold">
              What are we making?
              <select
                className="lab-input mt-2"
                value={task}
                onChange={(e) => setTask(e.target.value as typeof task)}
              >
                <option value="exam">Generate an exam</option>
                <option value="announcement">Write a student announcement</option>
                <option value="sort">Organize course files</option>
              </select>
            </label>
            <textarea
              ref={promptRef}
              aria-label="Ask your teaching assistant"
              className="lab-input min-h-28"
              required
              minLength={5}
              maxLength={2000}
              placeholder={
                task === "exam"
                  ? "Make 5 questions on sentence boundaries, with a mix of difficulty…"
                  : task === "sort"
                    ? "Group my files by SAT skill and give them clearer names…"
                    : "Tell the class what to prepare for our next session…"
              }
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            {task !== "sort" && (
              <details className="text-xs">
                <summary className="cursor-pointer font-semibold">
                  Attach course files ({fileIds.length}/3)
                </summary>
                <div className="mt-2 max-h-28 space-y-2 overflow-auto">
                  {files.map((file) => (
                    <label key={file.id} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={fileIds.includes(file.id)}
                        disabled={busy || (!fileIds.includes(file.id) && fileIds.length >= 3)}
                        onChange={(e) =>
                          setFileIds((old) =>
                            e.target.checked
                              ? [...old, file.id]
                              : old.filter((id) => id !== file.id),
                          )
                        }
                      />
                      {file.title}
                    </label>
                  ))}
                  {!files.length && (
                    <p className="text-muted-foreground">
                      Upload a file below to add it to the course library, then select it here.
                    </p>
                  )}
                </div>
              </details>
            )}
            <p className="text-[11px] leading-5 text-muted-foreground">
              Selected attachments are sent to OpenAI to prepare your draft. File organization uses
              names only. Nothing is published until you review it.
            </p>
            {error && (
              <p role="alert" className="rounded-lg bg-tomato/10 p-3 text-xs text-tomato">
                {error}
              </p>
            )}
            <div className="flex items-center justify-between gap-3">
              <label
                className={`flex cursor-pointer items-center gap-2 text-xs font-semibold ${busy || !courseId ? "pointer-events-none opacity-40" : ""}`}
              >
                <Paperclip size={15} /> Upload file
                <input
                  aria-label="Attach a file to assistant"
                  className="sr-only"
                  type="file"
                  accept={MATERIAL_ACCEPT}
                  disabled={busy || !courseId}
                  onChange={async (event) => {
                    const file = event.target.files?.[0];
                    if (file) {
                      setBusy(true);
                      try {
                        const uploaded = await onUpload(file);
                        if (!uploaded)
                          setError(
                            "The file could not be uploaded. Check its type and size, then try again.",
                          );
                      } finally {
                        setBusy(false);
                      }
                    }
                    event.target.value = "";
                  }}
                />
              </label>
              <button disabled={busy || !courseId} className="lab-button disabled:opacity-40">
                {busy ? "Working…" : "Prepare draft"}
                <Send size={14} />
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Free for teacher accounts · {AI_DAILY_LIMIT} AI requests per day.
            </p>
          </form>
        </section>
      )}
      <button
        ref={toggleRef}
        aria-label="Open teaching assistant"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="teacher-assistant-bubble"
      >
        <Sparkles size={21} />
        <span>Ask the assistant</span>
        <span className="rounded-full bg-white/20 px-2 py-1 text-[11px] uppercase">Free</span>
      </button>
    </div>
  );
}
