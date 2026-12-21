import { useAuth } from "@/hooks/use-auth";
import { progressStorageKey } from "@/lib/study-history";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { readLabValue, writeLabValue } from "@/lib/training";
import {
  ADAPTIVE_TESTS,
  ADAPTIVE_SECTION_TESTS,
  FREE_ENGLISH_TESTS,
  FREE_FULL_TESTS,
  FREE_MATH_TESTS,
  type ExamState,
} from "@/lib/exam-engine";
import { createPrivateExam, PRIVATE_FULL_PAPERS } from "@/lib/private-question-pack";

export const EXAM_COLLECTIONS = [
  {
    key: "full",
    title: "Full-length",
    count: FREE_FULL_TESTS,
    mode: "full",
    style: "standard",
    questions: 98,
  },
  {
    key: "rw",
    title: "English",
    count: FREE_ENGLISH_TESTS,
    mode: "rw",
    style: "standard",
    questions: 54,
  },
  {
    key: "math",
    title: "Math",
    count: FREE_MATH_TESTS,
    mode: "math",
    style: "standard",
    questions: 44,
  },
  {
    key: "adaptive",
    title: "Adaptive · Pro",
    count: ADAPTIVE_TESTS,
    mode: "full",
    style: "adaptive",
    questions: 98,
  },
  {
    key: "adaptive-rw",
    title: "Adaptive English · Pro",
    count: ADAPTIVE_SECTION_TESTS,
    mode: "rw",
    style: "adaptive",
    questions: 54,
  },
  {
    key: "adaptive-math",
    title: "Adaptive Math · Pro",
    count: ADAPTIVE_SECTION_TESTS,
    mode: "math",
    style: "adaptive",
    questions: 44,
  },
  {
    key: "fresh",
    title: "New Questions",
    count: 200,
    mode: "full",
    style: "fresh",
    questions: 98,
  },
] as const;
export const PRACTICE_TESTS = EXAM_COLLECTIONS.flatMap((c) =>
  Array.from({ length: c.count }, (_, i) => ({
    ...c,
    id: c.key + ":" + (i + 1),
    number: i + 1,
    title:
      c.key === "fresh"
        ? `New Questions Exam ${i + 1}`
        : c.title.replace(" · Pro", "") + " Practice Test " + (i + 1),
  })),
);
const PAST_PAPER_TESTS = PRIVATE_FULL_PAPERS.map((paper, index) => ({
  key: "full" as const,
  id: "past:" + paper.id,
  paper,
  title: paper.title,
  style: "past" as const,
  mode: "full" as const,
  questions: 98,
  number: index + 1,
}));
const libraryTests = [...PRACTICE_TESTS, ...PAST_PAPER_TESTS];

export function ExamLibrary({ onStartPast }: { onStartPast?: (exam: ExamState) => void } = {}) {
  const { user, loading } = useAuth();

  return (
    <ExamLibraryForAccount
      key={loading ? "loading" : (user?.id ?? "guest")}
      userId={user?.id}
      ready={!loading}
      onStartPast={onStartPast}
    />
  );
}

