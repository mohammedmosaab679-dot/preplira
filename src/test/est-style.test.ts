import { describe, expect, it } from "vitest";
import type { EstPaper } from "@/lib/est/types";

/**
 * Keeps EST tests written like the real 2026 papers. The limits come from measuring the official
 * January 2026 papers and samples; see docs/est-2026-style.md. EST_ONLY=physics-3 checks one file.
 */
const files = import.meta.glob<{ PAPER: EstPaper }>("../lib/est/papers/*.ts", { eager: true });
const only = process.env["EST_ONLY"];
const papers = Object.entries(files)
  .map(([file, module]) => ({ name: file.split("/").at(-1)!.replace(".ts", ""), ...module.PAPER }))
  .filter((paper) => !only || paper.name === only)
  .sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));

const count = (text: string) => text.split(/\s+/).filter(Boolean).length;
/** Median words in a question, and how many questions may pass 45 words. */
const LENGTH = {
  literacy: [10, 1],
  math: [20, 3],
  math1: [26, 5],
  math2: [26, 5],
  biology: [18, 5],
  chemistry: [19, 5],
  physics: [22, 6],
} as const;

const value = (choice: string) => {
  const text = choice
    .trim()
    .replace(
      /10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,
      (_, e: string) =>
        "10^" +
        [...e]
          .map((c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))
          .map((i) => (i ? i - 1 : "-"))
          .join(""),
    )
    .replace(/−/g, "-")
    .replace(/,(?=\d{3})/g, "");
  const m =
    /^[$£+]?(-?\d+(?:\.\d+)?)(?:\/(\d+))?(?:\s*×\s*10\^\(?(-?\d+)\)?)?(?:\s*[^\d\s].*)?$/.exec(
      text,
    );
  return m ? (Number(m[1]) / Number(m[2] ?? 1)) * 10 ** Number(m[3] ?? 0) : null;
};

describe.each(papers)("$name reads like the real EST", (paper) => {
  const literacy = paper.subject === "literacy";
  const maths = paper.subject.startsWith("math");
  const passages = new Map(paper.passages.map((p) => [p.id, p]));

  it("never shows a raw caret, because the exam page is plain text", () => {
    const shown = paper.questions.flatMap((q) => [q.prompt, ...q.choices, q.explanation]);
    expect(shown.filter((text) => text.includes("^"))).toEqual([]);
  });

  it("keeps questions short", () => {
    const [median, long] = LENGTH[paper.subject];
    const sizes = paper.questions.map((q) => count(q.prompt)).sort((a, b) => a - b);
    expect(sizes[sizes.length >> 1], "median words").toBeLessThanOrEqual(median);
    expect(sizes.filter((n) => n > 45).length, "questions over 45 words").toBeLessThanOrEqual(long);
  });

  it.runIf(!literacy)("mixes the forms the EST uses", () => {
    const scored = paper.questions.filter((q) => q.part !== "a");
    const unfinished = scored.filter((q) => !/[?.)]$/.test(q.prompt.trim())).length;
    expect(unfinished, "sentences the choices finish").toBeGreaterThanOrEqual(maths ? 5 : 9);
    const which = scored.filter((q) => /which (?:one )?of the following/i.test(q.prompt)).length;
    expect(which, "'Which of the following'").toBeGreaterThanOrEqual(maths ? 4 : 6);
    const special = scored.filter((q) =>
      /\bexcept\b|\bis false\b|\bincorrect|\bI\. .*\bII\. /is.test(q.prompt),
    ).length;
    expect(special, "statements I, II, III and 'except'").toBeGreaterThanOrEqual(2);
  });

  it.runIf(!literacy)("puts numeric choices in order", () => {
    const numeric = paper.questions
      .filter((q) => q.part !== "a")
      .map((q) => ({ id: q.id, n: q.choices.map(value) }))
      .filter((q) => q.n.every((n) => n !== null));
    const jumbled = numeric.filter(({ n }) => {
      const up = n.every((v, i) => !i || v! >= n[i - 1]!);
      const down = n.every((v, i) => !i || v! <= n[i - 1]!);
      return !up && !down;
    });
    expect(
      jumbled.length / Math.max(1, numeric.length),
      `out of order: ${jumbled.map((q) => q.id).join(", ")}`,
    ).toBeLessThanOrEqual(0.15);
  });

  it.runIf(!literacy && !maths)("shows figures, not only tables", () => {
    const figures = paper.passages.flatMap((p) => (p.figure ? [p.figure.kind] : []));
    expect(figures.length).toBeGreaterThanOrEqual(4);
    const diagrams = figures.filter((kind) => kind !== "lines").length;
    expect(diagrams, "diagrams that are not line graphs").toBeGreaterThanOrEqual(2);
  });

  it.runIf(!literacy)("spreads the hard questions out", () => {
    const hard = paper.questions.flatMap((q, i) => (q.difficulty === "hard" ? [i] : []));
    const late = hard.filter((i) => i >= (paper.questions.length * 2) / 3).length;
    expect(late / hard.length, "hard questions in the last third").toBeLessThanOrEqual(0.5);
  });

  it.runIf(literacy)("uses the standard Literacy questions", () => {
    const writing = paper.questions.filter((q) => q.part === "writing");
    const keep = writing.filter((q) => q.choices.includes("NO CHANGE"));
    expect(keep.length, "questions with NO CHANGE").toBeGreaterThanOrEqual(24);
    for (const q of paper.questions) {
      const at = q.choices.indexOf("NO CHANGE");
      expect(at, `${q.id}: NO CHANGE comes first`).toBeLessThanOrEqual(0);
      const text = passages.get(q.passageId ?? "")?.paragraphs?.join("\n") ?? "";
      const under = q.ref
        ? new RegExp(`\\[\\[${q.ref}\\|([^\\]]+)\\]\\]`).exec(text)?.[1]
        : undefined;
      if (under)
        expect(q.choices, `${q.id}: the original wording is NO CHANGE`).not.toContain(under);
    }
    const ids = new Set(paper.questions.filter((q) => q.part === "mixed").map((q) => q.passageId));
    expect(ids.size, "Module 3 passages").toBeLessThanOrEqual(18);
    const graphics = [...ids].filter((id) => {
      const p = passages.get(id ?? "");
      return p?.table || p?.figure;
    });
    expect(graphics.length, "Module 3 tables and figures").toBeGreaterThanOrEqual(2);
    const right = keep.filter((q) => q.answer === 0).length;
    expect(right, "NO CHANGE is right").toBeGreaterThanOrEqual(4);
    expect(right, "NO CHANGE is right").toBeLessThanOrEqual(10);
    const stems = (pattern: RegExp) => paper.questions.filter((q) => pattern.test(q.prompt)).length;
    expect(stems(/most grammatically correct\?/), "grammar stem").toBeGreaterThanOrEqual(10);
    expect(stems(/works best in this context\?/), "word choice stem").toBeGreaterThanOrEqual(6);
    expect(stems(/should be placed/), "sentence order").toBeGreaterThanOrEqual(1);
    expect(stems(/most nearly means/), "words in context").toBeGreaterThanOrEqual(3);
  });
});
