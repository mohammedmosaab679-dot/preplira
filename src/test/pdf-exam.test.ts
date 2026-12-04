import { describe, expect, it } from "vitest";
import {
  createPdfExam,
  mergePdfParts,
  nextRainQuestion,
  normalizePdfPart,
  pdfSetSection,
  rainLevel,
} from "@/lib/pdf-exam";
import { advanceExam, isValidExam } from "@/lib/exam-engine";
import { isCorrect } from "@/lib/exam-bank";

const rw = (n: number, module: 1 | 2 | null, skill: string, extra: object = {}) => ({
  section: "rw",
  module,
  number: n,
  skill,
  difficulty: "standard",
  passage: `Passage ${module}-${n} about a study of river otters and their dens.`,
  prompt: `Question ${module}-${n}: which choice completes the text?`,
  choices: ["A. one", "B) two", "three", "four"],
  answer: null,
  answerFromKey: false,
  explanation: "Because.",
  ...extra,
});
const math = (n: number, module: 1 | 2 | null, difficulty: string, extra: object = {}) => ({
  section: "math",
  module,
  number: n,
  skill: "Linear functions",
  difficulty,
  passage: "",
  prompt: `Math ${module}-${n}: what is x?`,
  choices: [],
  answer: "3/4",
  answerFromKey: true,
  explanation: "Solve.",
  ...extra,
});