function ExamLibraryForAccount({
  userId,
  ready,
  onStartPast,
}: {
  userId: string | undefined;
  ready: boolean;
  onStartPast?: ((exam: ExamState) => void) | undefined;
}) {
  const completionKey = progressStorageKey("sel:practice-collections-complete", userId);
  const [collection, setCollection] = useState("full");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState("number");
  const [status, setStatus] = useState("all");
  const [completed, setCompleted] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!ready) return;
    const saved = readLabValue<unknown>(completionKey, []);
    setCompleted(
      Array.isArray(saved)
        ? saved.filter(
            (n): n is string => typeof n === "string" && libraryTests.some((p) => p.id === n),
          )
        : [],
    );
  }, []);
  const tests = libraryTests
    .filter(
      (p) =>
        p.key === collection &&
        p.title.toLowerCase().includes(query.trim().toLowerCase()) &&
        (status === "all" ||
          (status === "past" && p.style === "past") ||
          (status !== "past" &&
            (status === "completed" ? completed.includes(p.id) : !completed.includes(p.id)))),
    )
    .sort((a, b) =>
      order === "reverse"
        ? b.number - a.number
        : order === "unfinished"
          ? Number(completed.includes(a.id)) - Number(completed.includes(b.id)) ||
            a.number - b.number
          : a.number - b.number,
    );
  const pages = Math.max(1, Math.ceil(tests.length / 12));
  const current = Math.min(page, pages);
  return (
    <section
      id="exam-library"
      className="exam-library mt-6 scroll-mt-28"
      aria-labelledby="exam-library-title"
    >
      <h2 id="exam-library-title" className="sr-only">
        Practice tests
      </h2>
      <div className="exam-filter-row">
        <div className="exam-tabs" aria-label="Test status">
          {(
            [
              ["all", "All"],
              ["remaining", "Not taken"],
              ["completed", "Completed"],
              ["past", "Past Papers"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              className="exam-tab"
              onClick={() => {
                setStatus(value);
                if (value === "past") setCollection("full");
                setPage(1);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="exam-select">
            <span>Type</span>
            <select
              aria-label="Test type"
              value={collection}
              onChange={(e) => {
                setCollection(e.target.value);
                if (status === "past") setStatus("all");
                setPage(1);
                setQuery("");
              }}
            >
              {EXAM_COLLECTIONS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.title} ({c.count + (c.key === "full" ? PAST_PAPER_TESTS.length : 0)})
                </option>
              ))}
            </select>
          </label>
          <label className="exam-select">
            <span>Sort by</span>
            <select
              aria-label="Test order"
              value={order}
              onChange={(e) => {
                setOrder(e.target.value);
                setPage(1);
              }}
            >
              <option value="number">Test number · Ascending</option>
              <option value="reverse">Test number · Descending</option>
              <option value="unfinished">Unfinished first</option>
            </select>
          </label>
        </div>
      </div>
      <div className="my-4 flex flex-wrap gap-3">
        <label className="relative min-w-40 flex-1">
          <span className="sr-only">Search practice tests</span>
          <Search className="absolute left-3 top-3" size={16} />
          <input
            className="lab-input pl-10!"
            placeholder="Search tests or dates…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tests.slice((current - 1) * 12, current * 12).map((p) => (
          <article key={p.id} className="exam-test-card">
            <div className="flex items-center justify-between gap-3">
              <span className="exam-test-number" aria-hidden="true">
                {p.number}
              </span>
              <label className="exam-done">
                <input
                  type="checkbox"
                  disabled={!ready}
                  checked={completed.includes(p.id)}
                  onChange={() => {
                    const next = completed.includes(p.id)
                      ? completed.filter((n) => n !== p.id)
                      : [...completed, p.id];
                    if (writeLabValue(completionKey, next)) setCompleted(next);
                    else setNotice("This browser could not save your completion mark.");
                  }}
                />
                Complete
              </label>
            </div>
            <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{p.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {p.style === "past"
                ? p.paper.assembled
                  ? "Assembled practice paper"
                  : "Past paper"
                : p.style === "adaptive"
                  ? "Adaptive"
                  : p.style === "fresh"
                    ? "New questions"
                    : "Standard"}{" "}
              · {p.questions} questions ·{" "}
              {p.mode === "rw" ? "64 min" : p.mode === "math" ? "70 min" : "2 h 14 min"}
            </p>
            <p className={`exam-test-status${completed.includes(p.id) ? " is-done" : ""}`}>
              {completed.includes(p.id) ? "Completed" : "Not taken yet"}
            </p>
            {p.style === "past" ? (
              onStartPast ? (
                <button
                  type="button"
                  className="exam-start"
                  onClick={() => onStartPast(createPrivateExam(p.paper))}
                >
                  Start past paper →
                </button>
              ) : (
                <Link
                  className="exam-start"
                  to="/mock-exam"
                  search={{ past: p.paper.id, start: true }}
                >
                  Start past paper →
                </Link>
              )
            ) : (
              <Link
                className="exam-start"
                to="/mock-exam"
                search={{ style: p.style, paper: p.number, mode: p.mode, start: true }}
              >
                {p.style === "adaptive" ? "Start adaptive · Pro" : "Start free test"} →
              </Link>
            )}
            {p.style !== "adaptive" && (
              <button
                type="button"
                className="lab-button-secondary mt-3"
                onClick={() => {
                  const popup = window.open("", "_blank");
                  if (!popup) {
                    setNotice("Allow pop-ups to open the printable exam, then choose Save as PDF.");
                    return;
                  }
                  popup.opener = null;
                  popup.document.body.textContent = "Preparing your exam…";
                  void import("./ExamPdf")
                    .then(({ printExam, printExamState }) => {
                      if (p.style === "past")
                        printExamState(popup, p.title, createPrivateExam(p.paper));
                      else printExam(popup, p.title, p.mode, p.number, p.style === "fresh");
                    })
                    .catch(() => {
                      popup.close();
                      setNotice("The exam PDF could not be prepared. Please try again.");
                    });
                }}
              >
                Print / Save PDF
              </button>
            )}
          </article>
        ))}
      </div>
      {!tests.length && <p className="py-6 text-sm">No tests match your filters.</p>}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          className="lab-button-secondary disabled:opacity-40"
          disabled={current <= 1}
          onClick={() => setPage(current - 1)}
        >
          Previous
        </button>
        <span className="text-xs" role="status">
          Page {current} of {pages} · {tests.length} tests
        </span>
        <button
          className="lab-button-secondary disabled:opacity-40"
          disabled={current >= pages}
          onClick={() => setPage(current + 1)}
        >
          Next
        </button>
      </div>
      {notice && (
        <p role="alert" className="mt-3 text-sm">
          {notice}
        </p>
      )}
    </section>
  );
}
