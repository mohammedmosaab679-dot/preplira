import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GeometryDiagram } from "@/components/GeometryDiagram";
import { cleanNumericAnswer, isCorrect, type ExamQuestion } from "@/lib/exam-bank";
import { HARD_MATH_PACKET } from "@/lib/exact-math-packet";
import { gradeCreditExam } from "@/lib/exam-credits";
import {
  advanceExam,
  createAdaptiveExam,
  createFreeExam,
  examQuestions,
  resumeWithPacketText,
  type ExamState,
} from "@/lib/exam-engine";

function finishModules(start: ExamState, correct: boolean) {
  let exam = start;
  while (exam.stage < 4) {
    const answers = { ...exam.answers };
    if (correct) for (const q of exam.modules[exam.stage] ?? []) answers[q.id] = q.answer;
    exam = advanceExam({ ...exam, answers }, 1);
  }
  return exam;
}
const fullTest = (paper: number) =>
  examQuestions(finishModules(createFreeExam("full", paper, 1), false));
const dynamic = (questions: ExamQuestion[]) => questions.filter((q) => q.id.startsWith("dyn-"));
const generated = (questions: ExamQuestion[]) =>
  questions.filter((q) => /^(dyn-|rw-rotation-|math-family-rotation-)/.test(q.id));
const mathKey = (q: ExamQuestion) => /^dyn-math-(.+-s[01])-f/.exec(q.id)?.[1];
const family = (q: ExamQuestion) => /^dyn-math-(.+)-s[01]-f/.exec(q.id)?.[1];
const papers = Array.from({ length: 200 }, (_, i) => 301 + i);

