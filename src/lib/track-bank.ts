import type { ExamTrack } from "./track";
import type { TrackQuestion } from "./track-questions";
import type { ActDifficulty } from "./act-difficulty";
import type { ActPracticeArea } from "./act-topics";

/** A question as the ACT and AP question banks list it. */
export type BankItem = {
  /** Stays the same when questions are added, so saved questions and results keep working. */
  key: string;
  topic: string;
  difficulty?: ActDifficulty;
  question: TrackQuestion;
};

export async function loadActBank(area: ActPracticeArea): Promise<BankItem[]> {
  const [{ actPracticePool, actQuestionKey }, { actTopicOf }, { actDifficulty }] =
    await Promise.all([
      import("./act-practice"),
      import("./act-topics"),
      import("./act-difficulty"),
    ]);
  const seen = new Map<string, number>();
  return actPracticePool(area).map((question) => {
    const group = question.passage?.id ?? question.id;
    const position = seen.get(group) ?? 0;
    seen.set(group, position + 1);
    return {
      key: actQuestionKey(question.id),
      topic: actTopicOf(area, question.skill),
      difficulty: actDifficulty(area, question.id, position) ?? "medium",
      question,
    };
  });
}

export async function loadApBank(slug: string): Promise<BankItem[]> {
  const [{ apPracticeUnits }, { apUnitTotal, buildApUnitSet }] = await Promise.all([
    import("./ap-unit-extra"),
    import("./ap-units"),
  ]);
  const units = await apPracticeUnits(slug as Parameters<typeof apPracticeUnits>[0]);
  return units.flatMap((unit) => {
    const written = new Map(unit.written.map((q) => [q.id, q.prompt]));
    return buildApUnitSet(slug, unit, 0, apUnitTotal(unit)).map((question) => {
      const id = question.id.replace(/^ap-unit-.*?-\d+-q\d+-/, "");
      // A few calculation templates share an id with a written question.
      const shared = written.has(id) && written.get(id) !== question.prompt;
      return { key: shared ? `template-${id}` : id, topic: unit.name, question };
    });
  });
}

export type BankStatus = "all" | "new" | "missed" | "correct" | "saved";
export type BankFilters = {
  topic: string | null;
  difficulty: ActDifficulty | null;
  status: BankStatus;
  query: string;
};
/** Saved questions and the latest result of each answered one, for one subject. */
export type BankRecord = { saved: string[]; results: Record<string, boolean> };

const matchesStatus = (key: string, status: BankStatus, record: BankRecord) => {
  const result = record.results[key];
  if (status === "new") return result === undefined;
  if (status === "missed") return result === false;
  if (status === "correct") return result === true;
  return status === "all" || record.saved.includes(key);
};

export function filterBank(items: readonly BankItem[], filters: BankFilters, record: BankRecord) {
  const query = filters.query.trim().toLowerCase();
  return items.filter(
    ({ key, topic, difficulty, question: q }) =>
      (!filters.topic || topic === filters.topic) &&
      (!filters.difficulty || difficulty === filters.difficulty) &&
      matchesStatus(key, filters.status, record) &&
      (!query ||
        [q.skill, q.prompt, q.passage?.title, ...(q.passage?.paragraphs ?? []), ...q.choices]
          .join(" ")
          .toLowerCase()
          .includes(query)),
  );
}

const KEY = "preplira:track-bank";
const slot = (track: ExamTrack, area: string) => `${track}:${area}`;

function readAll(): Record<string, BankRecord> {
  if (typeof window === "undefined") return {};
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}") as unknown;
    return raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, BankRecord>)
      : {};
  } catch {
    return {};
  }
}

export function readBankRecord(track: ExamTrack, area: string): BankRecord {
  const found = readAll()[slot(track, area)];
  return {
    saved: Array.isArray(found?.saved) ? found.saved : [],
    results: found?.results && typeof found.results === "object" ? found.results : {},
  };
}

export function writeBankRecord(track: ExamTrack, area: string, record: BankRecord) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readAll(), [slot(track, area)]: record }));
  } catch {
    /* Storage can be full or blocked; the bank still works for this visit. */
  }
}
