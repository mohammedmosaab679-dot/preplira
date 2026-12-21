import { describe, expect, it } from "vitest";
import { math2Form, MATH2_FORMS } from "@/lib/act-math2";
import { ACT2_FORMS, act2Form, act2Topics, type Act2WrittenSubject } from "@/lib/act2/forms";
import { describeFigure } from "@/lib/track-figure";
import { act2Subject } from "@/lib/act2/subjects";

const SUBJECTS: Act2WrittenSubject[] = ["math1", "biology", "chemistry"];
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}%°+−×/^√π²³=<>|.-]+/gu, " ")
    .trim();

/** Reads the number at the front of an answer such as "$6,300", "−45 kJ", "4√2" or "3/5". */
function value(text: string): number {
  const clean = text
    .replaceAll("−", "-")
    .replaceAll(",", "")
    .replace(/^(\D*?)(?=[-+]?[\d√π.])/, "");
  const token =
    /^[-+]?[\d.]*(?:√[\d.]+|π)?(?:\s*[-+]\s*[\d.]*(?:√[\d.]+|π))?(?:\/[\d.]+)?/.exec(clean)?.[0] ??
    "";
  const js = token
    .replace(
      /(\d)?√([\d.]+)/g,
      (_, k: string | undefined, n: string) => `${k ? `${k}*` : ""}Math.sqrt(${n})`,
    )
    .replace(/([\d.])π/g, "$1*Math.PI")
    .replace(/π/g, "Math.PI");
  return Number(new Function(`return (${js || "NaN"})`)());
}

