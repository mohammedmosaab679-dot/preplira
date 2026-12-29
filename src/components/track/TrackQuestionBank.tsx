import type { ExamTrack } from "@/lib/track";
import { useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Bookmark, Check, Plus, Search, X } from "lucide-react";
import { TrackSection } from "./TrackFrame";
import { QuestionSet } from "./QuestionSet";
import { PracticePill as Pill } from "./PracticePill";
import { parseMarkup } from "@/lib/track-questions";
import {
  filterBank,
  readBankRecord,
  writeBankRecord,
  type BankItem,
  type BankRecord,
  type BankStatus,
} from "@/lib/track-bank";
import type { ActDifficulty } from "@/lib/act-difficulty";

const PAGE_SIZE = 18;
const MAX_SET = 20;
const FIELD =
  "mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato focus-visible:ring-2 focus-visible:ring-ring";
const SECONDARY =
  "inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-tomato hover:text-tomato disabled:opacity-40 disabled:hover:border-line disabled:hover:text-foreground";
const PRIMARY =
  "inline-flex items-center gap-1.5 rounded-full bg-tomato px-5 py-2 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90 disabled:opacity-40";

const LEVELS: readonly { id: ActDifficulty; label: string }[] = [
  { id: "easy", label: "Easy" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
];
const STATUSES: readonly { id: BankStatus; label: string }[] = [
  { id: "all", label: "All questions" },
  { id: "new", label: "Not tried yet" },
  { id: "missed", label: "Missed" },
  { id: "correct", label: "Answered right" },
  { id: "saved", label: "Saved" },
];
const levelLabel = (level: ActDifficulty) => LEVELS.find((item) => item.id === level)!.label;

/** What a row shows: the question, or the underlined words for ACT English. */
function promptOf({ question }: BankItem) {
  if (question.prompt) return question.prompt;
  const piece = question.passage?.paragraphs
    ?.flatMap(parseMarkup)
    .find((part) => part.ref !== undefined && part.ref === question.ref);
  return piece ? `Best option for “${piece.text.trim()}”` : `Underlined portion ${question.ref}`;
}

type Loaded = { area: string; items: BankItem[] };

/** Browse, filter, save and practice every question of one ACT or AP subject. */
export function TrackQuestionBank({
  track,
  area,
  areaLabel,
  topicLabel,
  load,
  header,
  subjectPicker,
}: {
  track: ExamTrack;
  area: string;
  areaLabel: string;
  /** What groups the questions: "Topic" or "Unit". */
  topicLabel: string;
  load: (area: string) => Promise<BankItem[]>;
  /** Page title, hidden while a question is open. */
  header: ReactNode;
  subjectPicker?: ReactNode;
}) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [failed, setFailed] = useState(false);
  const [record, setRecord] = useState<BankRecord>({ saved: [], results: {} });
  const [topic, setTopic] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<ActDifficulty | null>(null);
  const [status, setStatus] = useState<BankStatus>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);
  const [session, setSession] = useState<BankItem[] | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const search = useDeferredValue(query);

  useEffect(() => {
    let live = true;
    setFailed(false);
    setTopic(null);
    setPicked([]);
    setSession(null);
    setRecord(readBankRecord(track, area));
    load(area)
      .then((items) => live && setLoaded({ area, items }))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [track, area, load]);

  useEffect(() => setPage(1), [area, topic, difficulty, status, search]);

  const items = loaded?.area === area ? loaded.items : null;
  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items ?? []) counts.set(item.topic, (counts.get(item.topic) ?? 0) + 1);
    return [...counts];
  }, [items]);
  const hasLevels = Boolean(items?.some((item) => item.difficulty));
  // Everything but the level, so each level button can show how many questions it would leave.
  const beforeLevel = useMemo(
    () => filterBank(items ?? [], { topic, difficulty: null, status, query: search }, record),
    [items, topic, status, search, record],
  );
  const shown = useMemo(
    () => (difficulty ? beforeLevel.filter((item) => item.difficulty === difficulty) : beforeLevel),
    [beforeLevel, difficulty],
  );
  const pages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const questions = useMemo(() => session?.map((item) => item.question) ?? [], [session]);

  const update = (change: (record: BankRecord) => BankRecord) => {
    const next = change(readBankRecord(track, area));
    writeBankRecord(track, area, next);
    setRecord(next);
  };
  const toggleSaved = (key: string) =>
    update((old) => ({
      ...old,
      saved: old.saved.includes(key)
        ? old.saved.filter((item) => item !== key)
        : [...old.saved, key],
    }));
  const togglePicked = (key: string) =>
    setPicked((old) =>
      old.includes(key)
        ? old.filter((item) => item !== key)
        : old.length < MAX_SET
          ? [...old, key]
          : old,
    );
  const open = (next: BankItem[]) => {
    setSession(next);
    window.scrollTo({ top: 0 });
  };
  const close = () => {
    setSession(null);
    requestAnimationFrame(() => listRef.current?.scrollIntoView?.({ block: "start" }));
  };
  const goTo = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView?.({ block: "start" });
  };

  if (session) {
    const one = session.length === 1 ? session[0]! : null;
    const at = one ? shown.findIndex((item) => item.key === one.key) : -1;
    const next = at >= 0 ? shown[at + 1] : undefined;
    return (
      <TrackSection>
        <div className="mb-5 flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-semibold">{areaLabel}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {one
                ? [one.topic, one.difficulty && levelLabel(one.difficulty)]
                    .filter(Boolean)
                    .join(" · ")
                : `Your set · ${session.length} questions`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={close} className={SECONDARY}>
              Back to the bank
            </button>
            {one && (
              <button
                type="button"
                aria-pressed={record.saved.includes(one.key)}
                onClick={() => toggleSaved(one.key)}
                className={SECONDARY}
              >
                <Bookmark
                  size={14}
                  aria-hidden="true"
                  fill={record.saved.includes(one.key) ? "currentColor" : "none"}
                />
                {record.saved.includes(one.key) ? "Saved" : "Save"}
              </button>
            )}
            {next && (
              <button type="button" onClick={() => open([next])} className={SECONDARY}>
                Next question
              </button>
            )}
          </div>
        </div>
        <div className="max-w-5xl">
          <QuestionSet
            key={session.map((item) => item.key).join()}
            questions={questions}
            track={track}
            area={area}
            areaLabel={`${areaLabel} · Question bank`}
            practice
            correction
            onAnswered={(id, right) => {
              const key = session.find((item) => item.question.id === id)?.key;
              if (key) update((old) => ({ ...old, results: { ...old.results, [key]: right } }));
            }}
          />
        </div>
      </TrackSection>
    );
  }

  return (
    <TrackSection>
      {header}
      <div className="track-card grid gap-5 p-5 md:p-6">
        <div
          className={`grid gap-4 sm:grid-cols-2 ${subjectPicker ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
        >
          {subjectPicker}
          <label className="min-w-0 text-sm font-semibold">
            {topicLabel}
            <select
              value={topic ?? ""}
              disabled={!items}
              onChange={(event) => setTopic(event.target.value || null)}
              className={FIELD}
            >
              <option value="">
                {items ? `All ${topicLabel.toLowerCase()}s (${items.length})` : "Loading…"}
              </option>
              {topics.map(([name, count]) => (
                <option key={name} value={name}>
                  {name} ({count})
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold">
            Show
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value as BankStatus)}
              className={FIELD}
            >
              {STATUSES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold">
            Search
            <span className="relative block">
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="A word or skill"
                className={`${FIELD} pl-9 font-normal`}
              />
            </span>
          </label>
        </div>
        {hasLevels && (
          <fieldset>
            <legend className="text-sm font-semibold">Difficulty</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <Pill active={!difficulty} onClick={() => setDifficulty(null)}>
                All ({beforeLevel.length})
              </Pill>
              {LEVELS.map((level) => (
                <Pill
                  key={level.id}
                  active={difficulty === level.id}
                  onClick={() => setDifficulty(level.id)}
                >
                  {level.label} ({beforeLevel.filter((item) => item.difficulty === level.id).length}
                  )
                </Pill>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <div
        ref={listRef}
        className="mt-6 mb-4 flex scroll-mt-24 flex-wrap items-center justify-between gap-3"
      >
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {failed
            ? ""
            : items
              ? `${shown.length} question${shown.length === 1 ? "" : "s"}`
              : "Loading questions…"}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {picked.length > 0 && (
            <button type="button" onClick={() => setPicked([])} className={SECONDARY}>
              Clear set
            </button>
          )}
          <button
            type="button"
            disabled={!picked.length}
            onClick={() =>
              open(picked.flatMap((key) => (items ?? []).filter((item) => item.key === key)))
            }
            className={PRIMARY}
          >
            Practice my set ({picked.length}/{MAX_SET})
          </button>
        </div>
      </div>

      {failed && (
        <p role="alert" className="track-card p-6 text-sm text-muted-foreground">
          The questions did not load. Check your connection and refresh the page.
        </p>
      )}
      {items && !shown.length && (
        <p className="track-card p-6 text-sm text-muted-foreground">
          No questions match these choices. Try another {topicLabel.toLowerCase()} or clear the
          search.
        </p>
      )}
      <ul className="grid gap-3">
        {visible.map((item) => {
          const result = record.results[item.key];
          const saved = record.saved.includes(item.key);
          const inSet = picked.includes(item.key);
          return (
            <li
              key={item.key}
              className="track-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between md:px-5"
            >
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                  {item.difficulty && (
                    <span className="rounded-full border border-line px-2 py-0.5 font-semibold text-foreground">
                      {levelLabel(item.difficulty)}
                    </span>
                  )}
                  <span>{item.question.skill}</span>
                  {item.question.passage && <span>· {item.question.passage.title}</span>}
                  {result !== undefined && (
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${result ? "text-moss" : "text-track-wrong"}`}
                    >
                      {result ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <X size={13} aria-hidden="true" />
                      )}
                      {result ? "Right" : "Missed"}
                    </span>
                  )}
                </p>
                <p className="mt-1.5 line-clamp-2 text-[15px] leading-6 font-medium">
                  {promptOf(item)}
                </p>
              </div>
              <div className="flex flex-none items-center gap-2">
                <button
                  type="button"
                  aria-pressed={saved}
                  aria-label={saved ? "Remove from saved" : "Save question"}
                  title={saved ? "Saved" : "Save question"}
                  onClick={() => toggleSaved(item.key)}
                  className={`${SECONDARY} px-2.5 ${saved ? "border-tomato text-tomato" : ""}`}
                >
                  <Bookmark size={16} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
                </button>
                <button
                  type="button"
                  aria-pressed={inSet}
                  aria-label={inSet ? "Remove from my set" : "Add to my set"}
                  title={inSet ? "In your set" : "Add to my set"}
                  disabled={!inSet && picked.length >= MAX_SET}
                  onClick={() => togglePicked(item.key)}
                  className={`${SECONDARY} px-2.5 ${inSet ? "border-tomato text-tomato" : ""}`}
                >
                  {inSet ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <Plus size={16} aria-hidden="true" />
                  )}
                </button>
                <button type="button" onClick={() => open([item])} className={SECONDARY}>
                  Open <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {pages > 1 && (
        <nav
          aria-label="Question bank pages"
          className="mt-6 flex items-center justify-center gap-3"
        >
          <button
            type="button"
            disabled={current === 1}
            onClick={() => goTo(current - 1)}
            className={SECONDARY}
          >
            Previous
          </button>
          <span className="text-sm text-muted-foreground">
            Page {current} of {pages}
          </span>
          <button
            type="button"
            disabled={current === pages}
            onClick={() => goTo(current + 1)}
            className={SECONDARY}
          >
            Next
          </button>
        </nav>
      )}
      <p className="mt-6 text-xs text-muted-foreground">
        Saved questions and results stay in this browser.
      </p>
    </TrackSection>
  );
}
