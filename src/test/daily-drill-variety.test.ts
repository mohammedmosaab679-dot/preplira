import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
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
  it("preserves every fixed item's key and four distinct choices for plain and bank ids", async () => {
    const { DISTRACTOR_FIXES, practiceWording } = await import("@/lib/practice-wording");
    const { ALL_EXAM_QUESTIONS } = await import("@/lib/exam-bank");
    const { subjectPracticeBank } = await import("@/lib/practice-bank");
    // Correct-answer snapshots from the reviewed sample; no ignored report fixture is required.
    const expectedKeys: Record<string, [string, string]> = {
      "reviewed-rw-baronetage": [
        "1",
        "He uses the register to reassure himself about his social standing when his household finances give him reason to worry.",
      ],
      "reviewed-rw-focus-school-maps": [
        "2",
        "The public map and the internal map could coexist because the public document communicated a general rule that clerks applied with exceptions.",
      ],
      "rw-q-f195dfce": ["1", "and the slow-roasted moles of Oaxaca, Mexico."],
      "rw-study-notes-3-2": ["3", "Tray A received blue light, while Tray B received white light."],
      "rw-study-notes-12-4": [
        "2",
        "In this study, The North station recorded a higher average wind speed in meters per second than The South station, with values of 8 and 5, respectively.",
      ],
      "rw-study-notes-22-2": [
        "2",
        "Map A used circles to mark busy stations, while Map B used bars to mark busy stations.",
      ],
      "rw-study-notes-31-4": [
        "1",
        "In this study, Sign A recorded a higher number of riders who identified the correct route than Sign B, with values of 49 and 42, respectively.",
      ],
      "extended-rw-long-paired-market-ledgers": [
        "1",
        "The first author treats the additional records as evidence of a change in trade, while the second questions whether a change in recordkeeping inflated the count.",
      ],
      "rw-vocabulary-interweave": ["2", "interweave"],
      "fresh-rw-rev-m2-0-f5001-1": ["3", "obscure"],
      "dyn-rw-0-f466-m2-3-r12": ["2", "seminal"],
      "dyn-rw-1-f450-m2-4-r12-literary-reviewed": [
        "1",
        "Darcy’s account resembles parts of Wickham’s own story closely enough to unsettle Elizabeth, even though accepting it would overturn her favorable opinion of Wickham.",
      ],
      "fresh-rw-rev-m2-4-f5023-26": [
        "2",
        "Using the same method, the Roadway Research group recorded 30 cases at the westbound shoulder but only 18 at the eastbound shoulder.",
      ],
      "dyn-rw-4-f380-m2-24-r12": [
        "2",
        "The outer reef had 27 logged observations, 7 more than the 20 at the inner reef.",
      ],
      "fresh-rw-long-rev-f5045-8": [
        "3",
        "By acknowledging that the difference between the sites may be real while arguing that a single season of data cannot establish that long-standing conditions at the outer reef caused it",
      ],
      "fresh-rw-long-rev-f5191-12": [
        "3",
        "It suggests that Teodor hopes to change the director's mind by drawing attention to the brass telescope's history rather than by arguing openly.",
      ],
      "fresh-rw-rev-m2-4-f5029-24": [
        "1",
        "Using the same method, the Reef Watch crew recorded 42 cases at the outer reef but only 34 at the inner reef.",
      ],
      "dyn-rw-4-f440-m2-24-r12": [
        "3",
        "The creek orchard had 42 logged observations, 9 more than the 33 at the hill orchard.",
      ],
      "fresh-rw-long-rev-f5105-10": [
        "0",
        "It recounts a discovery, explains why that discovery matters, acknowledges the limits of the evidence, and notes how the discovery has nonetheless changed later work.",
      ],
      "fresh-rw-long-rev-f5051-14": [
        "0",
        "Over the same 40-week period and using the same procedure, the coastal flat accounted for 35 percent of the notable cases, while the ridge crest accounted for only 14 percent.",
      ],
      "fresh-rw-rev-m2-4-f5089-26": [
        "3",
        "Using the same method, the Coastal Aquaculture lab recorded 22 cases at the offshore farm but only 16 at the inshore farm.",
      ],
      "fresh-rw-long-rev-f5073-4": [
        "0",
        "It qualifies the significance of the discovery by explaining several reasons the notebook cannot be treated as fully reliable evidence.",
      ],
      "fresh-rw-long-rev-f5019-8": [
        "1",
        "the difference between the two sites is real and substantial, even though the conditions responsible for it have not yet been identified.",
      ],
      "fresh-rw-long-rev-f5165-12": [
        "2",
        "It describes a recurring problem, explains a response to it, weighs that response's benefit against its cost, and closes with a plan to reduce the cost.",
      ],
      "fresh-rw-rev-m2-4-f5003-24": [
        "0",
        "Using the same method, the Street Music collective recorded 45 cases at the harbor station but only 36 at the central station.",
      ],
      "dyn-rw-4-f414-m2-24-r12": [
        "2",
        "The offshore farm had 66 logged observations, 12 more than the 54 at the inshore farm.",
      ],
      "fresh-rw-long-rev-f5133-6": [
        "0",
        "It identifies a drawback of the sampling approach whose benefit was described in the sentence before it, explaining why one figure may be too low.",
      ],
    };
    for (const [id, fix] of Object.entries(DISTRACTOR_FIXES)) {
      const source =
        ALL_EXAM_QUESTIONS.find((q) => q.id === id) ??
        subjectPracticeBank("rw").byId.get(`bank-v1-rw-${id}`) ??
        subjectPracticeBank("rw").byId.get(id);
      expect(source, id).toBeDefined();
      expect(expectedKeys[id], id).toBeDefined();
      const [answer, correct] = expectedKeys[id]!;
      expect(source!.answer, id).toBe(answer);
      const key = Number(answer);
      expect(source!.choices[key], id).toBe(correct);
      expect(Object.keys(fix.choices), id).not.toContain(String(key));
      const catalog = subjectPracticeBank("rw").byId;
      const stored = catalog.get(`bank-v1-rw-${id}`) ?? catalog.get(id);
      expect(stored, id).toBeDefined();
      // Reviewed additions receive the same display-time wording pass as the Question Bank page.
      const served = practiceWording(stored!);
      expect(served.answer, id).toBe(source!.answer);
      expect(served.choices[key], id).toBe(source!.choices[key]);
      for (const [index, text] of Object.entries(fix.choices)) {
        expect(served.choices[Number(index)], id).toBe(text);
      }
      for (const variant of [id, `bank-v1-rw-${id}`]) {
        const original: ExamQuestion = {
          ...source!,
          id: variant,
          choices: [...source!.choices],
        };
        const before = structuredClone(original);
        const fixed = practiceWording(original);
        expect(fixed.choices, variant).toHaveLength(4);
        expect(new Set(fixed.choices).size, variant).toBe(4);
        expect(fixed.answer, variant).toBe(before.answer);
        expect(fixed.choices[key], variant).toBe(before.choices[key]);
        for (const [index, text] of Object.entries(fix.choices)) {
          expect(fixed.choices[Number(index)], variant).toBe(text);
        }
        expect(fixed, variant).not.toBe(original);
        expect(original, variant).toEqual(before);
        expect(practiceWording(original), variant).toBe(fixed);
        expect(practiceWording(fixed), variant).toBe(fixed);
      }
    }
  });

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
