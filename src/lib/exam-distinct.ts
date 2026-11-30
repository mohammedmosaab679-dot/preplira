import type { ExamQuestion } from "./exam-bank";

/**
 * Same-test repeat check. It compares what a student reads, with names and numbers masked, rather
 * than ids or template keys, so a passage with a new researcher or new values still counts as the
 * same passage.
 */
const words = (text: string) =>
  new Set(
    text
      .replace(/\p{Lu}\p{Ll}+ \p{Lu}\p{Ll}+/gu, " ")
      .toLowerCase()
      .replace(/[−-]?\d[\d,.]*/g, " # ")
      .replace(/[^\p{Ll}#\s]/gu, " ")
      .split(/\s+/)
      .filter((word) => word.length > 2 || word === "#"),
  );
function overlap(a: Set<string>, b: Set<string>) {
  let shared = 0;
  for (const word of a) if (b.has(word)) shared++;
  return shared / (a.size + b.size - shared || 1);
}

/** Problem ideas that should appear at most once per test, however they are worded. */
const MATH_IDEAS: [string, RegExp][] = [
  ["mixture", /concentrat|\bsolution that is\b|% salt|mixture/i],
  ["lines-without-intersection", /no solution\?|share no points|no point in common/i],
  ["parallel-line-constant", /is parallel to the graph/i],
  ["infinitely-many", /infinitely many solutions/i],
  ["two-item-total", /items in total|tickets? (were )?sold|sold \d+ tickets/i],
  ["linear-from-two-values", /for a linear function \w, \w\(/i],
  ["removable-factor", /for (values of )?x (≠|where).*\(x² [−+]/i],
  ["tangent-parabola", /intersects? the parabola .*exactly one point|is tangent to/i],
  ["bounded-quadratic-range", /difference between the maximum and minimum/i],
  ["weighted-groups", /rate across both groups|equal number of randomly selected/i],
  ["two-accounts", /two accounts/i],
  ["absolute-equals-line", /\|[^|]*x[^|]*\| = [^.?]*x/],
  ["exponential-quadratic", /\^\(2x\)|4\^x [−+]|has two real solutions.*\^/i],
  ["vertex-form", /= -?−?\d*\(x [−+] \d+\)² [−+] \d+/],
  ["function-shift", /the function g is defined by g\(x\) = −?f\(|graph of g\(x\)/i],
  ["work-rate", /together, (how|the)|fill (it|the|a) .* hours/i],
];
const mathIdea = (q: ExamQuestion) => {
  const named = MATH_IDEAS.find(([, pattern]) => pattern.test(q.prompt))?.[0];
  if (named) return named;
  return q.figure?.kind === "sector" || q.figure?.kind === "right-triangle"
    ? `figure-${q.figure.kind}`
    : undefined;
};

/** The opening setup with numbers, signs and function names masked: "|#x ± #| = x ± # has two…". */
const setup = (q: ExamQuestion) => {
  const opening = q.prompt.split(/[.?](?:\s|$)/)[0]!;
  return opening
    .toLowerCase()
    .replace(/\d[\d,.]*/g, "#")
    .replace(/[−+-]/g, "±")
    .replace(/\b[fgh](?=\(| is)/g, "f")
    .replace(/\s+/g, "");
};
/** Same chart subject (title or axes), whatever is asked about it. */
const chart = (q: ExamQuestion) =>
  q.figure && "title" in q.figure
    ? q.figure.title
    : q.figure?.kind === "scatter"
      ? q.figure.xLabel + q.figure.yLabel
      : undefined;

const PASSAGE_LIMIT = 0.6;
const PROMPT_LIMIT = 0.75;

type Features = {
  words: Set<string>;
  setup?: string;
  chart?: string | undefined;
  idea?: string | undefined;
};
// Pool questions are shared objects, so each one is analyzed once per session.
const cache = new WeakMap<ExamQuestion, Features>();
function features(q: ExamQuestion): Features {
  let found = cache.get(q);
  if (!found) {
    found =
      q.section === "rw"
        ? { words: words(q.passage) }
        : { words: words(q.prompt), setup: setup(q), chart: chart(q), idea: mathIdea(q) };
    cache.set(q, found);
  }
  return found;
}
/** Skips the full comparison when the sizes alone rule out enough overlap. */
function atLeast(a: Set<string>, b: Set<string>, limit: number) {
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  if (small.size < limit * large.size) return false;
  return overlap(small, large) >= limit;
}

export function sameTestRepeat(a: ExamQuestion, b: ExamQuestion) {
  if (a.section !== b.section) return false;
  const x = features(a);
  const y = features(b);
  if (a.section === "rw") return atLeast(x.words, y.words, PASSAGE_LIMIT);
  if (x.setup === y.setup) return true;
  if (x.chart && x.chart === y.chart) return true;
  if (x.idea && x.idea === y.idea) return true;
  return atLeast(x.words, y.words, PROMPT_LIMIT);
}

/** Consecutive word runs, so problems that share long phrases count as alike (v10 Math). */
const RUN = 4;
const RUN_LIMIT = 0.45;
const runCache = new WeakMap<ExamQuestion, Set<string>>();
function phraseRuns(q: ExamQuestion) {
  let found = runCache.get(q);
  if (!found) {
    const list = q.prompt
      .replace(/\p{Lu}[\p{L}’']*/gu, " ")
      .replace(/[^\p{Ll}\s]/gu, " ")
      .split(/\s+/)
      .filter((word) => word.length > 1);
    found = new Set(list.slice(0, 1 - RUN).map((_, i) => list.slice(i, i + RUN).join(" ")));
    runCache.set(q, found);
  }
  return found;
}
function sharesPhrases(a: ExamQuestion, b: ExamQuestion) {
  if (a.section !== "math" || b.section !== "math") return false;
  const x = phraseRuns(a);
  const y = phraseRuns(b);
  const smaller = Math.min(x.size, y.size);
  if (smaller < 4) return false;
  let shared = 0;
  for (const run of x) if (y.has(run)) shared++;
  return shared / smaller >= RUN_LIMIT;
}

/** Tracks one test: pass the earlier module's questions, then add each selected question. */
export function distinctTracker(previous: ExamQuestion[], phrases = false) {
  const taken = [...previous];
  return {
    accepts: (q: ExamQuestion) =>
      !taken.some((other) => sameTestRepeat(q, other) || (phrases && sharesPhrases(q, other))),
    add: (q: ExamQuestion) => {
      taken.push(q);
    },
  };
}
