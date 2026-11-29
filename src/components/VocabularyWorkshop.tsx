import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, RotateCcw, Search, Volume2 } from "lucide-react";
import {
  CONTEXT_WORDS,
  readVocabulary,
  saveWordReview,
  subscribeVocabulary,
  WORD_GROUPS,
  wordSession,
  type ContextWord,
  type VocabularyProgress,
} from "@/lib/vocabulary";

export function VocabularyWorkshop() {
  const [progress, setProgress] = useState<VocabularyProgress>({});
  const [group, setGroup] = useState("All themes"),
    [query, setQuery] = useState(""),
    [limit, setLimit] = useState(8);
  const [session, setSession] = useState<ContextWord[]>([]),
    [index, setIndex] = useState(0),
    [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(false),
    [score, setScore] = useState(0),
    [message, setMessage] = useState("");
  const [now, setNow] = useState(0);
  const [speechError, setSpeechError] = useState("");
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function pronounce(term: string) {
    setSpeechError("");
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== "function") {
      setSpeechError("Pronunciation audio is unavailable in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const speech = new window.SpeechSynthesisUtterance(term);
    speech.lang = "en-US";
    speech.rate = 0.85;
    speech.onerror = (event) => {
      if (event.error !== "canceled" && event.error !== "interrupted") {
        setSpeechError("Pronunciation audio couldn’t play. Try again.");
      }
    };
    window.speechSynthesis.speak(speech);
  }
  useEffect(() => {
    const update = () => {
      setProgress(readVocabulary());
      setNow(Date.now());
    };
    update();
    const off = subscribeVocabulary(update);
    const timer = setInterval(update, 60000);
    return () => {
      off();
      clearInterval(timer);
    };
  }, []);
  const due = CONTEXT_WORDS.filter(
    (w) => progress[w.id] && Date.parse(progress[w.id]!.dueAt) <= now,
  ).length;
  const learned = Object.keys(progress).length,
    familiar = Object.values(progress).filter((r) => r.level >= 3).length;
  const search = query.trim().toLowerCase();
  const matches = CONTEXT_WORDS.filter(
    (w) =>
      (group === "All themes" || w.group === group) &&
      `${w.id} ${w.meaning}`.toLowerCase().includes(search),
  );
  const rank = (word: ContextWord) => (word.id === search ? 0 : word.id.startsWith(search) ? 1 : 2);
  const available = search ? matches.sort((a, b) => rank(a) - rank(b)) : matches;
  const word = session[index];
  function start(words: ContextWord[]) {
    if (!words.length) {
      setMessage("Nothing in this queue yet. Try a new word or choose another theme.");
      return;
    }
    setSession(words);
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
    setMessage("");
  }
  function next(confident: boolean) {
    if (!word || picked === null) return;
    const correct = picked === word.answer;
    if (!saveWordReview(word.id, correct, confident))
      setMessage(
        "Your answer is checked, but this browser could not save the review. Check available storage before leaving.",
      );
    setScore((n) => n + Number(correct));
    if (index === session.length - 1) setDone(true);
    else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }
  return (
    <section
      id="word-workshop"
      className="lab-word-workshop scroll-mt-28"
      aria-labelledby="word-workshop-title"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="lab-eyebrow text-tomato">
            {CONTEXT_WORDS.length.toLocaleString("en-US")} words to study
          </span>
          <h2 id="word-workshop-title" className="mt-2 font-display text-3xl">
            Study and review
          </h2>
        </div>
        <BookOpen size={25} className="text-tomato" aria-hidden="true" />
      </div>
      <p className="mb-6 max-w-2xl text-sm leading-7 text-muted-foreground">
        Browse definitions, answer five questions at a time, and come back when words are due for
        review.
      </p>
      {speechError && (
        <p role="status" className="mb-4 text-sm text-muted-foreground">
          {speechError}
        </p>
      )}
      {!session.length ? (
        <>
          <div className="lab-word-mission">
            <div>
              <span className="lab-eyebrow text-paper/60">Five words. One useful habit.</span>
              <h3 className="mt-3 font-display text-2xl">Make vocabulary make sense.</h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-paper/65">
                Predict the meaning from the sentence, then test it. Your recall schedules the next
                review.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  className="lab-button bg-butter! text-ink!"
                  disabled={learned === CONTEXT_WORDS.length}
                  onClick={() => start(wordSession(progress, "new", Date.now(), group))}
                >
                  Learn 5 new words <ArrowRight size={14} />
                </button>
                <button
                  className="lab-button-secondary border-paper/35! text-paper! hover:bg-paper/10!"
                  disabled={!due}
                  onClick={() => start(wordSession(progress, "due", Date.now(), group))}
                >
                  <RotateCcw size={14} /> Review due words{due ? ` (${due})` : ""}
                </button>
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-6 self-center">
              <div>
                <dt className="text-xs text-paper/60">Explored</dt>
                <dd className="mt-2 font-display text-4xl">
                  {learned}
                  <span className="text-lg text-paper/40">
                    {" "}
                    / {CONTEXT_WORDS.length.toLocaleString("en-US")}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-paper/60">Due now</dt>
                <dd className="mt-2 font-display text-4xl">{due}</dd>
              </div>
              <div>
                <dt className="text-xs text-paper/60">Sticking</dt>
                <dd className="mt-2 font-display text-4xl">{familiar}</dd>
              </div>
            </dl>
          </div>
          <div className="my-5 grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="relative">
              <span className="sr-only">Find a vocabulary word</span>
              <Search size={15} className="absolute left-4 top-3.5 text-muted-foreground" />
              <input
                className="lab-input pl-10!"
                placeholder="Find a word or meaning…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(8);
                }}
              />
            </label>
            <label>
              <span className="sr-only">Vocabulary theme</span>
              <select
                className="lab-input"
                value={group}
                onChange={(e) => {
                  setGroup(e.target.value);
                  setLimit(8);
                }}
              >
                <option>All themes</option>
                {WORD_GROUPS.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {available.slice(0, limit).map((w) => (
              <div key={w.id} className="lab-card p-5">
                <span className="lab-eyebrow text-muted-foreground">
                  {w.partOfSpeech ?? w.group}
                </span>
                <h3 className="mt-3 font-display text-2xl">{w.id}</h3>
                <details className="mt-2 text-sm">
                  <summary className="cursor-pointer font-medium">Meaning</summary>
                  <p className="mt-2 leading-relaxed">{w.meaning}</p>
                </details>
                <p className="mt-2 text-xs text-muted-foreground">
                  {!progress[w.id]
                    ? "Not explored yet"
                    : progress[w.id]!.level >= 3
                      ? "Sticking · keep reviewing"
                      : "Learning · revisit the clue"}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-xs font-semibold text-tomato">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5"
                    aria-label={"Hear pronunciation of " + w.id}
                    onClick={() => pronounce(w.id)}
                  >
                    <Volume2 size={15} aria-hidden="true" /> Listen
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5"
                    onClick={() => start([w])}
                  >
                    Practice question <ArrowRight size={12} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {!available.length && (
            <p className="py-6 text-sm text-muted-foreground">
              No words match that search. Try another meaning or theme.
            </p>
          )}
          {available.length > limit && (
            <button className="lab-button-secondary mt-5" onClick={() => setLimit((n) => n + 8)}>
              Show more words ({available.length - limit})
            </button>
          )}
        </>
      ) : done ? (
        <div className="lab-card bg-moss/8! p-7">
          <span className="lab-eyebrow text-moss">A little more familiar</span>
          <h3 className="mt-3 font-display text-3xl">
            {score} of {session.length} meanings found.
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Correct words return after a day or more. Missed words return in ten minutes. Repeating
            a word immediately does not raise its retention level.
          </p>
          <button
            className="lab-button mt-5"
            onClick={() => {
              setSession([]);
              setDone(false);
            }}
          >
            Back to my words <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        word && (
          <div className="lab-card overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
              <button
                className="inline-flex items-center gap-2 text-xs text-muted-foreground"
                onClick={() => setSession([])}
              >
                <ArrowLeft size={13} /> Word shelf
              </button>
              <span className="font-mono text-xs">
                Word {index + 1} of {session.length}
              </span>
            </div>
            <div className="p-6 md:p-8">
              <span className="lab-eyebrow text-tomato">{word.group}</span>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <h3 className="font-display text-4xl">{word.id}</h3>
                <button
                  type="button"
                  className="lab-button-secondary"
                  aria-label={"Hear pronunciation of " + word.id}
                  onClick={() => pronounce(word.id)}
                >
                  <Volume2 size={16} aria-hidden="true" /> Listen
                </button>
              </div>
              {word.sentence && (
                <blockquote className="my-6 border-l-2 border-tomato pl-5 font-display text-xl leading-9">
                  {word.sentence.split(new RegExp(`(${word.id})`, "i")).map((part, i) =>
                    part.toLowerCase() === word.id ? (
                      <mark key={i} className="bg-butter/35 text-ink">
                        {part}
                      </mark>
                    ) : (
                      part
                    ),
                  )}
                </blockquote>
              )}
              <p className="mb-4 mt-4 text-sm font-semibold">
                {word.sentence
                  ? "Which meaning fits this context most precisely?"
                  : "Which choice gives a meaning of this word?"}
              </p>
              <div className="grid gap-3 md:grid-cols-2" role="group" aria-label="Word meanings">
                {word.choices.map((c, i) => (
                  <button
                    key={c.text}
                    disabled={picked !== null}
                    aria-pressed={picked === i}
                    className={`lab-word-choice ${picked !== null && i === word.answer ? "is-correct" : picked === i ? "is-missed" : ""}`}
                    onClick={() => setPicked(i)}
                  >
                    <span className="font-mono text-xs">{String.fromCharCode(65 + i)}</span>
                    <span>{c.text}</span>
                    {picked !== null && i === word.answer && (
                      <Check size={16} className="ml-auto shrink-0" />
                    )}
                  </button>
                ))}
              </div>
              {picked !== null && (
                <div className="mt-6" role="status">
                  <div className="rounded-xl bg-butter/15 p-5">
                    <span className="lab-eyebrow text-moss">
                      {word.dictionary ? "Definition" : "The clue that matters"}
                    </span>
                    <p className="mt-2 text-sm leading-7">{word.clue}</p>
                    {picked !== word.answer && (
                      <p className="mt-3 text-sm leading-7">
                        <strong>Your choice:</strong> {word.choices[picked]!.why}
                      </p>
                    )}
                  </div>
                  <details className="mt-4 text-sm">
                    <summary className="cursor-pointer font-semibold">
                      Why the other meanings fail
                    </summary>
                    <div className="mt-3 space-y-3">
                      {word.choices
                        .filter((_, i) => i !== word.answer)
                        .map((c) => (
                          <p key={c.text} className="leading-7 text-muted-foreground">
                            <strong className="text-ink">{c.text}:</strong> {c.why}
                          </p>
                        ))}
                    </div>
                  </details>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {picked === word.answer ? (
                      <>
                        <button className="lab-button" onClick={() => next(true)}>
                          {word.dictionary ? "I knew the meaning" : "I understood the clue"}{" "}
                          <ArrowRight size={14} />
                        </button>
                        <button className="lab-button-secondary" onClick={() => next(false)}>
                          I guessed — keep it in review
                        </button>
                      </>
                    ) : (
                      <button className="lab-button" onClick={() => next(false)}>
                        Keep this word in review <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      )}
      {message && (
        <p role="status" className="mt-4 rounded-xl bg-butter/20 p-4 text-sm leading-7">
          {message}
        </p>
      )}
      <p className="mt-5 text-[11px] leading-6 text-muted-foreground">
        Progress stays in this browser. “Sticking” means successful recall on at least three spaced
        reviews, not an SAT score or a guarantee of mastery.
      </p>
    </section>
  );
}
