import { describe, it, expect } from "vitest";
import { V22_ENGLISH } from "@/lib/v22-english";

const TYPE_PATTERN =
  /-(words|structure|cross-text|central|evidence-text|evidence-data|inference|boundaries|form|transition|synthesis)-\d+$/;

const WORD_RANGES: Record<string, [number, number]> = {
  structure: [90, 150],
  "cross-text": [90, 150],
  central: [90, 150],
  "evidence-text": [90, 150],
  inference: [90, 150],
  boundaries: [35, 90],
  form: [35, 90],
  transition: [35, 90],
  synthesis: [50, 120],
  words: [40, 90],
};

const BLANK_TYPES = new Set(["boundaries", "form", "transition", "words"]);

function typeOf(id: string): string | undefined {
  return id.match(TYPE_PATTERN)?.[1];
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

describe("V22_ENGLISH", () => {
  it("every item is a 4-choice question with a valid answer key", () => {
    for (const q of V22_ENGLISH) {
      expect(q.input, q.id).toBe("choice");
      expect(q.choices, q.id).toHaveLength(4);
      const trimmed = q.choices.map((c) => c.trim());
      expect(new Set(trimmed).size, q.id).toBe(4);
      expect(["0", "1", "2", "3"], q.id).toContain(q.answer);
    }
  });

  it("passage word counts match the range for each type", () => {
    for (const q of V22_ENGLISH) {
      const type = typeOf(q.id);
      expect(type, `unknown type in id ${q.id}`).toBeDefined();
      const [min, max] = WORD_RANGES[type!] ?? [0, Infinity];
      const count = wordCount(q.passage);
      expect(count, `${q.id} has ${count} words`).toBeGreaterThanOrEqual(min);
      expect(count, `${q.id} has ${count} words`).toBeLessThanOrEqual(max);
    }
  });

  it("passages contain no placeholder text or doubled spaces", () => {
    for (const q of V22_ENGLISH) {
      expect(q.passage, q.id).not.toContain("undefined");
      expect(q.passage, q.id).not.toContain("TODO");
      expect(q.passage, q.id).not.toMatch(/ {2}/);
    }
  });

  it("blank items contain exactly one blank marker", () => {
    for (const q of V22_ENGLISH) {
      const type = typeOf(q.id);
      if (!type || !BLANK_TYPES.has(type)) continue;
      const occurrences = q.passage.split("___").length - 1;
      expect(occurrences, q.id).toBe(1);
    }
  });

  it("no two items share the same first 60 passage characters", () => {
    const seen = new Map<string, string>();
    for (const q of V22_ENGLISH) {
      // Synthesis items share the real SAT opening line, so compare what follows it.
      const key = (
        q.id.includes("-synthesis-") ? q.passage.split("\n").slice(1).join("\n") : q.passage
      ).slice(0, 60);
      expect(seen.has(key), `${q.id} repeats the opening of ${seen.get(key)}`).toBe(false);
      seen.set(key, q.id);
    }
  });

  it("the correct choice is the longest in at most 40% of items", () => {
    if (V22_ENGLISH.length < 10) return;
    let longest = 0;
    for (const q of V22_ENGLISH) {
      const correct = (q.choices[Number(q.answer)] ?? "").length;
      const others = q.choices.filter((_, i) => i !== Number(q.answer));
      if (others.every((c) => correct > c.length)) longest++;
    }
    expect(longest / V22_ENGLISH.length).toBeLessThanOrEqual(0.4);
  });

  it("every explanation has at least 15 words", () => {
    for (const q of V22_ENGLISH) {
      expect(wordCount(q.explanation), q.id).toBeGreaterThanOrEqual(15);
    }
  });

  it("logs the item count per type", () => {
    const counts: Record<string, number> = {};
    for (const q of V22_ENGLISH) {
      const type = typeOf(q.id) ?? "unknown";
      counts[type] = (counts[type] ?? 0) + 1;
    }
    console.log(`V22_ENGLISH total: ${V22_ENGLISH.length}`, counts);
    expect(V22_ENGLISH.length).toBe(Object.values(counts).reduce((sum, n) => sum + n, 0));
  });
  it("the word before a blank is not repeated by every choice", () => {
    for (const q of V22_ENGLISH) {
      const m = /(\S+) ___/.exec(q.passage);
      if (!m) continue;
      const word = m[1]!.replace(/[’'".,;:—]+$/, "");
      const all = q.choices.every((c) =>
        new RegExp(`^${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z])`).test(c),
      );
      expect(all, `${q.id} repeats "${word}" before the blank`).toBe(false);
    }
  });
});

describe("v22 fixes of shared items", () => {
  it("each fix finds its item and changes it", async () => {
    const { englishFixV22 } = await import("@/lib/v22-english");
    const { V8_LANGUAGE } = await import("@/lib/v8-language");
    const { V10_LANGUAGE } = await import("@/lib/v10-language");
    const { V14_LANGUAGE } = await import("@/lib/v14-language");
    const { V10_DATA } = await import("@/lib/v10-reading");
    const pool = [...V8_LANGUAGE, ...V10_LANGUAGE, ...V14_LANGUAGE, ...V10_DATA];
    for (const id of [
      "v8-language-words-6",
      "v10-language-words-74",
      "v14-language-words-52",
      "v10-data-evidence-data-5",
    ]) {
      const q = pool.find((item) => item.id === id);
      expect(q, id).toBeDefined();
      const fixed = englishFixV22({ ...q!, id: `realism-v22-0-0-pick-${id}` });
      expect(fixed.choices, id).not.toEqual(q!.choices);
      expect(new Set(fixed.choices).size, id).toBe(4);
      expect(fixed.choices[Number(fixed.answer)], id).toBe(
        q!.choices[Number(q!.answer)] === "contrived" ? "plotted" : q!.choices[Number(q!.answer)],
      );
    }
  });
});
