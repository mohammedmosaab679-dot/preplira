import { describe, expect, it } from "vitest";
import { EST_BLUEPRINTS, EST_LEVELS } from "@/lib/est/blueprint";
import type { EstPaper, EstQuestion } from "@/lib/est/types";

/**
 * Every EST test file is checked against the official 2026 shape, and against every other test so
 * that no question comes back. EST_ONLY=physics-3 checks the shape of one file.
 */
const files = import.meta.glob<{ PAPER: EstPaper }>("../lib/est/papers/*.ts", { eager: true });
const only = process.env["EST_ONLY"];
const papers = Object.entries(files)
  .map(([file, module]) => ({ name: file.split("/").at(-1)!.replace(".ts", ""), ...module.PAPER }))
  .sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
const shown = papers.filter((paper) => !only || paper.name === only);

const words = (text: string) =>
  text
    .replace(/\[\[\d+\|([^\]]+)\]\]/g, "$1")
    .split(/\s+/)
    .filter(Boolean);
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, " ")
    .trim();
/** The question with its numbers taken out: the same structure with new numbers is a repeat. */
const shape = (text: string) => plain(text.replace(/[−-]?\d[\d,]*(?:\.\d+)?/g, " n "));

function limits([low, high]: readonly [number, number], total: number) {
  return [Math.floor((low * total) / 100), Math.ceil((high * total) / 100)] as const;
}

/** The number a choice starts with: 12, −3.5, 3/4, 1,200 or 6.0 × 10^3. */
function numberIn(choice: string) {
  const text = choice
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
    .replace(/,(?=\d{3})/g, "")
    .replace(/^[^\d-]*?(?=-?\d)/, "");
  const match = /^(-?\d+(?:\.\d+)?)(?:\/(\d+))?(?:\s*[×x]\s*10\^?\(?(-?\d+)\)?)?/.exec(text);
  if (!match) return null;
  return (Number(match[1]) / Number(match[2] ?? 1)) * 10 ** Number(match[3] ?? 0);
}

const inRange = (count: number, [low, high]: readonly [number, number], label: string) => {
  expect(count, `${label}: ${count}, allowed ${low} to ${high}`).toBeGreaterThanOrEqual(low);
  expect(count, `${label}: ${count}, allowed ${low} to ${high}`).toBeLessThanOrEqual(high);
};

