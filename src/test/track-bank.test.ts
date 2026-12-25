import { beforeEach, describe, expect, it } from "vitest";
import { actPracticePool, actQuestionKey } from "@/lib/act-practice";
import { actDifficulty, actDifficultyKeys, math2DifficultyIds } from "@/lib/act-difficulty";
import { ACT_PRACTICE_AREAS } from "@/lib/act-topics";
import { AP_READY_SUBJECTS } from "@/lib/ap-banks";
import {
  filterBank,
  loadActBank,
  loadApBank,
  readBankRecord,
  writeBankRecord,
} from "@/lib/track-bank";

const none = { saved: [], results: {} };
const all = { topic: null, difficulty: null, status: "all", query: "" } as const;

describe("ACT question bank", () => {
  it.each(ACT_PRACTICE_AREAS.map((a) => a.id))(
    "%s: every question is listed once and rated, with all three levels",
    async (area) => {
      const items = await loadActBank(area);
      expect(items.length).toBe(actPracticePool(area).length);
      expect(new Set(items.map((i) => i.key)).size).toBe(items.length);
      const at = new Map<string, number>();
      for (const q of actPracticePool(area)) {
        const group = q.passage?.id ?? q.id;
        const position = at.get(group) ?? 0;
        at.set(group, position + 1);
        expect(actDifficulty(area, q.id, position), q.id).not.toBeNull();
      }
      // Codex sets the labels, so a level may be rare; it only has to exist.
      for (const level of ["easy", "medium", "hard"] as const)
        expect(
          filterBank(items, { ...all, difficulty: level }, none).length,
          level,
        ).toBeGreaterThan(0);
    },
  );

  it("never offers the underlined words again as a different choice", async () => {
    for (const { question: q } of await loadActBank("english")) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      if (!q.ref || !q.passage) continue;
      const text = (q.passage.paragraphs ?? []).join("\n");
      const start = text.indexOf(`[[${q.ref}|`) + `[[${q.ref}|`.length;
      const underlined = text.slice(start, text.indexOf("]]", start)).trim();
      expect(
        q.choices.map((c) => c.trim()),
        q.id,
      ).not.toContain(underlined);
    }
  });

  it("has no label for a question that does not exist", () => {
    const real = new Set<string>();
    for (const { id: area } of ACT_PRACTICE_AREAS) {
      const at = new Map<string, number>();
      for (const q of actPracticePool(area)) {
        const id = actQuestionKey(q.id)
          .replace(/^(?:en|rd|sc)-/, "")
          .replace(/^act2-[a-z0-9]+-/, "");
        const group = id.replace(/-[^-]*$/, "");
        at.set(group, (at.get(group) ?? -1) + 1);
        real.add(`${area}:${id}`).add(`${area}:${group}:${at.get(group)}`);
      }
    }
    expect(actDifficultyKeys().filter((key) => !real.has(key))).toEqual([]);
    expect(math2DifficultyIds().filter((id) => !real.has(`math2:m2-${id}`))).toEqual([]);
  });
});

describe("AP question bank", () => {
  it.each([...AP_READY_SUBJECTS])("%s: has questions in units, each listed once", async (slug) => {
    const items = await loadApBank(slug);
    expect(items.length).toBeGreaterThanOrEqual(60);
    expect(new Set(items.map((i) => i.key)).size).toBe(items.length);
    expect(items.every((i) => !i.key.startsWith("ap-unit-"))).toBe(true);
    expect(new Set(items.map((i) => i.topic)).size).toBeGreaterThan(1);
    for (const { question: q } of items) {
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(q.choices[q.answer], q.id).toBeTruthy();
    }
  });
});

describe("filters and saved results", () => {
  beforeEach(() => localStorage.clear());

  it("filters by topic, result, saved and search", async () => {
    const items = await loadActBank("biology");
    const [a, b] = items as [(typeof items)[0], (typeof items)[0]];
    const record = { saved: [b.key], results: { [a.key]: false, [b.key]: true } };
    const keys = (status: "missed" | "correct" | "saved") =>
      filterBank(items, { ...all, status }, record).map((i) => i.key);
    expect(keys("missed")).toEqual([a.key]);
    expect(keys("correct")).toEqual([b.key]);
    expect(keys("saved")).toEqual([b.key]);
    expect(filterBank(items, { ...all, status: "new" }, record).length).toBe(items.length - 2);
    const topic = filterBank(items, { ...all, topic: a.topic }, record);
    expect(topic.every((i) => i.topic === a.topic)).toBe(true);
    expect(filterBank(items, { ...all, query: "MITOCHONDRI" }, record).length).toBeGreaterThan(0);
  });

  it("keeps each subject apart and survives broken storage", () => {
    writeBankRecord("act", "biology", { saved: ["x"], results: { x: true } });
    writeBankRecord("ap", "biology", { saved: ["y"], results: {} });
    expect(readBankRecord("act", "biology")).toEqual({ saved: ["x"], results: { x: true } });
    expect(readBankRecord("ap", "biology").saved).toEqual(["y"]);
    localStorage.setItem("preplira:track-bank", "not json");
    expect(readBankRecord("act", "biology")).toEqual(none);
  });
});