describe("ACT 2 subject tests", () => {
  for (const subject of SUBJECTS) {
    const topics = act2Topics(subject);
    const { parts, questionsPerPart } = act2Subject(subject);

    it(`${subject}: has one topic per question and four questions per topic`, () => {
      expect(topics.length).toBe(parts * questionsPerPart);
      expect(new Set(topics.map((t) => t.topic)).size).toBe(topics.length);
      const wrong = topics.filter((t) => t.rows.length !== ACT2_FORMS).map((t) => t.topic);
      expect(wrong).toEqual([]);
    });

    it(`${subject}: every question is complete with four different choices`, () => {
      const bad: string[] = [];
      for (const { rows } of topics)
        for (const row of rows) {
          const values = row.choices.map((choice) => choice.replace(/\s+/g, " ").trim());
          if (!row.prompt || !row.explanation || row.choices.some((c) => !c)) bad.push(row.prompt);
          if (new Set(values).size !== 4) bad.push(row.prompt);
        }
      expect(bad).toEqual([]);
    });

    it(`${subject}: calculated answers match`, () => {
      const bad: string[] = [];
      for (const { rows } of topics)
        for (const row of rows) {
          if (!row.check) continue;
          const loose = row.check.startsWith("~");
          const expected = Number(new Function(`return (${row.check.replace(/^~?=/, "")})`)());
          const close = (text: string) =>
            Math.abs(value(text) - expected) <=
            Math.max(Math.abs(expected) * (loose ? 0.03 : 1e-6), 1e-9);
          if (!close(row.choices[0]))
            bad.push(
              `${row.prompt} → ${row.choices[0]} (${expected}, read ${value(row.choices[0])})`,
            );
          for (const other of row.choices.slice(1))
            if (!loose && /^\W*[\d.,/]+\W*$/.test(other) && close(other))
              bad.push(`two keys: ${row.prompt}`);
        }
      expect(bad).toEqual([]);
    });

    it(`${subject}: builds full tests that never share a question`, () => {
      const seen = new Set<string>();
      for (let form = 1; form <= ACT2_FORMS; form++) {
        const test = act2Form(subject, form);
        expect(test).toEqual(act2Form(subject, form));
        expect(test.map((part) => part.length)).toEqual(Array(parts).fill(questionsPerPart));
        for (const part of test) {
          const letters = [0, 1, 2, 3].map((n) => part.filter((q) => q.answer === n).length);
          expect(Math.max(...letters) - Math.min(...letters)).toBeLessThanOrEqual(1);
          for (const question of part) {
            const key = plain(question.prompt);
            const id = question.passage ? `${question.passage.id} ${key}` : key;
            expect(seen.has(id), question.prompt).toBe(false);
            seen.add(id);
          }
        }
      }
      expect(seen.size).toBe(ACT2_FORMS * parts * questionsPerPart);
      expect(() => act2Form(subject, ACT2_FORMS + 1)).toThrow(RangeError);
    });

    it(`${subject}: the longest choice is not a reliable clue`, () => {
      const rows = topics.flatMap((t) => t.rows);
      const longest = rows.filter((row) =>
        row.choices.slice(1).every((other) => other.length < row.choices[0].length),
      );
      expect(longest.length / rows.length).toBeLessThan(0.33);
    });

    it(`${subject}: each test has its own answer order`, () => {
      const orders = Array.from({ length: ACT2_FORMS }, (_, i) =>
        act2Form(subject, i + 1)
          .flat()
          .map((q) => q.answer)
          .join(""),
      );
      expect(new Set(orders).size).toBe(ACT2_FORMS);
    });

    it(`${subject}: every table question has its table`, () => {
      for (const { rows } of topics)
        for (const row of rows)
          expect(
            /\b(table|data) (above|below|shows?)\b|supported by the data/i.test(row.prompt) &&
              !row.tableId,
            row.prompt,
          ).toBe(false);
      for (let form = 1; form <= ACT2_FORMS; form++)
        for (const q of act2Form(subject, form).flat())
          if (q.passage?.table)
            for (const row of q.passage.table.rows)
              expect(row.length).toBe(q.passage.table.headers.length);
    });
  }

  for (const subject of ["biology", "chemistry"] as const)
    it(`${subject}: experiments and diagrams are complete and their questions stay together`, () => {
      for (const { rows } of act2Topics(subject))
        for (const row of rows) expect(row.prompt.startsWith("@"), row.prompt).toBe(false);
      for (let form = 1; form <= ACT2_FORMS; form++) {
        const wanted = act2Topics(subject).filter((t) => t.rows[form - 1]!.tableId).length;
        const test = act2Form(subject, form);
        const withPassage = test.flat().filter((q) => q.passage);
        expect(withPassage.length).toBe(wanted);
        expect(withPassage.length).toBeGreaterThanOrEqual(21);
        expect(withPassage.filter((q) => q.passage!.figure).length).toBeGreaterThanOrEqual(3);
        for (const part of test) {
          const order = part
            .map((q) => q.passage?.id)
            .filter((id, i, all) => id && id !== all[i - 1]);
          expect(new Set(order).size).toBe(order.length);
          expect(part.filter((q) => q.passage).length).toBeGreaterThanOrEqual(8);
        }
        for (const { passage } of withPassage) {
          if (!passage!.figure) continue;
          expect(describeFigure(passage!.figure)).not.toMatch(/undefined|NaN/);
          if (passage!.figure.kind === "lines")
            for (const { points } of passage!.figure.series)
              for (const [i, [x, y]] of points.entries()) {
                expect(x >= passage!.figure.x.min && x <= passage!.figure.x.max).toBe(true);
                expect(y >= passage!.figure.y.min && y <= passage!.figure.y.max).toBe(true);
                if (i) expect(x).toBeGreaterThan(points[i - 1]![0]);
              }
        }
      }
    });

  it("shares no question between subjects", () => {
    const seen = new Set<string>();
    for (let form = 1; form <= MATH2_FORMS; form++)
      for (const q of math2Form(form))
        seen.add(plain(q.prompt) + JSON.stringify(q.passage?.table ?? ""));
    for (const subject of SUBJECTS)
      for (const { rows } of act2Topics(subject))
        for (const row of rows) {
          const key = plain(row.prompt) + (row.tableId ?? "");
          expect(seen.has(key), row.prompt).toBe(false);
          seen.add(key);
        }
  });
});
