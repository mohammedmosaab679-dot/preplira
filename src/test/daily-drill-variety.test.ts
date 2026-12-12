import { describe, expect, it } from "vitest";
import { buildDailyDrill } from "@/lib/training";
import { mathShapeKey } from "@/lib/math-shapes";

describe("daily training", () => {
  it("keeps a Reading and Writing topic in English", () => {
    const drill = buildDailyDrill([], "2026-12-12", "Inferences", 5);
    expect(new Set(drill.questions.map((q) => q.section))).toEqual(new Set(["rw"]));
    expect(drill.questions).toHaveLength(5);
  });
  it("never repeats a Math structure within one session", () => {
    for (const [focus, day] of [
      ["Auto", "2026-12-13"],
      ["Algebra", "2026-12-14"],
      ["Advanced Math", "2026-12-15"],
    ] as const) {
      const shapes = buildDailyDrill([], day, focus, 8)
        .questions.filter((q) => q.section === "math")
        .map(mathShapeKey);
      expect(new Set(shapes).size).toBe(shapes.length);
    }
  });
}, 120000);

describe("daily training templates", () => {
  it("does not serve several questions from one template in a session", () => {
    for (const [focus, day] of [
      ["Standard English", "2026-12-16"],
      ["Auto", "2026-12-17"],
      ["Words in Context", "2026-12-18"],
    ] as const) {
      const families = buildDailyDrill([], day, focus, 5).questions.map((q) =>
        q.id.replace(/-\d+$/, ""),
      );
      expect(new Set(families).size, `${focus}: ${families.join(" ")}`).toBe(families.length);
    }
  });
});

describe("practice wording", () => {
  it("completes every subject–verb agreement sentence in practice", async () => {
    const { practiceWording } = await import("@/lib/practice-wording");
    const { ALL_EXAM_QUESTIONS } = await import("@/lib/exam-bank");
    const rows = ALL_EXAM_QUESTIONS.filter((q) => /^rw-agreement-\d+$/.test(q.id));
    expect(rows.length).toBeGreaterThanOrEqual(16);
    for (const row of rows) {
      const fixed = practiceWording(row);
      expect(fixed.passage, row.id).toMatch(/___ [^_]{12,}\.$/);
      expect(fixed.passage, row.id).toContain(row.passage.split(" ___ ")[0]!);
    }
  });
});

describe("practice explanations", () => {
  it("explain which word controls each agreement verb", async () => {
    const { practiceWording } = await import("@/lib/practice-wording");
    const { ALL_EXAM_QUESTIONS } = await import("@/lib/exam-bank");
    for (const row of ALL_EXAM_QUESTIONS.filter((q) => /^rw-agreement-\d+$/.test(q.id))) {
      const fixed = practiceWording(row);
      expect(fixed.explanation, row.id).toContain("controls the verb");
      expect(fixed.explanation, row.id).toContain(row.choices[1]!);
      expect(fixed.explanation.length, row.id).toBeGreaterThan(150);
    }
  });
});

describe("practice distractors and evidence", () => {
  it("replaces the defensible tasting-menu distractor in practice only", async () => {
    const { practiceWording } = await import("@/lib/practice-wording");
    const { ALL_EXAM_QUESTIONS } = await import("@/lib/exam-bank");
    const row = ALL_EXAM_QUESTIONS.find((q) => q.id === "rw-q-f195dfce")!;
    const fixed = practiceWording(row);
    expect(row.choices[0]).toContain("with its slow-roasted moles");
    expect(fixed.choices[0]).not.toContain("with its");
    expect(fixed.choices[1]).toBe(row.choices[1]);
    expect(fixed.answer).toBe(row.answer);
  });
});

describe("practice sentences", () => {
  it("never repeat the word that follows the blank", async () => {
    const { subjectPracticeBank } = await import("@/lib/practice-bank");
    const word = /([A-Za-z’'-]+)\W*$/;
    for (const q of subjectPracticeBank("rw").questions) {
      const i = q.passage.indexOf("___");
      if (i < 0) continue;
      const lastKey = word.exec(q.choices[Number(q.answer)]!)?.[1]?.toLowerCase();
      const next = /^\s*([A-Za-z’'-]+)/.exec(q.passage.slice(i + 3))?.[1]?.toLowerCase();
      expect(lastKey && lastKey === next, q.id).toBeFalsy();
    }
  }, 120000);
});
