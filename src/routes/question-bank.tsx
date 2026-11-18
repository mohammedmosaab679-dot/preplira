import { useAuth } from "@/hooks/use-auth";
import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Bookmark,
  Check,
  Plus,
  Search,
  X,
  LayoutGrid,
  List,
  Upload,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { DrillPlayer, DrillReport, QuestionAttempt } from "@/components/DrillPlayer";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ALL_EXAM_QUESTIONS, MATH_VARIANT_COUNT, type ExamQuestion } from "@/lib/exam-bank";
import { answerIsValid, questionObservations, saveDrill, type DrillAnswer } from "@/lib/training";
import { useStudyHistory } from "@/hooks/use-study-history";
import { useBookmarks } from "@/hooks/use-lab-state";
import { parseQuestionImport, IMPORT_EXAMPLE, type ImportedQuestion } from "@/lib/question-import";
import { PRIVATE_QUESTIONS } from "@/lib/private-question-pack";

export const Route = createFileRoute("/question-bank")({
  component: () => <QuestionBank initialIds={Route.useSearch().ids} />,
  beforeLoad: ({ search }) => {
    throw redirect({
      to: "/practice",
      search: { view: "bank", ...(search.ids ? { ids: search.ids } : {}) },
    });
  },
  validateSearch: (search: Record<string, unknown>): { ids?: string } =>
    typeof search["ids"] === "string" ? { ids: search["ids"].slice(0, 2500) } : {},
  head: () => ({ meta: [{ title: "Question Bank & Custom Drills | Preplira" }] }),
});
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
    [guess, setGuess] = useState(false),
    [openedAt] = useState(Date.now);
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto border-line bg-paper sm:max-w-4xl">
        <DialogTitle className="pr-8 font-display text-2xl">{q.skill}</DialogTitle>
        <DialogDescription>
          {q.artwork
            ? q.source
            : q.id.startsWith("import:")
              ? "Your imported practice"
              : q.source
                ? "Public-domain passage"
                : "Preplira original practice"}{" "}
          · {q.section === "rw" ? "Reading & Writing" : "Math"} · {q.difficulty}
        </DialogDescription>
        <QuestionAttempt question={q} value={value} onAnswer={setValue} revealed={revealed} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <button className="lab-button-secondary" aria-pressed={saved} onClick={onBookmark}>
            <Bookmark size={14} fill={saved ? "currentColor" : "none"} />
            {saved ? "Saved" : "Save question"}
          </button>
          <div className="flex flex-wrap gap-2">
            {!revealed && (
              <button
                className="lab-button-secondary"
                aria-pressed={guess}
                onClick={() => setGuess((g) => !g)}
              >
                {guess ? "I’m guessing" : "I know why"}
              </button>
            )}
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
                        confidence: guess ? "unsure" : "sure",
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
      </DialogContent>
    </Dialog>
  );
}
export function QuestionBank({
  embedded = false,
  initialIds = "",
  initialSection,
}: { embedded?: boolean; initialIds?: string | undefined; initialSection?: "rw" | "math" } = {}) {
  const { user } = useAuth();
  const ids = initialIds;
  const [imported, setImported] = useState<ImportedQuestion[]>([]),
    [layout, setLayout] = useState<"list" | "grid">("list"),
    [source, setSource] = useState("all"),
    [order, setOrder] = useState("default");
  const allQuestions = useMemo(
    () => [...ALL_EXAM_QUESTIONS, ...PRIVATE_QUESTIONS, ...imported],
    [imported],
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
  const [section, setSection] = useState<string>(initialSection ?? "All sections"),
    [skill, setSkill] = useState("All skills"),
    [difficulty, setDifficulty] = useState("All levels"),
    [status, setStatus] = useState("All questions"),
    [query, setQuery] = useState(""),
    [limit, setLimit] = useState(18),
    [selected, setSelected] = useState<string[]>([]),
    [preview, setPreview] = useState<ExamQuestion | null>(null),
    [running, setRunning] = useState(false),
    [timed, setTimed] = useState(false),
    [result, setResult] = useState<DrillAnswer[] | null>(null),
    [message, setMessage] = useState("");
  const observations = useMemo(() => questionObservations(history), [history]),
    skills = [
      ...new Set(
        allQuestions
          .filter((q) => section === "All sections" || q.section === section)
          .map((q) => q.skill),
      ),
    ];
  const shown = allQuestions
    .filter(
      (q) =>
        (section === "All sections" || q.section === section) &&
        (skill === "All skills" || q.skill === skill) &&
        (difficulty === "All levels" || q.difficulty === difficulty) &&
        (source === "all" ||
          (source === "variants"
            ? q.id.startsWith("variant-math-")
            : source === "imported"
              ? q.id.startsWith("import:")
              : source === "private-pdf"
                ? q.id.startsWith("local-pdf-")
                : !q.id.startsWith("import:") && !q.id.startsWith("local-pdf-"))) &&
        (status === "All questions" || status === "Saved"
          ? status === "All questions" || bookmarks.includes(q.id)
          : status === "Unseen"
            ? !observations.has(q.id)
            : status === "Missed"
              ? !observations.get(q.id)?.latestCorrect && observations.has(q.id)
              : observations.has(q.id)) &&
        `${q.skill} ${q.source ?? ""} ${q.passage} ${q.prompt}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    )
    .sort((a, b) =>
      order === "skill"
        ? a.skill.localeCompare(b.skill)
        : order === "difficulty"
          ? ["foundation", "standard", "advanced"].indexOf(a.difficulty) -
            ["foundation", "standard", "advanced"].indexOf(b.difficulty)
          : 0,
    );
  const questions = selected
    .map((id) => allQuestions.find((q) => q.id === id)!)
    .filter((q) => q?.answer);
  useEffect(() => {
    if (ids)
      setSelected(
        [...new Set(ids.split(","))]
          .filter((id) => allQuestions.some((q) => q.id === id && q.answer))
          .slice(0, 20),
      );
  }, [ids, allQuestions]);
  useEffect(() => {
    setLimit(18);
  }, [section, skill, difficulty, status, query, source, order]);
  const select = (id: string) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((key) => key !== id)
        : current.length < 20 && allQuestions.some((q) => q.id === id && q.answer)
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
      title="Find the question you need."
      intro="Explore original Reading & Writing and Math questions. Save useful examples, filter by skill, and assemble your own practice set."
    >
      {running ? (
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
        <DrillReport
          title="Your custom drill"
          questions={questions}
          answers={result}
          onRetry={() => {
            setResult(null);
            setSelected([]);
          }}
        />
      ) : (
        <>
          <div className="mb-6 grid gap-4 rounded-2xl bg-ink p-6 text-paper md:grid-cols-[1fr_auto]">
            <div>
              <span className="lab-eyebrow text-butter">Your practice, your way</span>
              <h2 className="mt-2 font-display text-2xl">A collection you can actually use.</h2>
              <p className="mt-2 text-xs leading-6 text-paper/60">
                {
                  ALL_EXAM_QUESTIONS.filter((q) => !initialSection || q.section === initialSection)
                    .length
                }{" "}
                original questions ·{" "}
                {imported.filter((q) => !initialSection || q.section === initialSection).length}{" "}
                imported · {bookmarks.length} saved · {observations.size} attempted
              </p>
            </div>
            <Link to="/training" className="lab-button self-center bg-butter text-ink">
              Pick a set for me
              <ArrowRight size={14} />
            </Link>
          </div>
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
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "Section",
                  section,
                  (value: string) => {
                    setSection(value);
                    setSkill("All skills");
                  },
                  initialSection ? [initialSection] : ["All sections", "rw", "math"],
                ],
                ["Skill", skill, setSkill, ["All skills", ...skills]],
                [
                  "Level tag",
                  difficulty,
                  setDifficulty,
                  ["All levels", "foundation", "standard", "advanced"],
                ],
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
                        {option === "rw"
                          ? "Reading & Writing"
                          : option === "math"
                            ? "Math"
                            : option}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-6 text-muted-foreground">
              Level tags describe the intended practice challenge; they are not calibrated College
              Board difficulty ratings.
            </p>
          </section>
          <div className="lab-drill-builder">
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
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              {shown.length.toLocaleString("en-US")} matching questions
            </p>
            <p className="text-xs text-muted-foreground">
              Includes {MATH_VARIANT_COUNT.toLocaleString("en-US")} Math practice variants with
              different values.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Question source"
                className="rounded-lg border border-line bg-paper p-2 text-xs"
                value={source}
                onChange={(event) => setSource(event.target.value)}
              >
                <option value="all">All sources</option>
                <option value="original">Preplira questions</option>
                <option value="variants">Math practice variants</option>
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
                <option value="default">Default order</option>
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
                setSection(initialSection ?? "All sections");
                setSkill("All skills");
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
            {shown.slice(0, limit).map((q) => {
              const included = selected.includes(q.id),
                saved = bookmarks.includes(q.id);
              return (
                <article
                  key={q.id}
                  className={`lab-card question-bank-item flex flex-col p-5 ${included ? "border-tomato bg-tomato/3" : ""}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="lab-eyebrow text-tomato">
                      {q.section === "rw" ? "R&W" : "Math"} · {q.difficulty}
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
                    {q.skill}
                    <small className="mt-1 block text-[9px] font-normal text-muted-foreground">
                      {q.id.startsWith("import:")
                        ? imported.find((question) => question.id === q.id)?.sourceName
                        : q.id.startsWith("variant-math-")
                          ? "Math practice variant"
                          : "Preplira original"}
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
          {shown.length > limit && (
            <button
              className="lab-button-secondary mx-auto mt-6 flex"
              onClick={() => setLimit((n) => n + 18)}
            >
              Show more questions
            </button>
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
