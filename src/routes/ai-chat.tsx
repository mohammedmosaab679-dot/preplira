import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, MessageSquarePlus, Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { askAiTutor } from "@/lib/ai-coach.functions";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { AiUsageMeter } from "@/components/AiUsageMeter";
import { LoginGate, PageShell } from "@/components/PageShell";
import { formatMathNotation } from "@/components/MathNotation";

const suggestions = [
  "Give me a hint for solving a system of equations",
  "Explain how to spot the main idea of a passage",
  "Create one hard SAT Math practice question",
];

type Message = { role: "user" | "assistant"; content: string };

export const Route = createFileRoute("/ai-chat")({
  component: Chat,
  head: () => ({ meta: [{ title: "AI Chatbot | Preplira" }] }),
});

function Chat() {
  const { user, loading } = useAuth();
  const ask = useServerFn(askAiTutor);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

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
    try {
      const result = await ask({
        data: {
          messages: pending
            .slice(-10)
            .map((message) => ({ ...message, content: message.content.slice(0, 2400) })),
        },
      });
      if ("error" in result) throw new Error(result.error);
      setMessages([...pending, { role: "assistant", content: result.reply }]);
    } catch (problem) {
      setMessages(messages);
      setDraft(content);
      setError(
        problem instanceof Error ? problem.message : "The chatbot could not answer. Try again.",
      );
    } finally {
      setBusy(false);
      setRefreshKey((key) => key + 1);
    }
  }

  return (
    <PageShell
      kicker="SAT tools"
      title="AI Chatbot"
      intro="Ask for a hint, an explanation, or an original practice question. Teachers can ask for help preparing a lesson or drill."
    >
      {loading ? (
        <p>Checking your account…</p>
      ) : !user ? (
        <LoginGate what="use the AI chatbot" returnTo="/ai-chat" />
      ) : (
        <ProFeatureGate title="AI Chatbot is included in Pro.">
          <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_16rem]">
            <section className="tutor-chat" aria-label="Chat with Preplira AI">
              <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2 font-semibold">
                  <Sparkles size={17} aria-hidden="true" /> Preplira AI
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
                <ol
                  ref={thread}
                  className="tutor-thread"
                  aria-label="Conversation"
                  aria-live="polite"
                >
                  {messages.map(({ role, content }, index) => (
                    <li key={index} className={role === "user" ? "tutor-question" : "tutor-reply"}>
                      {role === "assistant" ? (
                        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                          <Sparkles size={16} aria-hidden="true" /> Preplira AI
                        </div>
                      ) : (
                        <span className="sr-only">You: </span>
                      )}
                      <p className="whitespace-pre-wrap wrap-anywhere">
                        {formatMathNotation(content)}
                      </p>
                    </li>
                  ))}
                  {busy && (
                    <li className="text-sm text-muted-foreground" role="status">
                      Preplira AI is thinking…
                    </li>
                  )}
                </ol>
              ) : (
                <div className="tutor-empty">
                  <span className="tutor-avatar" aria-hidden="true">
                    <Sparkles size={26} />
                  </span>
                  <h2 className="font-display text-3xl">What are we studying today?</h2>
                  <div className="flex flex-wrap justify-center gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        className="rounded-full border border-line px-3 py-2 text-xs font-medium hover:bg-muted"
                        onClick={() => {
                          setDraft(suggestion);
                          composer.current?.focus();
                        }}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="px-4 pb-4 sm:px-6">
                {error && (
                  <p role="alert" className="mb-2 text-sm text-tomato">
                    {error}
                  </p>
                )}
                <form onSubmit={send} className="tutor-composer">
                  <textarea
                    ref={composer}
                    rows={2}
                    aria-label="Ask Preplira AI"
                    placeholder="Ask a question about the SAT…"
                    value={draft}
                    maxLength={2400}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                      ) {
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
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Enter to send · Shift + Enter for a new line
                </p>
              </div>
            </section>
            <aside>
              <AiUsageMeter refreshKey={refreshKey} />
            </aside>
          </div>
        </ProFeatureGate>
      )}
    </PageShell>
  );
}