describe("Practice Tests 301 to 500", { timeout: 60000 }, () => {
  const tests = papers.map(fullTest);

  it("builds complete tests with valid, unique questions", () => {
    for (const questions of tests) {
      expect(questions).toHaveLength(98);
      expect(new Set(questions.map((q) => q.id)).size).toBe(98);
      expect(new Set(questions.map((q) => `${q.passage}|${q.prompt}`)).size).toBe(98);
      expect(generated(questions)).toHaveLength(98);
      for (const q of generated(questions)) {
        expect(q.explanation.length).toBeGreaterThan(5);
        expect(q.prompt).not.toMatch(/undefined|NaN|Infinity/);
        expect(q.passage).not.toMatch(/undefined|NaN|Infinity/);
        expect(isCorrect(q, q.answer)).toBe(true);
        if (
          !q.artwork &&
          !q.id.includes("-packet-") &&
          /(?<![A-Za-z])xy(?![A-Za-z]|-plane)/.test(q.prompt)
        ) {
          expect(q.prompt).toMatch(/(?<![A-Za-z])x [+−]/);
        }
        if (q.input === "choice") {
          expect(q.choices).toHaveLength(4);
          expect(new Set(q.choices.map((choice) => choice.trim())).size).toBe(4);
          expect(q.choices.join(" ")).not.toMatch(/undefined|NaN|Infinity/);
          expect(Number(q.answer)).toBeLessThan(4);
        } else {
          expect(cleanNumericAnswer(q.answer)).not.toBe("");
        }
      }
    }
  });

  it("never repeats a Math family in a test or a Math pattern on the next test", () => {
    tests.forEach((questions, index) => {
      const families = dynamic(questions).map(family).filter(Boolean);
      expect(new Set(families).size).toBe(families.length);
      const next = new Set(
        dynamic(tests[index + 1] ?? [])
          .map(mathKey)
          .filter(Boolean),
      );
      for (const key of dynamic(questions).map(mathKey).filter(Boolean)) {
        expect(next.has(key)).toBe(false);
      }
    });
  });

  it("keeps a realistic answer format and Math domain mix in every module", () => {
    for (const paper of papers) {
      const exam = finishModules(createFreeExam("full", paper, 1), false);
      for (const stage of [3, 4]) {
        const module = exam.modules[stage]!;
        const typed = module.filter((q) => q.input === "number").length;
        expect(typed).toBeGreaterThanOrEqual(4);
        expect(typed).toBeLessThanOrEqual(7);
        const skills = new Set(module.map((q) => q.skill));
        expect(skills.size).toBe(4);
        for (const skill of skills) {
          expect(module.filter((q) => q.skill === skill).length).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });

  it("includes literary passages, graphs and drawn figures in every test", () => {
    tests.forEach((questions) => {
      const english = questions.filter((q) => q.section === "rw");
      const math = questions.filter((q) => q.section === "math");
      expect(
        english.filter((q) => /^(It was |In this poem|In this scene)/.test(q.passage)),
      ).not.toHaveLength(0);
      expect(english.filter((q) => q.figure?.kind === "bars")).toHaveLength(2);
      expect(math.filter((q) => q.figure).length).toBeGreaterThanOrEqual(2);
      for (const q of questions.filter((item) => item.figure)) {
        const html = renderToStaticMarkup(createElement(GeometryDiagram, { question: q }));
        expect(html).toContain("<svg");
        expect(html).not.toMatch(/undefined|NaN/);
      }
    });
  });

  it("gives generated questions different wording and numbers across all 200 tests", () => {
    const generated = tests
      .flatMap(dynamic)
      .filter((q) => !q.id.includes("-packet-") && !q.id.endsWith("-reviewed"));
    const distinct = new Set(generated.map((q) => `${q.passage}|${q.prompt}`));
    expect(distinct.size / generated.length).toBeGreaterThan(0.97);
  });

  it("avoids repeats on consecutive tests and reuses only reviewed questions from earlier forms", () => {
    const key = (q: ExamQuestion) => `${q.passage}|${q.prompt}`;
    const earlier = new Set([1, 2, 150, 299, 300].flatMap(fullTest).map(key));
    tests.forEach((questions, index) => {
      const next = new Set((tests[index + 1] ?? []).map(key));
      for (const q of questions) {
        expect(next.has(key(q))).toBe(false);
        if (!q.id.includes("-packet-") && !q.id.endsWith("-reviewed"))
          expect(earlier.has(key(q))).toBe(false);
      }
    });
  });

  it("keeps earlier numbered tests on their published content", () => {
    expect(dynamic(fullTest(300))).toHaveLength(0);
    expect(fullTest(301).map((q) => q.id)).toEqual(fullTest(301).map((q) => q.id));
  });
});

describe("Adaptive Tests 101 to 200", { timeout: 60000 }, () => {
  it("routes Module 2 by performance and stays separate from free tests", () => {
    for (const paper of [101, 150, 200]) {
      const low = finishModules(createAdaptiveExam("full", paper, 1), false);
      const high = finishModules(createAdaptiveExam("full", paper, 1), true);
      expect(examQuestions(low)).toHaveLength(98);
      expect(generated(examQuestions(high))).toHaveLength(98);
      expect(generated(examQuestions(low))).toHaveLength(98);
      expect(high.modules[4]!.map((q) => q.id)).not.toEqual(low.modules[4]!.map((q) => q.id));
    }
    const free = new Set(fullTest(301).map((q) => q.id));
    const adaptive = examQuestions(finishModules(createAdaptiveExam("full", 101, 1), false));
    expect(dynamic(adaptive).some((q) => free.has(q.id))).toBe(false);
  });

  it("makes the hard Math route clearly harder than the standard route", () => {
    const hardCount = (exam: ExamState) =>
      exam.modules[4]!.filter((q) => q.difficulty === "advanced").length;
    const low = finishModules(createAdaptiveExam("full", 120, 1), false);
    const high = finishModules(createAdaptiveExam("full", 120, 1), true);
    expect(hardCount(high)).toBeGreaterThanOrEqual(6);
    expect(hardCount(high)).toBeGreaterThan(hardCount(low));
    expect(hardCount(finishModules(createFreeExam("full", 320, 1), false))).toBeGreaterThanOrEqual(
      6,
    );
  });

  it("keeps Adaptive Test 100 on its published content", () => {
    expect(
      dynamic(examQuestions(finishModules(createAdaptiveExam("full", 100, 1), true))),
    ).toHaveLength(0);
  });
});

it("adds exactly two original packet questions to every free Math Module 2", () => {
  for (const [mode, maximum] of [
    ["full", 500],
    ["math", 150],
  ] as const) {
    for (let paper = 1; paper <= maximum; paper++) {
      const exam = finishModules(createFreeExam(mode, paper, 1), false);
      expect(exam.modules[3]!.some((q) => q.id.includes("-packet-"))).toBe(false);
      const questions = exam.modules[4]!.filter((q) => q.id.includes("-packet-"));
      expect(questions).toHaveLength(2);
      expect(
        questions.every(
          (q) =>
            !q.artwork &&
            q.prompt.includes("?") &&
            (q.input === "number" || q.choices.every((choice, index) => choice !== "ABCD"[index])),
        ),
      ).toBe(true);
    }
  }
});

it("can resume and grade an attempt saved with a packet screenshot", () => {
  const exam = finishModules(createFreeExam("math", 1, 1), false);
  const module = exam.modules[4]!;
  const packet = module.find((q) => q.id.includes("-packet-"))!;
  const saved = {
    ...exam,
    answers: { [packet.id]: packet.answer },
    modules: {
      ...exam.modules,
      4: module.map((q) =>
        q === packet ? { ...q, artwork: "/math-packet/question-1.webp", prompt: "See image." } : q,
      ),
    },
  };
  const resumed = resumeWithPacketText(saved)!;
  expect(resumed.modules[4]!.find((q) => q.id === packet.id)).toEqual(packet);
  expect(resumed.answers).toEqual(saved.answers);
  expect(
    gradeCreditExam({
      adaptive: false,
      mode: "math",
      seed: resumed.seed,
      answers: resumed.answers,
      questionIds: examQuestions(resumed).map((q) => q.id),
    }).correct,
  ).toBe(1);
});

it("uses only original hard Math challenge questions in the public build", () => {
  expect(HARD_MATH_PACKET.length).toBeGreaterThanOrEqual(190);
  expect(new Set(HARD_MATH_PACKET.map((item) => item.prompt)).size).toBe(HARD_MATH_PACKET.length);
  const skills = (skill: string) => HARD_MATH_PACKET.filter((q) => q.skill === skill).length;
  expect(skills("Advanced Math") / HARD_MATH_PACKET.length).toBeGreaterThan(0.55);
  expect(skills("Geometry and Trigonometry")).toBeGreaterThan(30);
  expect(skills("Problem-Solving and Data Analysis")).toBeGreaterThan(15);
  const typed = HARD_MATH_PACKET.filter((q) => q.input === "number").length;
  expect(typed / HARD_MATH_PACKET.length).toBeGreaterThan(0.25);
  for (const item of HARD_MATH_PACKET) {
    expect(item.id).toMatch(/^original-hard-math-\d+$/);
    expect(item.source).toBeUndefined();
    expect(item.artwork).toBeUndefined();
    expect(`${item.prompt} ${item.choices.join(" ")}`).not.toMatch(/undefined|NaN|Infinity/);
    expect(item.choices).toHaveLength(item.input === "choice" ? 4 : 0);
    if (item.input === "choice") expect(new Set(item.choices).size).toBe(4);
    else expect(cleanNumericAnswer(item.answer)).not.toBe("");
    expect(isCorrect(item, item.answer)).toBe(true);
  }
});

it("reserves adaptive packet questions for the 20 out of 22 practice target", () => {
  for (const paper of [1, 100, 101, 200]) {
    const base = createAdaptiveExam("math", paper, 1);
    for (const correct of [17, 18, 19, 20, 21, 22]) {
      const answers = Object.fromEntries(
        base.modules[3]!.slice(0, correct).map((q) => [q.id, q.answer]),
      );
      const next = advanceExam({ ...base, answers }, 1);
      const packet = next.modules[4]!.filter((q) => q.id.includes("-packet-"));
      expect(packet).toHaveLength(correct < 20 ? 0 : 2);
    }
  }
});

it("replaces punctuation-only choices in both English modules of the public exam catalog", () => {
  let replacements = 0;
  const validate = (question: ExamQuestion) => {
    const conventions = /conventions of Standard English/i.test(question.prompt);
    if (!conventions) return;
    expect(question.choices.every((choice) => /[\p{L}\p{N}]/u.test(choice))).toBe(true);
    if (!question.id.endsWith("-word-choice")) return;
    replacements++;
    expect(question.passage.match(/___/g)).toHaveLength(1);
    expect(new Set(question.choices)).toHaveProperty("size", 4);
    expect(isCorrect(question, question.answer)).toBe(true);
  };
  for (const [mode, count] of [
    ["full", 500],
    ["rw", 150],
  ] as const) {
    for (let paper = 1; paper <= count; paper++) {
      const exam = finishModules(createFreeExam(mode, paper, 1), false);
      for (const stage of [0, 1]) exam.modules[stage]!.forEach(validate);
    }
  }
  for (let paper = 1; paper <= 200; paper++) {
    for (const correct of [true, false]) {
      const exam = finishModules(createAdaptiveExam("full", paper, 1), correct);
      for (const stage of [0, 1]) exam.modules[stage]!.forEach(validate);
    }
  }
  expect(replacements).toBeGreaterThan(100);
});

it("extends hard generated reading and replaces several short Math problems without changing routing", () => {
  for (const paper of [301, 302, 355, 420, 500]) {
    const exam = finishModules(createFreeExam("full", paper, 1, false), false);
    const reviewedReading = exam.modules[1]!.filter((q) =>
      /-(long-reviewed|literary-reviewed|extended)$/.test(q.id),
    );
    expect(reviewedReading.length).toBeGreaterThanOrEqual(11);
    for (const q of reviewedReading) {
      expect(q.passage.trim().split(/\s+/).length).toBeGreaterThanOrEqual(80);
      expect(q.choices.every((choice) => choice.trim().split(/\s+/).length >= 17)).toBe(true);
    }
    expect(exam.modules[4]!.filter((q) => q.id.endsWith("-step-reviewed"))).toHaveLength(3);
  }
});
