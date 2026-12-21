import { actRandom } from "@/lib/act-forms";
import type { TrackPassage, TrackQuestion } from "@/lib/track-questions";
import { BIOLOGY_A, BIOLOGY_TABLES } from "./biology-a";
import { BIOLOGY_B } from "./biology-b";
import { BIOLOGY_C } from "./biology-c";
import { CHEMISTRY_A, CHEMISTRY_TABLES } from "./chemistry-a";
import { CHEMISTRY_B, CHEMISTRY_C } from "./chemistry-b";
import { BIOLOGY_FIGURES, CHEMISTRY_FIGURES } from "./figures";
import { MATH1_FIGURES } from "./math-figures";
import { MATH1_ALGEBRA } from "./math1-algebra";
import { MATH1_GEOMETRY } from "./math1-geometry";
import { BIOLOGY_STUDIES, CHEMISTRY_STUDIES } from "./studies";
import { act2Subject, type Act2SubjectId } from "./subjects";

/**
 * Full tests for the written ACT 2 subjects. Every topic holds four questions and test n uses the
 * nth question of every topic, so no question can appear in two tests.
 */
export type Act2WrittenSubject = Exclude<Act2SubjectId, "math2">;
export const ACT2_FORMS = 4;

export type Act2Row = {
  topic: string;
  prompt: string;
  choices: [string, string, string, string];
  explanation: string;
  /** JavaScript arithmetic that recomputes a numeric key; only the tests read it. */
  check?: string;
  tableId?: string;
};

export function parseAct2(source: string): { topic: string; rows: Act2Row[] }[] {
  const topics: { topic: string; rows: Act2Row[] }[] = [];
  for (const line of source.split("\n").map((text) => text.trim())) {
    if (!line) continue;
    if (line.startsWith("# ")) {
      topics.push({ topic: line.slice(2), rows: [] });
      continue;
    }
    const [head = "", a = "", b = "", c = "", d = "", explanation = "", check] = line.split(" | ");
    const table = /^@(\w+) /.exec(head);
    const current = topics.at(-1);
    if (!current) throw new Error(`Question before the first topic: ${line}`);
    current.rows.push({
      topic: current.topic,
      prompt: table ? head.slice(table[0].length) : head,
      choices: [a, b, c, d],
      explanation,
      ...(check ? { check } : {}),
      ...(table ? { tableId: table[1]! } : {}),
    });
  }
  return topics;
}

const SOURCES: Record<
  Act2WrittenSubject,
  { text: string; tables?: string; studies?: string; figures?: typeof BIOLOGY_FIGURES }
> = {
  math1: { text: MATH1_ALGEBRA + MATH1_GEOMETRY, figures: MATH1_FIGURES },
  biology: {
    text: BIOLOGY_A + BIOLOGY_B + BIOLOGY_C,
    tables: BIOLOGY_TABLES,
    studies: BIOLOGY_STUDIES,
    figures: BIOLOGY_FIGURES,
  },
  chemistry: {
    text: CHEMISTRY_A + CHEMISTRY_B + CHEMISTRY_C,
    tables: CHEMISTRY_TABLES,
    studies: CHEMISTRY_STUDIES,
    figures: CHEMISTRY_FIGURES,
  },
};

export const act2Topics = (subject: Act2WrittenSubject) => parseAct2(SOURCES[subject].text);

function passages(subject: Act2WrittenSubject): Map<string, TrackPassage> {
  const found = new Map<string, TrackPassage>();
  for (const line of (SOURCES[subject].tables ?? "").trim().split("\n").filter(Boolean)) {
    const [id = "", caption = "", headers = "", ...rows] = line.trim().split(";");
    found.set(id, {
      id: `act2-${subject}-${id}`,
      title: "Data table",
      table: { caption, headers: headers.split("~"), rows: rows.map((row) => row.split("~")) },
    });
  }
  for (const line of (SOURCES[subject].studies ?? "").trim().split("\n").filter(Boolean)) {
    const [id = "", text = "", caption = "", headers = "", ...rows] = line.trim().split(";");
    found.set(id, {
      id: `act2-${subject}-${id}`,
      title: "Experiment",
      paragraphs: [text],
      table: { caption, headers: headers.split("~"), rows: rows.map((row) => row.split("~")) },
    });
  }
  for (const [id, { text, figure }] of Object.entries(SOURCES[subject].figures ?? {}))
    found.set(id, { id: `act2-${subject}-${id}`, title: "Diagram", paragraphs: [text], figure });
  return found;
}

/** FNV-1a hash, so each subject and test gets its own fixed order. */
function seedOf(text: string): number {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return hash >>> 0;
}

/** The questions of one full test, split into its timed parts. */
export function act2Form(subject: Act2WrittenSubject, form: number): TrackQuestion[][] {
  if (!Number.isInteger(form) || form < 1 || form > ACT2_FORMS)
    throw new RangeError(`ACT 2 ${subject} has tests 1 to ${ACT2_FORMS}`);
  const { parts, questionsPerPart } = act2Subject(subject);
  const random = actRandom(seedOf(`act2|${subject}|${form}`));
  const tables = passages(subject);
  const items = act2Topics(subject).map((topic, index) => ({ index, row: topic.rows[form - 1]! }));
  // Questions about the same table, experiment or diagram stay together. Dealing those sets
  // in turn, and then the topics in turn, gives both parts the same mix.
  const sets = new Map<string, typeof items>();
  for (const item of items)
    if (item.row.tableId) sets.set(item.row.tableId, [...(sets.get(item.row.tableId) ?? []), item]);
  const dealt = Array.from({ length: parts }, () => [] as (typeof items)[]);
  const size = (n: number) => dealt[n]!.reduce((sum, block) => sum + block.length, 0);
  const smallest = () => dealt.reduce((best, _, n) => (size(n) < size(best) ? n : best), 0);
  for (const block of sets.values()) dealt[smallest()]!.push(block);
  let turn = 0;
  for (const item of items.filter(({ row }) => !row.tableId)) {
    while (size(turn % parts) >= questionsPerPart) turn += 1;
    dealt[turn % parts]!.push([item]);
    turn += 1;
  }
  return dealt.map((blocks) => {
    const ordered = random.shuffle(blocks).flat();
    // Each letter is the answer about equally often.
    const letters = random.shuffle(ordered.map((_, i) => i % 4));
    return ordered.map(({ index, row }, i) => {
      const answer = letters[i]!;
      const choices: string[] = random.shuffle(row.choices.slice(1));
      choices.splice(answer, 0, row.choices[0]);
      const passage = row.tableId ? tables.get(row.tableId) : undefined;
      return {
        id: `act2-${subject}-${index + 1}-${form}`,
        skill: row.topic,
        prompt: row.prompt,
        choices,
        answer,
        explanation: row.explanation,
        ...(passage ? { passage } : {}),
      };
    });
  });
}
