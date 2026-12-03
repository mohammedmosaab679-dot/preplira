import { Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { ImagePlus, Sparkles, Volume2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import { askQuestionAssistant } from "@/lib/ai-coach.functions";
import {
  QUESTION_IMAGE_LIMIT,
  QUESTION_IMAGE_TYPES,
  saveQuestionHandoff,
  type QuestionAssistantMode,
  type QuestionAssistantReply,
} from "@/lib/question-assistant";
import { practicePromptKey, practiceSkill, subjectPracticeBank } from "@/lib/practice-bank";
import { readHistory } from "@/lib/study-history";
import { DesmosGraph } from "./DesmosGraph";
import { AiUsageMeter } from "./AiUsageMeter";
import { ProFeatureGate } from "./ProFeatureGate";
import { formatMathNotation } from "./MathNotation";

const MAX_ORIGINAL_IMAGE_BYTES = 15_000_000;

async function prepareImage(file: File) {
  let blob: Blob = file;
  let mimeType = QUESTION_IMAGE_TYPES.find((type) => type === file.type)!;
  if (file.size > QUESTION_IMAGE_LIMIT) {
    const image = await createImageBitmap(file);
    try {
      const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const painter = canvas.getContext("2d");
      if (!painter) throw new Error("This browser could not resize the image.");
      painter.fillStyle = "white";
      painter.fillRect(0, 0, canvas.width, canvas.height);
      painter.drawImage(image, 0, 0, canvas.width, canvas.height);
      const resized = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.8),
      );
      if (!resized || resized.type !== "image/jpeg" || resized.size > QUESTION_IMAGE_LIMIT) {
        throw new Error("Crop the photo to just the question and try again.");
      }
      blob = resized;
      mimeType = "image/jpeg";
    } finally {
      image.close();
    }
  }
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  return { mimeType, dataBase64: btoa(binary) };
}

const modes = [
  { value: "hint", label: "Hint first" },
  { value: "explain", label: "Explain the steps" },
  { value: "check", label: "Check my work" },
  { value: "desmos", label: "Solve with Desmos" },
] as const;

type Subject = "rw" | "math";

export function QuestionAssistant({
  subject,
  initiallyOpen = false,
}: {
  subject: Subject;
  initiallyOpen?: boolean;
}) {
  const { user, loading } = useAuth();
  const { role } = useAccountRole(user);
  const panel = useRef<HTMLElement>(null);
  const visible = !loading && Boolean(user) && role === "student";
  useEffect(() => {
    if (initiallyOpen && visible) panel.current?.scrollIntoView?.({ block: "start" });
  }, [initiallyOpen, visible]);
  if (!visible || !user) return null;
  return (
    <section ref={panel} className="lab-card mt-8 scroll-mt-24 p-6" id="ai-question-assistant">
      <details open={initiallyOpen}>
        <summary className="cursor-pointer font-display text-2xl">
          <Sparkles className="mr-2 inline text-tomato" size={22} aria-hidden="true" />
          AI Question Assistant <span className="ml-1 text-sm text-tomato">Pro</span>
        </summary>
        <p className="mb-5 mt-2 text-sm text-muted-foreground">
          Upload one SAT question or type it out. Get a hint, a worked explanation, or help checking
          your work.
        </p>
        <ProFeatureGate
          title="AI Question Assistant is included in Pro."
          description="Ask the AI about any practice question: why the right answer works, where your reasoning slipped, and what to try next. The AI Chatbot stays free every month."
        >
          <AssistantForm key={user.id + subject} subject={subject} userId={user.id} />
        </ProFeatureGate>
      </details>
    </section>
  );
}

