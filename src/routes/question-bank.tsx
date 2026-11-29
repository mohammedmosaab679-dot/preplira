import { useAuth } from "@/hooks/use-auth";
import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  Plus,
  Search,
  X,
  LayoutGrid,
  List,
  Upload,
} from "lucide-react";
import { ConfidenceCheck } from "@/components/ConfidenceCheck";
import { QuestionReviewActions } from "@/components/QuestionReviewActions";
import type { Confidence } from "@/lib/confidence";
import { PageShell } from "@/components/PageShell";
import { OpenTopicDrill } from "@/components/OpenTopicDrill";
import { SatScoreEstimate } from "@/components/SatScoreEstimate";
import { TopicDrillBuilder } from "@/components/TopicDrillBuilder";
import { DrillPlayer, DrillReport, QuestionAttempt } from "@/components/DrillPlayer";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ExamQuestion, ExamSection } from "@/lib/exam-bank";
import {
  PRACTICE_DIFFICULTIES,
  PRACTICE_DIFFICULTY_LABELS,
  PRACTICE_SUBJECTS,
  getPracticeQuestion,
  practiceSkill,
  subjectPracticeBank,
} from "@/lib/practice-bank";
import { answerIsValid, questionObservations, saveDrill, type DrillAnswer } from "@/lib/training";
import { useStudyHistory } from "@/hooks/use-study-history";
import { useBookmarks } from "@/hooks/use-lab-state";
import { parseQuestionImport, IMPORT_EXAMPLE, type ImportedQuestion } from "@/lib/question-import";
import { isLongBankPassage } from "@/lib/focused-english-questions";
import { isPackGeometryQuestion } from "@/lib/geometry-practice-questions";
import { isSolidGeometryQuestion } from "@/lib/solid-geometry-questions";
import { isReviewedPractice, isSourceAdaptation } from "@/lib/reviewed-practice";
import { PRIVATE_QUESTIONS } from "@/lib/private-question-pack";
import {
  distinctPracticeQuestions,
  isPracticeVariant,
  rotatePracticeQuestions,
} from "@/lib/practice-variety";

export const Route = createFileRoute("/question-bank")({
  component: () => (
    <QuestionBank initialIds={Route.useSearch().ids} activeSection={Route.useSearch().subject} />
  ),
  beforeLoad: ({ search }) => {
    throw redirect({
      to: "/practice",
      search: { view: "bank", ...search },
    });
  },
  validateSearch: (search: Record<string, unknown>): { ids?: string; subject?: ExamSection } => ({
    ...(typeof search["ids"] === "string" ? { ids: search["ids"].slice(0, 2500) } : {}),
    ...(search["subject"] === "rw" || search["subject"] === "math"
      ? { subject: search["subject"] }
      : {}),
  }),
  head: () => ({ meta: [{ title: "Question Bank & Custom Drills | Preplira" }] }),
});
const englishFocuses = [
  ["long", "Long passages"],
  ["underlined", "Underlined text"],
  ["modifiers", "Modifiers"],
];
const mathFocuses = [
  ["solids", "3D geometry and volume"],
  ["geometry-set", "New geometry problems"],
];

function matchesFocus(question: ExamQuestion, focus: string) {
  switch (focus) {
    case "long":
      return isLongBankPassage(question);
    case "underlined":
      return Boolean(question.underlinedText && question.passage.includes(question.underlinedText));
    case "modifiers":
      return question.skill === "Modifiers";
    case "geometry-set":
      return isPackGeometryQuestion(question.id);
    case "solids":
      return isSolidGeometryQuestion(question.id);
    default:
      return true;
  }
}

function matchesSource(q: ExamQuestion, source: string) {
  switch (source) {
    case "adapted":
      return isSourceAdaptation(q);
    case "reviewed":
      return isReviewedPractice(q);
    case "variants":
      return isPracticeVariant(q);
    case "imported":
      return q.id.startsWith("import:");
    case "private-pdf":
      return q.id.startsWith("local-pdf-");
    case "original":
      return !isPracticeVariant(q) && !q.id.startsWith("import:") && !q.id.startsWith("local-pdf-");
    default:
      return true;
  }
}

