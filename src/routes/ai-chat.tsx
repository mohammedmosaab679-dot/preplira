import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Send } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { askAiTutor } from "@/lib/ai-coach.functions";
import { AiUsageMeter } from "@/components/AiUsageMeter";
import { LoginGate, PageShell } from "@/components/PageShell";
import { formatMathNotation } from "@/components/MathNotation";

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
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <section className="teacher-panel space-y-5">
            {messages.length > 0 && (
              <ol
                className="max-h-[55vh] space-y-3 overflow-y-auto"
                aria-label="Conversation"
                aria-live="polite"
              >
                {messages.map(({ role, content }, index) => (
                  <li
                    key={index}
                    className={`rounded-2xl p-4 text-sm leading-7 ${role === "user" ? "bg-moss/10" : "border border-line"}`}
                  >
                    <span className="block font-semibold">
                      {role === "user" ? "You" : "Preplira AI"}
                    </span>
                    <p className="whitespace-pre-wrap">{formatMathNotation(content)}</p>
                  </li>
                ))}
              </ol>
            )}
            <form onSubmit={send} className="grid gap-3">
              <label className="grid gap-2 text-sm font-semibold">
                Your question
                <textarea
                  className="lab-input min-h-24"
                  placeholder="How do I find the median from a frequency table?"
                  value={draft}
                  maxLength={2400}
                  onChange={(event) => setDraft(event.target.value)}
                />
              </label>
              <div className="flex flex-wrap gap-3">
                <button className="lab-button" disabled={busy || !draft.trim()}>
                  <Send size={16} /> {busy ? "Thinking…" : "Send"}
                </button>
                {messages.length > 0 && (
                  <button
                    type="button"
                    disabled={busy}
                    className="lab-button-secondary"
                    onClick={() => {
                      setMessages([]);
                      setError("");
                    }}
                  >
                    New chat
                  </button>
                )}
              </div>
            </form>
            {error && (
              <p role="alert" className="text-sm text-tomato">
                {error}
              </p>
            )}
          </section>
          <aside>
            <AiUsageMeter refreshKey={refreshKey} />
          </aside>
        </div>
      )}
    </PageShell>
  );
}
