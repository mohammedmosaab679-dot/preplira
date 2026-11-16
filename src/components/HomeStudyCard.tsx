import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Bookmark, Sparkles } from "lucide-react";
export function HomeStudyCard() {
  const [picked, setPicked] = useState<number | null>(null);
  const options = ["offer", "offers", "have offered", "are offering"];
  return (
    <div className="relative animate-rise [animation-delay:120ms]">
      <div className="absolute -right-3 -top-5 z-10 hidden rounded-xl border border-ink/10 bg-butter px-4 py-3 font-display text-sm shadow-sm animate-note md:block">
        One rule. One breakthrough.
      </div>
      <div className="overflow-hidden rounded-[26px] border border-line bg-paper shadow-[0_16px_60px_-24px_rgba(52,30,18,.25)]">
        <div className="flex items-center justify-between border-b border-line bg-ink px-5 py-4 text-paper">
          <span className="lab-eyebrow opacity-70">Inside the lab</span>
          <span className="flex items-center gap-2 text-xs">
            <span className="size-1.5 rounded-full bg-butter animate-breathe" />
            Try a question
          </span>
        </div>
        <div className="p-6 md:p-7">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="rounded-full bg-moss/10 px-2.5 py-1 font-semibold text-moss">
              Grammar
            </span>
            <span>Subject–verb agreement</span>
          </div>
          <p className="mt-5 font-display text-xl leading-8">
            The collection of handwritten letters{" "}
            <span className="border-b-2 border-tomato px-3">_____</span> a glimpse into the
            scientist’s early life.
          </p>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">
            Which choice follows Standard English conventions?
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {options.map((text, i) => (
              <button
                key={text}
                disabled={picked !== null}
                onClick={() => setPicked(i)}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm transition-all ${picked === null ? "border-line hover:border-tomato hover:bg-tomato/5" : i === 1 ? "border-moss bg-moss/10" : picked === i ? "border-tomato bg-tomato/5" : "border-line opacity-50"}`}
              >
                <span className="font-mono text-[10px] text-muted-foreground">
                  {String.fromCharCode(65 + i)}
                </span>
                {text}
                {picked !== null && i === 1 && <Check size={15} className="ml-auto text-moss" />}
              </button>
            ))}
          </div>
          {picked !== null ? (
            <div role="status" className="animate-rise mt-4 rounded-xl bg-butter/20 p-4">
              <strong className="text-sm">
                {picked === 1
                  ? "Exactly. Find the real subject."
                  : "The subject is “collection,” not “letters.”"}
              </strong>
              <p className="mt-1 text-xs leading-6 text-muted-foreground">
                Cover “of handwritten letters.” A collection <em>offers</em> a glimpse. A nearby
                plural noun doesn’t control the verb.
              </p>
              <button
                onClick={() => setPicked(null)}
                className="mt-2 text-xs font-semibold underline"
              >
                Try again
              </button>
            </div>
          ) : (
            <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-xs text-muted-foreground">
              <Sparkles size={14} className="text-tomato" />
              Understand the answer. Take the skill with you.
            </div>
          )}
        </div>
        <Link
          to="/learn"
          className="flex items-center justify-between border-t border-line px-6 py-4 text-xs font-semibold transition-colors hover:bg-butter/20"
        >
          Explore the complete lesson library
          <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] font-semibold text-muted-foreground">
        <span>Learn the pattern</span>
        <span>Practice with purpose</span>
        <span>Review what matters</span>
      </div>
    </div>
  );
}
