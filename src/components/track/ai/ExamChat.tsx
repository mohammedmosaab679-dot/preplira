import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, MessageSquarePlus, Sparkles } from "lucide-react";
import { formatMathNotation } from "@/components/MathNotation";
import { askExamTutor } from "@/lib/exam-ai.functions";
import { AI_KINDS } from "@/lib/exam-ai/profile";
import { ErrorNote, runAi, type ToolProps } from "./shared";

type Message = { role: "user" | "assistant"; content: string };

export function ExamChat({ exam, profile, onUsed }: ToolProps) {
  const ask = useServerFn(askExamTutor);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const thread = useRef<HTMLOListElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (thread.current) thread.current.scrollTop = thread.current.scrollHeight;
  }, [messages, busy]);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || busy) return;
    const pending: Message[] = [...messages, { role: "user", content }];
    setMessages(pending);
    setDraft("");
    setBusy(true);
    setError("");
    const result = await runAi(
      () =>
        ask({
          data: {
            exam,
            subject: profile.id,
            messages: pending
              .slice(-10)
              .map((message) => ({ ...message, content: message.content.slice(0, 2400) })),
          },
        }),
      "The tutor could not answer. Try again.",
    );
    if (typeof result === "string") {
      setMessages(messages);
      setDraft(content);
      setError(result);
    } else setMessages([...pending, { role: "assistant", content: result.reply }]);
    setBusy(false);
    onUsed();
  }

  return (
    <section className="tutor-chat" aria-label={`Chat with the ${profile.name} tutor`}>
      <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 font-semibold">
          <Sparkles size={17} aria-hidden="true" /> {profile.name} tutor
        </div>
        <button
          type="button"
          disabled={busy || (!messages.length && !draft && !error)}
          className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-semibold disabled:opacity-50"
          onClick={() => {
            setMessages([]);
            setDraft("");
            setError("");
            composer.current?.focus();
          }}
        >
          <MessageSquarePlus size={15} aria-hidden="true" /> New chat
        </button>
      </header>
      {messages.length ? (
        <ol ref={thread} className="tutor-thread" aria-label="Conversation" aria-live="polite">
          {messages.map(({ role, content }, index) => (
            <li key={index} className={role === "user" ? "tutor-question" : "tutor-reply"}>
              <span className="sr-only">{role === "user" ? "You: " : "Tutor: "}</span>
              <p className="whitespace-pre-wrap wrap-anywhere">
                {profile.kind === "code" ? content : formatMathNotation(content)}
              </p>
            </li>
          ))}
          {busy && (
            <li className="text-sm text-muted-foreground" role="status">
              Thinking…
            </li>
          )}
        </ol>
      ) : (
        <div className="tutor-empty">
          <h2 className="font-display text-3xl">What are we studying in {profile.name}?</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {AI_KINDS[profile.kind].starters.map((starter) => (
              <button
                key={starter}
                type="button"
                className="rounded-full border border-line px-3 py-2 text-xs font-medium hover:bg-muted"
                onClick={() => {
                  setDraft(starter);
                  composer.current?.focus();
                }}
              >
                {starter}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="px-4 pb-4 sm:px-6">
        <ErrorNote>{error}</ErrorNote>
        <form onSubmit={(event) => void send(event)} className="tutor-composer">
          <textarea
            ref={composer}
            rows={2}
            aria-label={`Ask the ${profile.name} tutor`}
            placeholder={`Ask about ${profile.name}…`}
            value={draft}
            maxLength={2400}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <button
            type="submit"
            className="tutor-send"
            disabled={busy || !draft.trim()}
            aria-label="Send message"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
