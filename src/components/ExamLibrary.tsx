import { useAuth } from "@/hooks/use-auth";
import { progressStorageKey } from "@/lib/study-history";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FileText, Search } from "lucide-react";
import { readLabValue, writeLabValue } from "@/lib/training";
import {
  ADAPTIVE_TESTS,
  ADAPTIVE_SECTION_TESTS,
  ADAPTIVE_TEST_TOTAL,
  FREE_ENGLISH_TESTS,
  FREE_FULL_TESTS,
  FREE_MATH_TESTS,
  FREE_TEST_TOTAL,
} from "@/lib/exam-engine";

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
export function ExamLibrary() {
  const { user, loading } = useAuth();

  return (
    <ExamLibraryForAccount
      key={loading ? "loading" : (user?.id ?? "guest")}
      userId={user?.id}
      ready={!loading}
    />
  );
}

function ExamLibraryForAccount({ userId, ready }: { userId: string | undefined; ready: boolean }) {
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
            (n): n is string => typeof n === "string" && PRACTICE_TESTS.some((p) => p.id === n),
          )
        : [],
    );
  }, []);
  const tests = PRACTICE_TESTS.filter(
    (p) =>
      p.key === collection &&
      p.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (status === "all" ||
        (status === "completed" ? completed.includes(p.id) : !completed.includes(p.id))),
  ).sort((a, b) =>
    order === "reverse"
      ? b.number - a.number
      : order === "unfinished"
        ? Number(completed.includes(a.id)) - Number(completed.includes(b.id)) || a.number - b.number
        : a.number - b.number,
  );
  const pages = Math.max(1, Math.ceil(tests.length / 12));
  const current = Math.min(page, pages);
  return (
    <section
      id="exam-library"
      className="mt-10 scroll-mt-28 border-t border-line pt-9"
      aria-labelledby="exam-library-title"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="lab-eyebrow text-tomato">The practice exam shelf</span>
          <h2 id="exam-library-title" className="mt-2 font-display text-3xl">
            {FREE_TEST_TOTAL.toLocaleString("en-US")} free tests. {ADAPTIVE_TEST_TOTAL} adaptive
            options.
          </h2>
        </div>
        <span className="rounded-full bg-moss/10 px-3 py-2 text-xs text-moss">
          Free practice + Pro adaptive
        </span>
      </div>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
        Each free test has a fixed hard Module 2. Tests use Preplira’s original question bank, and
        questions may repeat across tests. Choose from 625 full-length, 175 English, and 300 Math
        non-adaptive tests, plus {ADAPTIVE_TEST_TOTAL} Pro adaptive starting papers. The 200 New
        Questions exams use questions found in no other test, with long Reading passages and
        multi-step Math in Module 2. Adaptive second modules respond to your answers. These are
        unofficial practice combinations, with answer explanations after completion.
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        {completed.length}/{PRACTICE_TESTS.length} marked complete on this device. Adaptive modules
        are available with Pro.
      </p>
      <div className="mt-5 flex flex-wrap gap-2" aria-label="Exam collections">
        {EXAM_COLLECTIONS.map((c) => (
          <button
            key={c.key}
            aria-pressed={collection === c.key}
            className={collection === c.key ? "lab-button" : "lab-button-secondary"}
            onClick={() => {
              setCollection(c.key);
              setPage(1);
              setQuery("");
            }}
          >
            {c.title} · {c.count}
          </button>
        ))}
      </div>
      <div className="my-5 flex flex-wrap gap-3">
        <label className="relative min-w-40 flex-1">
          <span className="sr-only">Search practice tests</span>
          <Search className="absolute left-3 top-3" size={16} />
          <input
            className="lab-input pl-10!"
            placeholder="Search a test number…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </label>
        <label className="text-xs">
          Test order
          <select
            aria-label="Test order"
            className="lab-input"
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
        <label className="text-xs">
          Completion
          <select
            aria-label="Test completion"
            className="lab-input"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All tests</option>
            <option value="remaining">Not completed</option>
            <option value="completed">Completed</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tests.slice((current - 1) * 12, current * 12).map((p) => (
          <article key={p.id} className="lab-card p-5">
            <div className="flex justify-between gap-3">
              <FileText className="text-tomato" size={22} />
              <label className="flex items-center gap-2 text-xs">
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
            <h3 className="mt-4 font-display text-2xl">{p.title}</h3>
            <p className="mt-2 text-xs text-muted-foreground">
              {p.questions} questions ·{" "}
              {p.mode === "rw"
                ? "64 minutes"
                : p.mode === "math"
                  ? "70 minutes"
                  : "134 minutes + 10-minute break"}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                className="lab-button"
                to="/mock-exam"
                search={{ style: p.style, paper: p.number, mode: p.mode }}
              >
                {p.style === "adaptive" ? "Start adaptive · Pro" : "Start free test"} →
              </Link>
            </div>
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