function bankQuestionSource(q: ExamQuestion) {
  if (q.id.startsWith("public-rw-")) return "Public-domain passage";
  if (q.id.startsWith("local-pdf-")) return "Local PDF question";
  if (q.id.startsWith("import:")) return "Your imported practice";
  if (isSourceAdaptation(q) && q.section === "math") return "Source-based Math variant";
  if (q.sourceReferences?.length) return "Source-based practice";
  if (isReviewedPractice(q)) return "New original question";
  return isPracticeVariant(q) ? "Template-based practice" : "Preplira original";
}

function QuestionPreview({
  question: q,
  onClose,
  saved,
  onBookmark,
  onAdd,
}: {
  question: ExamQuestion;
  onClose: () => void;
  saved: boolean;
  onBookmark: () => void;
  onAdd: () => void;
}) {
  const { user } = useAuth();
  const [value, setValue] = useState(""),
    [revealed, setRevealed] = useState(false),
    [confidence, setConfidence] = useState<Confidence>(),
    [openedAt] = useState(Date.now);
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto border-line bg-paper sm:max-w-4xl">
        <DialogTitle className="pr-8 font-display text-2xl">{practiceSkill(q.skill)}</DialogTitle>
        <DialogDescription>
          {bankQuestionSource(q)} · {q.section === "rw" ? "Reading & Writing" : "Math"} ·{" "}
          {PRACTICE_DIFFICULTY_LABELS[q.difficulty]}
        </DialogDescription>
        {q.sourceReferences?.length ? (
          <ul className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            {q.sourceReferences.map(({ url, label }) => (
              <li key={url}>
                <a className="underline" href={url} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        <QuestionAttempt question={q} value={value} onAnswer={setValue} revealed={revealed} />
        {!revealed && q.answer && <ConfidenceCheck value={confidence} onSelect={setConfidence} />}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <button className="lab-button-secondary" aria-pressed={saved} onClick={onBookmark}>
            <Bookmark size={14} fill={saved ? "currentColor" : "none"} />
            {saved ? "Saved" : "Save question"}
          </button>
          <div className="flex flex-wrap gap-2">
            {q.answer ? (
              <button className="lab-button-secondary" onClick={onAdd}>
                <Plus size={14} />
                Add to drill
              </button>
            ) : (
              <p className="text-sm text-muted-foreground">Answer key unavailable</p>
            )}
            {!revealed && q.answer && (
              <button
                className="lab-button disabled:opacity-40"
                disabled={!answerIsValid(q, value)}
                onClick={() => {
                  setRevealed(true);
                  saveDrill(
                    "Question Bank practice",
                    [q],
                    [
                      {
                        value,
                        confidence,
                        seconds: Math.round((Date.now() - openedAt) / 1000),
                      },
                    ],
                    undefined,
                    user?.id,
                  );
                }}
              >
                Check answer
                <Check size={14} />
              </button>
            )}
          </div>
        </div>
        {revealed &&
          !q.id.startsWith("import:") &&
          !PRIVATE_QUESTIONS.some((privateQuestion) => privateQuestion.id === q.id) && (
            <QuestionReviewActions question={q} userId={user?.id} location="Question Bank" />
          )}
      </DialogContent>
    </Dialog>
  );
}
export function QuestionBank({
  embedded = false,
  initialIds = "",
  initialSource,
  initialSection,
  activeSection,
  onSectionChange,
}: {
  embedded?: boolean;
  initialIds?: string | undefined;
  initialSource?: "adapted" | undefined;
  initialSection?: ExamSection;
  activeSection?: ExamSection | undefined;
  onSectionChange?: (section: ExamSection) => void;
} = {}) {
  const { user } = useAuth();
  const ids = initialIds;
  const [imported, setImported] = useState<ImportedQuestion[]>([]),
    [layout, setLayout] = useState<"list" | "grid">("list"),
    [source, setSource] = useState<string>(initialSource ?? "all"),
    [focus, setFocus] = useState("all"),
    [order, setOrder] = useState("default");
  const [selectedSubject, setSelectedSubject] = useState<ExamSection>(
    () => ids.split(",").map(getPracticeQuestion).find(Boolean)?.section ?? "rw",
  );
  useEffect(() => setSource(initialSource ?? "all"), [initialSource]);
  const section = initialSection ?? activeSection ?? selectedSubject;
  const subject = PRACTICE_SUBJECTS.find((item) => item.id === section)!;
  const bank = subjectPracticeBank(section);
  const localById = useMemo(
    () => new Map([...PRIVATE_QUESTIONS, ...imported].map((q) => [q.id, q])),
    [imported],
  );
  const allQuestions = useMemo(
    () => [...bank.questions, ...[...localById.values()].filter((q) => q.section === section)],
    [bank, localById, section],
  );
  useEffect(() => {
    try {
      const stored = localStorage.getItem("sel:imported-bank:v1");
      if (stored) {
        const bundle = JSON.parse(stored) as { source: string; questions: unknown[] };
        setImported(parseQuestionImport(JSON.stringify(bundle)));
      }
    } catch {
      setMessage("Your saved question pack could not be loaded. Import it again.");
    }
  }, []);
  async function importPack(file: File) {
    try {
      if (file.size > 1024 * 1024) throw new Error("Choose a question pack smaller than 1 MB.");
      const text = await file.text(),
        parsed = parseQuestionImport(text);
      localStorage.setItem("sel:imported-bank:v1", text);
      setImported(parsed);
      if (!initialSection && !parsed.some((q) => q.section === section))
        changeSubject(parsed[0]!.section);
      setSource("imported");
      setSelected([]);
      setMessage(`${parsed.length} questions imported. They are saved only in this browser.`);
    } catch (error) {
      setMessage(
        error instanceof Error && !(error instanceof SyntaxError)
          ? "Import failed: check the pack format and file size."
          : "This file is not a valid JSON question pack.",
      );
    }
  }
  const history = useStudyHistory(),
    { bookmarks, toggle } = useBookmarks();
  const [skill, setSkill] = useState("All skills"),
    [difficulty, setDifficulty] = useState("All levels"),
    [status, setStatus] = useState("All questions"),
    [query, setQuery] = useState(""),
    [page, setPage] = useState(1),
    [selected, setSelected] = useState<string[]>([]),
    [preview, setPreview] = useState<ExamQuestion | null>(null),
    [running, setRunning] = useState(false),
    [topicDrill, setTopicDrill] = useState<ExamQuestion[] | null>(null),
    [timed, setTimed] = useState(false),
    [result, setResult] = useState<DrillAnswer[] | null>(null),
    [message, setMessage] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);
  const filterQuery = useDeferredValue(query.trim().toLowerCase());
  const observations = useMemo(() => questionObservations(history), [history]);
  const savedIds = useMemo(() => new Set(bookmarks), [bookmarks]);
  const skills = useMemo(
    () => [...new Set(allQuestions.map((q) => practiceSkill(q.skill)))].sort(),
    [allQuestions],
  );
  const legacyHistoryQuestions = useMemo(() => {
    const referenced = status === "Saved" ? savedIds : observations.keys();
    if (!["Saved", "Attempted", "Missed"].includes(status)) return [];
    const visibleIds = new Set(allQuestions.map((question) => question.id));
    return [...referenced].flatMap((id) => {
      if (visibleIds.has(id)) return [];
      const question = getPracticeQuestion(id);
      return question?.section === section ? [question] : [];
    });
  }, [allQuestions, observations, savedIds, section, status]);
  const filtered = useMemo(
    () =>
      [...allQuestions, ...legacyHistoryQuestions].filter(
        (q) =>
          (skill === "All skills" || practiceSkill(q.skill) === skill) &&
          (difficulty === "All levels" || q.difficulty === difficulty) &&
          matchesSource(q, source) &&
          matchesFocus(q, focus) &&
          (status === "All questions" || status === "Saved"
            ? status === "All questions" || savedIds.has(q.id)
            : status === "Unseen"
              ? !observations.has(q.id)
              : status === "Missed"
                ? !observations.get(q.id)?.latestCorrect && observations.has(q.id)
                : observations.has(q.id)) &&
          (!filterQuery ||
            `${q.skill} ${q.source ?? ""} ${q.passage} ${q.prompt}`
              .toLowerCase()
              .includes(filterQuery)),
      ),
    [
      allQuestions,
      difficulty,
      filterQuery,
      focus,
      legacyHistoryQuestions,
      observations,
      savedIds,
      skill,
      source,
      status,
    ],
  );
  const shown = useMemo(() => {
    if (order === "default") return rotatePracticeQuestions(filtered);
    const buckets = new Map<string, ExamQuestion[]>();
    for (const question of distinctPracticeQuestions(filtered)) {
      const key = order === "skill" ? practiceSkill(question.skill) : question.difficulty;
      const bucket = buckets.get(key) ?? [];
      bucket.push(question);
      buckets.set(key, bucket);
    }
    const keys = order === "skill" ? [...buckets.keys()].sort() : PRACTICE_DIFFICULTIES;
    return keys.flatMap((key) => rotatePracticeQuestions(buckets.get(key) ?? []));
  }, [filtered, order]);
  const questions = selected
    .map((id) => localById.get(id) ?? getPracticeQuestion(id))
    .filter((q): q is ExamQuestion => Boolean(q?.answer));
  const pageSize = 18;
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const offset = (currentPage - 1) * pageSize;
  function changePage(next: number) {
    setPage(next);
    resultsRef.current?.scrollIntoView?.({ block: "start" });
  }
  function changeSubject(next: ExamSection) {
    setSelectedSubject(next);
    onSectionChange?.(next);
  }
  useEffect(() => {
    if (ids)
      setSelected(
        [...new Set(ids.split(","))]
          .filter((id) => (localById.get(id) ?? getPracticeQuestion(id))?.answer)
          .slice(0, 20),
      );
  }, [ids, localById]);
  useEffect(() => {
    setSkill("All skills");
    setFocus("all");
  }, [section]);
  useEffect(
    () => setPage(1),
    [section, skill, difficulty, status, filterQuery, source, order, focus],
  );
  const select = (id: string) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((key) => key !== id)
        : current.length < 20 && (localById.get(id) ?? getPracticeQuestion(id))?.answer
          ? [...current, id]
          : current,
    );
  const add = (id: string) => {
    if (selected.includes(id)) {
      setMessage("This question is already in your drill.");
      return;
    }
    if (selected.length >= 20) {
      setMessage("Your drill has 20 questions. Remove one to add another.");
      return;
    }
    select(id);
    setMessage("Added to your custom drill.");
  };
  return (
    <PageShell
      embedded={embedded}
      kicker="The question bank"
      title={`${subject.name} question bank`}
      intro="Filter by skill and difficulty, save questions, or build a custom drill."
    >
      {topicDrill ? (
        <OpenTopicDrill
          key={user?.id ?? "guest"}
          questions={topicDrill}
          userId={user?.id}
          history={history}
          onExit={() => setTopicDrill(null)}
        />
      ) : running ? (
        <DrillPlayer
          questions={questions}
          title="Your custom drill"
          timed={timed}
          onExit={() => setRunning(false)}
          onFinish={(answers) => {
            saveDrill("Custom question-bank drill", questions, answers, undefined, user?.id);
            setResult(answers);
            setRunning(false);
          }}
        />
      ) : result ? (
        <>
          <DrillReport
            title="Your custom drill"
            questions={questions}
            answers={result}
            onRetry={() => {
              setResult(null);
              setSelected([]);
            }}
          />
          <SatScoreEstimate history={history} />
        </>
      ) : (
        <>
          {!initialSection && (
            <nav aria-label="Question banks" className="mb-5 grid gap-3 sm:grid-cols-2">
              {PRACTICE_SUBJECTS.map(({ id, name, detail }) => {
                const Icon = id === "rw" ? BookOpen : Calculator;
                const count = subjectPracticeBank(id).questions.length;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={section === id}
                    onClick={() => changeSubject(id)}
                    className={`lab-card flex items-center gap-3 p-4 text-left transition-colors hover:border-moss ${section === id ? "border-moss bg-moss/10" : ""}`}
                  >
                    <Icon size={22} className="shrink-0 text-moss" aria-hidden="true" />
                    <span>
                      <strong className="block font-display text-lg">{name} question bank</strong>
                      <span className="text-xs text-muted-foreground">
                        {detail} · {count.toLocaleString("en-US")} questions
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>
          )}
          <div className="mb-6 grid gap-4 rounded-2xl bg-ink p-6 text-paper md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-display text-2xl">
                {bank.questions.length.toLocaleString("en-US")} {subject.name} questions
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2 text-xs leading-6">
                {PRACTICE_DIFFICULTIES.map((level) => (
                  <li key={level} className="rounded-full bg-paper/10 px-3">
                    {PRACTICE_DIFFICULTY_LABELS[level]} ·{" "}
                    {bank.levels[level].toLocaleString("en-US")}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/training" className="lab-button self-center bg-butter text-ink">
              Pick a set for me
              <ArrowRight size={14} />
            </Link>
          </div>
          <p className="mb-4 text-sm text-muted-foreground">
            These SAT-style banks include source adaptations, original questions, and template
            variants.
          </p>
          <SatScoreEstimate history={history} />
          <TopicDrillBuilder
            initialSection={initialSection ?? (source === "adapted" ? section : undefined)}
            adaptedOnly={source === "adapted"}
            focusFilter={
              focus === "all"
                ? undefined
                : (question) => question.section === section && matchesFocus(question, focus)
            }
            localQuestions={imported}
            onStart={setTopicDrill}
          />
          <details className="lab-card mb-5 p-5">
            <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
              <Upload size={16} />
              Import your own question pack
            </summary>
            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              Import original questions or a pack you have permission to use. JSON only, up to 200
              questions / 1 MB. Imported questions stay in this browser. Find Preplira’s original
              practice tests in Exams.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
              <label className="cursor-pointer text-tomato">
                Choose JSON file
                <input
                  aria-label="Import question pack"
                  type="file"
                  accept=".json,application/json"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void importPack(file);
                    event.target.value = "";
                  }}
                />
              </label>
              <button
                onClick={() => {
                  const url = URL.createObjectURL(
                    new Blob([IMPORT_EXAMPLE], { type: "application/json" }),
                  );
                  const anchor = document.createElement("a");
                  anchor.href = url;
                  anchor.download = "question-pack-example.json";
                  anchor.click();
                  setTimeout(() => URL.revokeObjectURL(url), 1000);
                }}
              >
                Download example format
              </button>
              {imported.length > 0 && (
                <button
                  className="text-tomato"
                  onClick={() => {
                    localStorage.removeItem("sel:imported-bank:v1");
                    setImported([]);
                    setSource("all");
                    setSelected((old) => old.filter((id) => !id.startsWith("import:")));
                  }}
                >
                  Remove imported pack
                </button>
              )}
            </div>
          </details>
          <section className="lab-card p-5">
            <div className="flex items-center gap-3 rounded-xl border border-line bg-ink/3 px-4">
              <Search size={18} className="text-muted-foreground" />
              <input
                aria-label="Search questions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a phrase, topic, or skill…"
                className="h-12 w-full min-w-0 bg-transparent text-sm outline-none"
              />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                ["Skill", skill, setSkill, ["All skills", ...skills]],
                ["Difficulty", difficulty, setDifficulty, ["All levels", ...PRACTICE_DIFFICULTIES]],
                [
                  "Your history",
                  status,
                  setStatus,
                  ["All questions", "Unseen", "Attempted", "Missed", "Saved"],
                ],
              ].map(([label, value, set, options]) => (
                <label
                  key={String(label)}
                  className="text-[11px] font-semibold text-muted-foreground"
                >
                  {String(label)}
                  <select
                    aria-label={String(label)}
                    value={String(value)}
                    onChange={(e) => (set as (v: string) => void)(e.target.value)}
                    className="lab-input mt-1"
                  >
                    {(options as string[]).map((option) => (
                      <option key={option} value={option}>
                        {PRACTICE_DIFFICULTY_LABELS[option as ExamQuestion["difficulty"]] ?? option}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <label className="mt-3 block max-w-xs text-[11px] font-semibold text-muted-foreground">
              Practice focus
              <select
                aria-label="Practice focus"
                className="lab-input mt-1"
                value={focus}
                onChange={(event) => setFocus(event.target.value)}
              >
                <option value="all">All question types</option>
                {(section === "rw" ? englishFocuses : mathFocuses).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <p className="mt-3 text-[11px] leading-6 text-muted-foreground">
              Difficulty labels reflect the intended challenge for Preplira practice.
            </p>
          </section>
          <div id="custom-drill" className="lab-drill-builder scroll-mt-24">
            <div>
              <span className="lab-eyebrow text-tomato">Custom drill</span>
              <strong className="mt-1 block text-sm">
                {selected.length
                  ? `${selected.length} question${selected.length === 1 ? "" : "s"} selected`
                  : "Add a question to begin"}
              </strong>
              <span className="mt-1 block text-xs text-muted-foreground">
                {selected.length
                  ? `${new Set(questions.map((q) => q.skill)).size} skill${new Set(questions.map((q) => q.skill)).size === 1 ? "" : "s"} · up to 20 questions`
                  : "Your selection stays as you change filters."}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                className="text-xs font-semibold text-tomato disabled:opacity-40"
                disabled={!selected.length}
                onClick={async () => {
                  if (selected.some((id) => id.startsWith("import:"))) {
                    setMessage(
                      "Imported questions stay in this browser. Share the original JSON pack instead.",
                    );
                    return;
                  }
                  const url = new URL(window.location.href);
                  url.pathname = "/practice";
                  url.search = "";
                  url.searchParams.set("view", "bank");
                  url.searchParams.set("subject", section);
                  url.searchParams.set("ids", selected.join(","));
                  try {
                    await navigator.clipboard.writeText(url.toString());
                    setMessage("Drill link copied. It opens the same question selection.");
                  } catch {
                    setMessage(url.toString());
                  }
                }}
              >
                Copy drill link
              </button>
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={timed}
                  onChange={(e) => setTimed(e.target.checked)}
                />
                Timed
              </label>
              {selected.length > 0 && (
                <button
                  aria-label="Clear custom drill"
                  onClick={() => setSelected([])}
                  className="grid size-9 place-items-center rounded-full border border-line"
                >
                  <X size={15} />
                </button>
              )}
              <button
                disabled={!selected.length}
                className="lab-button disabled:opacity-40"
                onClick={() => setRunning(true)}
              >
                Start my drill
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
          <div
            ref={resultsRef}
            className="mt-5 flex scroll-mt-24 flex-wrap items-center justify-between gap-3"
          >
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {shown.length.toLocaleString("en-US")} matching questions
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Question source"
                className="rounded-lg border border-line bg-paper p-2 text-xs"
                value={source}
                onChange={(event) => setSource(event.target.value)}
              >
                <option value="all">All sources</option>
                <option value="reviewed">New questions</option>
                <option value="adapted">Source adaptations</option>
                <option value="original">Original and source-based questions</option>
                <option value="variants">Template-based practice</option>
                <option value="imported">My imported pack</option>
                {PRIVATE_QUESTIONS.length > 0 && (
                  <option value="private-pdf">Local PDF questions</option>
                )}
              </select>
              <select
                aria-label="Question order"
                className="rounded-lg border border-line bg-paper p-2 text-xs"
                value={order}
                onChange={(event) => setOrder(event.target.value)}
              >
                <option value="default">Varied order</option>
                <option value="skill">By skill</option>
                <option value="difficulty">By difficulty</option>
              </select>
              <button
                aria-label="List layout"
                aria-pressed={layout === "list"}
                className={`rounded-lg border border-line p-2 ${layout === "list" ? "bg-ink text-paper" : ""}`}
                onClick={() => setLayout("list")}
              >
                <List size={16} />
              </button>
              <button
                aria-label="Grid layout"
                aria-pressed={layout === "grid"}
                className={`rounded-lg border border-line p-2 ${layout === "grid" ? "bg-ink text-paper" : ""}`}
                onClick={() => setLayout("grid")}
              >
                <LayoutGrid size={16} />
              </button>
            </div>
            <button
              className="text-xs font-semibold text-tomato"
              onClick={() => {
                setQuery("");
                setSkill("All skills");
                setFocus("all");
                setDifficulty("All levels");
                setStatus("All questions");
                setSource("all");
                setOrder("default");
              }}
            >
              Reset filters
            </button>
          </div>
          <div
            className={`mt-4 grid gap-4 ${layout === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "question-bank-list"}`}
          >
            {shown.slice(offset, offset + pageSize).map((q) => {
              const included = selected.includes(q.id),
                saved = bookmarks.includes(q.id);
              return (
                <article
                  key={q.id}
                  className={`lab-card question-bank-item flex flex-col p-5 ${included ? "border-tomato bg-tomato/3" : ""}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="lab-eyebrow text-tomato">
                      {q.section === "rw" ? "English" : "Math"} ·{" "}
                      {PRACTICE_DIFFICULTY_LABELS[q.difficulty]}
                    </span>
                    <button
                      aria-label={`${saved ? "Unsave" : "Save"} ${q.id}`}
                      aria-pressed={saved}
                      onClick={() => toggle(q.id)}
                      className="grid size-9 place-items-center rounded-full hover:bg-butter/20"
                    >
                      <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
                    </button>
                  </div>
                  <h2 className="question-bank-skill mt-3 text-sm font-semibold">
                    {practiceSkill(q.skill)}
                    <small className="mt-1 block text-[9px] font-normal text-muted-foreground">
                      {q.id.startsWith("import:")
                        ? imported.find((question) => question.id === q.id)?.sourceName
                        : bankQuestionSource(q)}
                    </small>
                  </h2>
                  <p className="question-bank-passage mt-3 line-clamp-3 min-h-20 text-sm leading-7 text-muted-foreground">
                    {q.passage || q.prompt}
                  </p>
                  <div className="question-bank-actions mt-5 flex items-center justify-between border-t border-line pt-4">
                    <button onClick={() => setPreview(q)} className="text-xs font-semibold">
                      Try question ↗
                    </button>
                    <button
                      aria-label={`${included ? "Remove" : "Add"} ${q.id} ${included ? "from" : "to"} drill`}
                      aria-pressed={included}
                      disabled={!included && selected.length >= 20}
                      onClick={() => select(q.id)}
                      className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold disabled:opacity-40 ${included ? "bg-tomato text-paper" : "bg-butter/20"}`}
                    >
                      {included ? <Check size={13} /> : <Plus size={13} />}Drill
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          {!shown.length && (
            <div className="lab-card mt-4 p-9 text-center">
              <Search size={25} className="mx-auto text-tomato" />
              <h3 className="mt-4 font-display text-2xl">No matches yet.</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a wider filter or a shorter search phrase.
              </p>
            </div>
          )}
          {pageCount > 1 && (
            <nav
              aria-label="Question results pages"
              className="mt-6 flex flex-wrap items-center justify-center gap-3"
            >
              <button
                type="button"
                className="lab-button-secondary disabled:opacity-40"
                disabled={currentPage === 1}
                onClick={() => changePage(currentPage - 1)}
              >
                Previous
              </button>
              <span className="text-xs text-muted-foreground" aria-live="polite">
                Page {currentPage} of {pageCount}
              </span>
              <button
                type="button"
                className="lab-button-secondary disabled:opacity-40"
                disabled={currentPage === pageCount}
                onClick={() => changePage(currentPage + 1)}
              >
                Next
              </button>
            </nav>
          )}
          {selected.length > 0 && (
            <div className="mt-4 text-center">
              <a href="#custom-drill" className="text-sm font-semibold text-tomato underline">
                Back to your custom drill ({selected.length})
              </a>
            </div>
          )}
          <p role="status" className="mt-3 break-all text-xs text-moss">
            {message}
          </p>
        </>
      )}
      {preview && (
        <QuestionPreview
          key={preview.id}
          question={preview}
          onClose={() => setPreview(null)}
          saved={bookmarks.includes(preview.id)}
          onBookmark={() => toggle(preview.id)}
          onAdd={() => add(preview.id)}
        />
      )}
    </PageShell>
  );
}