describe("PDF to exam", () => {
  it("keeps only well-formed questions and strips choice letters", () => {
    const part = normalizePdfPart({
      questions: [
        rw(1, 1, "Words in Context", { answer: "B" }),
        { section: "rw", prompt: "No choices", choices: ["a", "b"] },
        { section: "science", prompt: "Wrong section", choices: [] },
        math(1, 1, "standard", { table: { title: "T", columns: ["x", "y"], rows: [["1", "2"]] } }),
      ],
      answerKey: [
        { number: 2, answer: "C" },
        { number: "x", answer: "A" },
      ],
    });
    expect(part.questions).toHaveLength(2);
    expect(part.questions[0]!.choices.slice(0, 2)).toEqual(["one", "two"]);
    expect(part.questions[1]!.figure).toMatchObject({ kind: "table", columns: ["x", "y"] });
    expect(part.answerKey).toEqual([{ section: null, module: null, number: 2, answer: "C" }]);
    expect(normalizePdfPart("nonsense")).toEqual({ questions: [], answerKey: [] });
  });

  it("merges parts, carries the module forward and applies a separate answer key", () => {
    const first = normalizePdfPart({
      questions: [
        rw(1, 1, "Transitions"),
        rw(2, null, "Words in Context"),
        rw(1, 2, "Boundaries", { answer: "D", answerFromKey: false }),
      ],
    });
    const repeat = normalizePdfPart({ questions: [rw(1, 2, "Boundaries")] });
    const key = normalizePdfPart({
      answerKey: [
        { section: "rw", module: 1, number: 1, answer: "A" },
        { section: "rw", module: 1, number: 2, answer: "(C)" },
      ],
    });
    const set = mergePdfParts([first, repeat, key], "My test", "abc");
    expect(set.questions.map((q) => q.answer)).toEqual(["0", "2", "3"]);
    expect(set.questions[1]!.source).toBe("My test · Module 1 · Question 2");
    expect([set.keyed, set.solved, set.dropped]).toEqual([2, 1, 0]);
    expect(set.questions[2]!.explanation).toMatch(/worked out by AI/);
    expect(set.labelledModules).toBe(true);
  });

  it("drops questions it cannot grade and accepts equivalent grid-in answers", () => {
    const set = mergePdfParts(
      [normalizePdfPart({ questions: [math(1, 1, "standard"), rw(1, 1, "Inferences")] })],
      "T",
      "x",
    );
    expect(set.dropped).toBe(1);
    expect(isCorrect(set.questions[0]!, ".75")).toBe(true);
  });

  it("lays unlabelled questions out by SAT rules with proportional timing", () => {
    const questions = [
      rw(1, null, "Rhetorical Synthesis", { answer: "A" }),
      rw(2, null, "Words in Context", { answer: "A" }),
      rw(3, null, "Transitions", { answer: "A" }),
      rw(4, null, "Boundaries", { answer: "A" }),
      math(1, null, "advanced"),
      math(2, null, "foundation"),
      math(3, null, "standard"),
      math(4, null, "foundation"),
    ];
    const set = mergePdfParts([normalizePdfPart({ questions })], "Set", "s");
    expect(set.labelledModules).toBe(false);
    const exam = createPdfExam(set, 1_000_000)!;
    expect(exam.mode).toBe("full");
    expect(exam.modules[0]!.map((q) => q.skill)).toEqual([
      "Words in Context",
      "Rhetorical Synthesis",
    ]);
    expect(exam.modules[1]!.map((q) => q.skill)).toEqual(["Boundaries", "Transitions"]);
    expect(exam.modules[3]!.map((q) => q.difficulty)).toEqual(["foundation", "advanced"]);
    expect(exam.stageSeconds).toMatchObject({ 0: 142, 1: 142, 2: 600, 3: 191, 4: 191 });
    expect(exam.deadline).toBe(1_000_000 + 142_000);
    expect(isValidExam(exam)).toBe(true);
    const next = advanceExam(exam, 2_000_000);
    expect(next.modules[1]).toEqual(exam.modules[1]);
    expect(next.deadline).toBe(2_000_000 + 142_000);
  });

  it("keeps a labelled PDF's own modules and order, capped at official sizes", () => {
    const questions = [
      ...Array.from({ length: 30 }, (_, i) => math(i + 1, 1, "advanced")),
      ...Array.from({ length: 3 }, (_, i) => math(i + 1, 2, "foundation")),
    ];
    const exam = createPdfExam(mergePdfParts([normalizePdfPart({ questions })], "M", "m"))!;
    expect(exam.mode).toBe("math");
    expect(exam.stage).toBe(3);
    expect(exam.modules[3]).toHaveLength(22);
    expect(exam.modules[4]).toHaveLength(3);
    expect(advanceExam(advanceExam(exam)).stage).toBe(5);
  });

  it("makes English-only and Math-only exams from a full PDF", () => {
    const set = mergePdfParts(
      [
        normalizePdfPart({
          questions: [
            rw(1, 1, "Transitions", { answer: "A" }),
            rw(1, 2, "Boundaries", { answer: "B" }),
            math(1, 1, "standard"),
            math(1, 2, "advanced"),
          ],
        }),
      ],
      "Practice 4",
      "p",
    );
    expect(pdfSetSection(set, "both")).toBe(set);
    const english = createPdfExam(pdfSetSection(set, "rw"))!;
    expect(english.mode).toBe("rw");
    expect(english.privatePaper).toBe("Practice 4 · Reading and Writing");
    expect(Object.keys(english.modules)).toEqual(["0", "1"]);
    expect(advanceExam(advanceExam(english)).stage).toBe(5);
    const maths = createPdfExam(pdfSetSection(set, "math"))!;
    expect([maths.mode, maths.stage, maths.privatePaper]).toEqual(["math", 3, "Practice 4 · Math"]);
    expect(pdfSetSection(set, "math").questions.every((q) => q.section === "math")).toBe(true);
  });

  it("needs two questions in a section to make modules", () => {
    const set = mergePdfParts(
      [normalizePdfPart({ questions: [math(1, null, "standard")] })],
      "",
      "z",
    );
    expect(createPdfExam(set)).toBeNull();
  });

  it("runs Question Rain by streak, varying skill and section", () => {
    expect([0, 2, 3, 5, 6].map(rainLevel)).toEqual([
      "foundation",
      "foundation",
      "standard",
      "standard",
      "advanced",
    ]);
    const set = mergePdfParts(
      [
        normalizePdfPart({
          questions: [
            rw(1, 1, "Boundaries", { answer: "A", difficulty: "foundation" }),
            rw(2, 1, "Boundaries", { answer: "A", difficulty: "foundation" }),
            math(1, 1, "foundation"),
            math(2, 1, "advanced"),
          ],
        }),
      ],
      "R",
      "r",
    );
    const [a, b, c, d] = set.questions;
    const used = new Set<string>([a!.id]);
    expect(nextRainQuestion(set.questions, used, 1, a)).toBe(c);
    expect(nextRainQuestion(set.questions, new Set([a!.id, c!.id]), 6, c)).toBe(d);
    expect(
      nextRainQuestion(set.questions, new Set([a!.id, b!.id, c!.id, d!.id]), 0),
    ).toBeUndefined();
  });
});