function AssistantForm({ subject, userId }: { subject: Subject; userId: string }) {
  const ask = useServerFn(askQuestionAssistant);
  const navigate = useNavigate();
  const [mode, setMode] = useState<QuestionAssistantMode>("hint");
  const [question, setQuestion] = useState("");
  const [work, setWork] = useState("");
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState("");
  const [reply, setReply] = useState<QuestionAssistantReply>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [drillIds, setDrillIds] = useState<string[]>([]);
  const [voice, setVoice] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setVoice("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function stopVoice() {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (busy || (!question.trim() && !file) || (mode === "check" && !work.trim() && !file)) return;
    stopVoice();
    setBusy(true);
    setError("");
    setReply(undefined);
    setDrillIds([]);
    try {
      const image = file ? await prepareImage(file) : undefined;
      const result = await ask({
        data: { subject, mode, question, work: mode === "check" ? work : "", image },
      });
      if ("error" in result) throw new Error(result.error);
      if (result.status === "ready") {
        const seen = new Set(
          readHistory(userId).flatMap((attempt) =>
            attempt.items.flatMap((item) =>
              item.examDetail ? [practicePromptKey(item.examDetail)] : [],
            ),
          ),
        );
        const supplied = result.mistake
          ? practicePromptKey({ passage: result.mistake.passage, prompt: result.mistake.question })
          : "";
        const matches = subjectPracticeBank(subject).questions.filter(
          (item) =>
            practiceSkill(item.skill) === practiceSkill(result.skill) &&
            practicePromptKey(item) !== supplied,
        );
        const fresh = matches.filter((item) => !seen.has(practicePromptKey(item)));
        setDrillIds((fresh.length ? fresh : matches).slice(0, 3).map((item) => item.id));
      }
      setReply(result);
    } catch (problem) {
      setError(
        problem instanceof Error && problem.message.length < 200
          ? problem.message
          : "That request did not go through. Try a clear image or type the question.",
      );
    } finally {
      setBusy(false);
      setRefresh((count) => count + 1);
    }
  }

  function speak() {
    if (!voice || reply?.status !== "ready") return;
    if (speaking) return stopVoice();
    const text = [
      ...reply.steps,
      reply.answer ? "Answer. " + reply.answer : "",
      reply.takeaway,
      reply.desmos?.readout ?? "",
    ]
      .filter(Boolean)
      .join(". ");
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en";
    speech.rate = 0.92;
    speech.onend = () => setSpeaking(false);
    speech.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(speech);
  }

  async function handoff(destination: "plan" | "revision") {
    if (reply?.status !== "ready") return;
    const saved = saveQuestionHandoff(userId, destination, {
      subject,
      skill: reply.skill,
      takeaway: reply.takeaway,
      ...(destination === "revision" && reply.mistake ? { mistake: reply.mistake } : {}),
    });
    if (!saved) {
      setError("This browser could not pass the question to that tool.");
      return;
    }
    await navigate({
      to: "/dashboard",
      search: { view: destination, ai: true },
      hash: destination === "plan" ? "ai-study-plan" : "ai-mistake-lab",
    });
  }

  return (
    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_15rem]">
      <div className="min-w-0 space-y-5">
        <form className="grid gap-4" onSubmit={(event) => void send(event)}>
          <p className="text-sm text-muted-foreground">
            SAT Math, Reading and Writing, and SAT-related Desmos help only.
          </p>
          <fieldset disabled={busy} className="grid min-w-0 gap-4">
            <label className="block text-sm font-semibold">
              How should the assistant help?
              <select
                className="lab-input mt-2"
                value={mode}
                onChange={(event) => setMode(event.target.value as QuestionAssistantMode)}
              >
                {modes
                  .filter((item) => subject === "math" || item.value !== "desmos")
                  .map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Question or extra context
              <textarea
                className="lab-input mt-2 min-h-24"
                value={question}
                maxLength={2200}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Type your SAT question or say what part of the photo to look at."
              />
            </label>
            {mode === "check" && (
              <label className="block text-sm font-semibold">
                Your work
                <textarea
                  className="lab-input mt-2 min-h-20"
                  value={work}
                  maxLength={900}
                  onChange={(event) => setWork(event.target.value)}
                  placeholder="Type your steps here if they aren’t visible in the photo."
                />
              </label>
            )}
            <label className="block rounded-xl border border-dashed border-line p-4 text-sm font-semibold">
              <ImagePlus size={17} className="mr-2 inline" aria-hidden="true" />
              Upload a question image
              <input
                className="mt-3 block w-full text-sm"
                type="file"
                accept={QUESTION_IMAGE_TYPES.join(",")}
                onChange={(event) => {
                  const next = event.target.files?.[0];
                  setError("");
                  if (
                    next &&
                    (next.size > MAX_ORIGINAL_IMAGE_BYTES ||
                      !QUESTION_IMAGE_TYPES.some((type) => type === next.type))
                  ) {
                    setFile(undefined);
                    event.target.value = "";
                    setError("Choose a PNG, JPEG, or WebP image under 15 MB.");
                  } else setFile(next);
                }}
              />
              <span className="mt-2 block text-xs font-normal text-muted-foreground">
                PNG, JPEG, or WebP up to 15 MB. Crop out names and personal details before
                uploading. The image is sent to the AI for analysis.
              </span>
            </label>
            {preview && (
              <img
                src={preview}
                alt="Selected question preview"
                className="max-h-64 w-fit max-w-full rounded-lg border border-line object-contain"
              />
            )}
          </fieldset>
          <button
            className="lab-button w-fit disabled:opacity-50"
            disabled={
              busy || (!file && !question.trim()) || (mode === "check" && !file && !work.trim())
            }
          >
            <Sparkles size={16} aria-hidden="true" />{" "}
            {busy ? "Reading your question…" : "Ask assistant"}
          </button>
        </form>
        {busy && (
          <p role="status" className="text-sm text-muted-foreground">
            Working on your question…
          </p>
        )}
        {error && (
          <p role="alert" className="text-sm text-tomato">
            {error}
          </p>
        )}
        {reply?.status === "clarify" && (
          <p role="status" className="rounded-xl border border-line p-4">
            {reply.message}
          </p>
        )}
        {reply?.status === "ready" && (
          <section
            className="rounded-xl border border-line bg-paper p-4 sm:p-6"
            aria-label="Question explanation"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl" aria-live="polite">
                {reply.skill}
              </h3>
              {voice && (
                <button type="button" className="lab-button-secondary" onClick={speak}>
                  <Volume2 size={16} aria-hidden="true" />
                  {speaking ? "Stop reading" : "Read aloud"}
                </button>
              )}
            </div>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7">
              {reply.steps.map((step, index) => (
                <li key={index}>{formatMathNotation(step)}</li>
              ))}
            </ol>
            {reply.answer && (
              <p className="mt-3 font-semibold">{formatMathNotation(reply.answer)}</p>
            )}
            <p className="mt-2 text-sm text-muted-foreground">
              {formatMathNotation(reply.takeaway)}
            </p>
            {reply.desmos && (
              <div className="mt-4 rounded-lg border border-line p-3">
                <h4 className="font-semibold">Enter these in Desmos</h4>
                <ol className="mt-2 list-decimal space-y-1 pl-5">
                  {reply.desmos.entries.map((entry, index) => (
                    <li key={index}>
                      <code className="break-all text-sm">{entry}</code>
                    </li>
                  ))}
                </ol>
                <p className="mt-2 text-sm">{formatMathNotation(reply.desmos.readout)}</p>
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-semibold">
                    Open a blank calculator
                  </summary>
                  <DesmosGraph compact />
                </details>
                <Link
                  to="/desmos-practice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold underline"
                >
                  Open Desmos practice
                </Link>
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {!!drillIds.length && (
                <Link
                  to="/practice"
                  search={{ view: "bank", subject, ids: drillIds.join(",") }}
                  className="lab-button"
                >
                  Practice this skill
                </Link>
              )}
              <button
                type="button"
                className="lab-button-secondary"
                onClick={() => void handoff("plan")}
              >
                Add focus to Study Plan
              </button>
              {reply.mistake && (
                <button
                  type="button"
                  className="lab-button-secondary"
                  onClick={() => void handoff("revision")}
                >
                  Send to Mistake Lab
                </button>
              )}
            </div>
          </section>
        )}
      </div>
      <div className="flex justify-end">
        <AiUsageMeter refreshKey={refresh} />
      </div>
    </div>
  );
}