describe.skipIf(!shown.length)("EST papers", () => {
  describe.each(shown)("$name", (paper) => {
    const plan = EST_BLUEPRINTS[paper.subject];
    const passages = new Map(paper.passages.map((p) => [p.id, p]));

    it("has the official number of questions, parts, domains and levels", () => {
      expect(paper.name).toBe(`${paper.subject}-${paper.form}`);
      expect(paper.questions).toHaveLength(plan.questions);
      for (const part of plan.parts)
        inRange(
          paper.questions.filter((q) => q.part === part.id).length,
          part.questions,
          part.title,
        );
      const order = paper.questions.map((q) => plan.parts.findIndex((p) => p.id === q.part));
      expect(order, "questions follow the order of the parts").toEqual([...order].sort());
      for (const [domain, share] of Object.entries(plan.domains))
        inRange(
          paper.questions.filter((q) => q.domain === domain).length,
          limits(share, plan.questions),
          domain,
        );
      if (Object.keys(plan.domains).length)
        for (const q of paper.questions)
          expect(Object.keys(plan.domains), q.id).toContain(q.domain);
      for (const level of EST_LEVELS)
        inRange(
          paper.questions.filter((q) => q.level === level).length,
          limits(plan.levels[level] ?? [0, 0], plan.questions),
          level,
        );
    });

    it("has sound questions", () => {
      paper.questions.forEach((q, i) => {
        expect(q.id).toBe(`est-${paper.subject}-${paper.form}-${i + 1}`);
        expect(q.choices, q.id).toHaveLength(plan.choices);
        expect(new Set(q.choices.map((c) => c.trim())).size, `${q.id}: choices differ`).toBe(
          plan.choices,
        );
        expect(q.choices[q.answer], `${q.id}: answer in range`).toBeTruthy();
        expect(q.prompt.trim().length, `${q.id}: has a prompt`).toBeGreaterThan(3);
        expect(q.explanation.trim().length, `${q.id}: explained`).toBeGreaterThan(30);
        expect(q.skill.trim(), q.id).toBeTruthy();
        // Choices are shuffled by nothing, but a letter in the explanation still goes stale easily.
        expect(q.explanation, `${q.id}: names a choice letter`).not.toMatch(
          /\b(?:choice|option|answer)s? \(?[A-E]\b/i,
        );
        if (q.passageId) expect(passages.has(q.passageId), `${q.id}: passage exists`).toBe(true);
        if (q.ref)
          expect(
            passages.get(q.passageId ?? "")?.paragraphs?.join("\n") ?? "",
            `${q.id}: underlined portion exists`,
          ).toContain(`[[${q.ref}|`);
      });
      const used = new Set(paper.questions.map((q) => q.passageId));
      for (const id of passages.keys()) expect(used.has(id), `${id} is used`).toBe(true);
    });

    it("recomputes every numeric answer", () => {
      if (paper.subject === "literacy") return;
      for (const q of paper.questions) {
        const value = numberIn(q.choices[q.answer]!);
        const everyNumber = q.choices.every(
          (c) => /^[^a-z]*\d/i.test(c.trim()) && numberIn(c) !== null,
        );
        if (everyNumber && q.part !== "a") expect(q.check, `${q.id}: needs a check`).toBeTruthy();
        if (!q.check) continue;
        const result = new Function(`"use strict"; return (${q.check});`)() as unknown;
        if (result === true) continue;
        expect(typeof result, `${q.id}: check gives a number or true`).toBe("number");
        expect(value, `${q.id}: the answer holds a number`).not.toBeNull();
        expect(
          Math.abs((result as number) - value!),
          `${q.id}: check gives ${String(result)}, the answer says ${q.choices[q.answer]}`,
        ).toBeLessThanOrEqual(Math.max(Math.abs(value!) * 0.01, 1e-9));
      }
    });

    it("does not give answers away", () => {
      // The matching sets reuse one list of choices, so they are left out.
      const scored = paper.questions.filter((q) => q.part !== "a");
      const counts = Array.from(
        { length: plan.choices },
        (_, i) => scored.filter((q) => q.answer === i).length,
      );
      const fair = scored.length / plan.choices;
      counts.forEach((n, i) =>
        inRange(n, [Math.floor(fair * 0.55), Math.ceil(fair * 1.45)], `answer position ${i + 1}`),
      );
      const worded = scored.filter((q) => q.choices.some((c) => words(c).length > 3));
      const longest = worded.filter((q) => {
        const sizes = q.choices.map((c) => c.trim().length);
        const top = Math.max(...sizes);
        return sizes[q.answer] === top && sizes.filter((s) => s === top).length === 1;
      });
      if (worded.length >= 12)
        expect(
          longest.length / worded.length,
          `the answer is the longest choice in ${longest.map((q) => q.id).join(", ")}`,
        ).toBeLessThanOrEqual(0.33);
    });

    it.runIf(paper.subject === "literacy")("has the official passages", () => {
      const of = (part: string) => [
        ...new Set(paper.questions.filter((q) => q.part === part).map((q) => q.passageId)),
      ];
      const size = (id: string | undefined) =>
        words(passages.get(id ?? "")?.paragraphs?.join(" ") ?? "").length;
      expect(of("writing")).toHaveLength(3);
      for (const id of of("writing")) inRange(size(id), [300, 800], `${id} words`);
      expect(of("reading")).toHaveLength(2);
      for (const id of of("reading")) inRange(size(id), [400, 800], `${id} words`);
      expect(of("mixed").length).toBeGreaterThanOrEqual(12);
      for (const id of of("mixed")) inRange(size(id), [25, 100], `${id} words`);
    });

    it.runIf(EST_BLUEPRINTS[paper.subject].parts[0]!.id === "a")("has matching sets", () => {
      const sets = new Map<string, EstQuestion[]>();
      for (const q of paper.questions.filter((item) => item.part === "a")) {
        expect(q.passageId, `${q.id}: belongs to a set`).toBeTruthy();
        sets.set(q.passageId!, [...(sets.get(q.passageId!) ?? []), q]);
      }
      for (const [id, items] of sets) {
        inRange(items.length, [3, 6], `${id} questions`);
        for (const q of items)
          expect(q.choices, `${id}: one shared list`).toEqual(items[0]!.choices);
      }
    });
  });

  it("never repeats a question, a structure or a passage", () => {
    const seen = new Map<string, string>();
    const repeats: string[] = [];
    const note = (key: string, id: string) => {
      const first = seen.get(key);
      if (first) repeats.push(`${id} repeats ${first}`);
      else seen.set(key, id);
    };
    for (const paper of papers) {
      const text = new Map(paper.passages.map((p) => [p.id, p]));
      for (const passage of paper.passages) {
        const body = plain(passage.paragraphs?.join(" ") ?? "");
        if (body.length > 80) note(`passage ${body.slice(0, 160)}`, `${paper.name} ${passage.id}`);
      }
      for (const q of paper.questions) {
        // Literacy stems such as "Which choice is best?" are standard, so its choices count too.
        const literacy = paper.subject === "literacy";
        const source = q.passageId ? text.get(q.passageId) : undefined;
        const context = source
          ? JSON.stringify(source.table ?? source.tables ?? source.figure ?? "")
          : "";
        note(
          literacy
            ? `literacy ${plain(q.prompt)} ${q.choices.map(plain).sort().join("|")}`
            : q.part === "a" || shape(q.prompt).length < 40
              ? `q ${plain(q.prompt)} ${context} ${q.choices.map(plain).sort().join("|")}`
              : `shape ${shape(q.prompt)}`,
          q.id,
        );
      }
    }
    expect(repeats).toEqual([]);
  });
});

it("never shows the same table or graph in two tests", () => {
  const seen = new Map<string, string>();
  for (const paper of papers)
    for (const passage of paper.passages) {
      const data = JSON.stringify(passage.table?.rows ?? passage.figure ?? null);
      if (data === "null") continue;
      expect(seen.get(data), `${paper.name} ${passage.id}`).toBeUndefined();
      seen.set(data, `${paper.name} ${passage.id}`);
    }
});
