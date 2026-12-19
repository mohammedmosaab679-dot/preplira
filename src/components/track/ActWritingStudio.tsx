import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { ACT_WRITING_PROMPT } from "@/lib/act-content";

const DRAFT_KEY = "preplira:act-essay-draft";
const LIMIT = 40 * 60;

/** The optional ACT essay: the prompt, a 40-minute timer and a draft saved on this browser. */
export function ActWritingStudio() {
  const [text, setText] = useState("");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    try {
      setText(localStorage.getItem(DRAFT_KEY) ?? "");
    } catch {
      /* Draft stays in memory only. */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, text);
    } catch {
      /* Storage blocked: nothing to save. */
    }
  }, [text]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () =>
        setElapsed((value) => {
          if (value + 1 >= LIMIT) setRunning(false);
          return Math.min(LIMIT, value + 1);
        }),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [running]);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const left = LIMIT - elapsed;
  const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  return (
    <div className="grid gap-5">
      <div className="track-card track-rise p-6 md:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          {ACT_WRITING_PROMPT.title}
        </p>
        <p className="mt-3 text-[15px] leading-7">{ACT_WRITING_PROMPT.issue}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {ACT_WRITING_PROMPT.perspectives.map((item) => (
            <div key={item.name} className="rounded-xl border border-line bg-muted/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-tomato">
                {item.name}
              </p>
              <p className="mt-2 text-sm leading-6">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">
          Write a unified, coherent essay about screens in the classroom. Evaluate multiple
          perspectives, state and develop your own, and explain how it relates to them.
        </p>
      </div>
      <div className="track-card track-rise p-6 [animation-delay:80ms]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 font-mono text-sm" aria-live="polite">
            <Clock size={15} aria-hidden="true" /> {time}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setRunning((value) => !value)}
              disabled={left === 0}
              className="rounded-full bg-tomato px-5 py-2 text-sm font-semibold text-tomato-ink disabled:opacity-40"
            >
              {running ? "Pause" : elapsed ? "Resume" : "Start 40-minute timer"}
            </button>
            {elapsed > 0 && (
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setElapsed(0);
                }}
                className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
              >
                Reset
              </button>
            )}
          </div>
        </div>
        <label htmlFor="act-essay" className="sr-only">
          Your essay
        </label>
        <textarea
          id="act-essay"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Plan your thesis, then start writing…"
          className="mt-4 min-h-[320px] w-full resize-y rounded-xl border border-line bg-paper p-4 text-[15px] leading-7 outline-none focus:border-tomato focus:ring-2 focus:ring-ring/30"
        />
        <p className="mt-2 text-xs text-muted-foreground">
          {words} words · saved on this browser. Strong essays are usually 500–800 words.
        </p>
      </div>
    </div>
  );
}
