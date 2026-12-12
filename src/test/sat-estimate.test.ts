import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "@/lib/exam-bank";
import { difficultyAdjustedScore, roundSectionEstimate } from "@/lib/practice-score";
import {
  estimateSat,
  TOPIC_DRILL_SOURCE,
  type ScoredQuestion,
  estimateMargin,
} from "@/lib/sat-estimate";
import type { StudyAttempt } from "@/lib/study-history";

function sample(
  section: ExamQuestion["section"],
  count: number,
  correct: number,
  difficulty: ExamQuestion["difficulty"] = "advanced",
): ScoredQuestion[] {
  return Array.from({ length: count }, (_, i) => ({
    question: {
      id: section + i,
      section,
      difficulty,
      skill: "Topic",
      passage: "",
      prompt: "Question " + i,
      choices: ["1", "2", "3", "4"],
      input: "choice",
      explanation: "Explanation.",
      answer: "0",
    },
    ok: i < correct,
  }));
}

function history(source: string, evidence: ScoredQuestion[]): StudyAttempt {
  return {
    source,
    id: source,
    at: "2026-11-28",
    items: evidence.map(({ question, ok }) => ({
      skill: question.skill,
      question: question.prompt,
      picked: ok ? "1" : "2",
      correct: "1",
      ok,
      examDetail: question,
    })),
  };
}

describe("SAT readiness estimate", () => {
  it("shows a likely range that holds the score and narrows with more evidence", () => {
    const few = estimateSat([history("Daily training", sample("rw", 12, 9, "standard"))]).rw;
    const many = estimateSat([history("Daily training", sample("rw", 70, 52, "standard"))]).rw;
    for (const e of [few, many]) {
      expect(e.low!).toBeLessThanOrEqual(e.score!);
      expect(e.high!).toBeGreaterThanOrEqual(e.score!);
      expect(e.low!).toBeGreaterThanOrEqual(200);
      expect(e.high!).toBeLessThanOrEqual(800);
    }
    expect(many.margin).toBeLessThan(few.margin);
    expect(estimateMargin(10, 0)).toBe(120);
    expect(estimateMargin(0, 3)).toBe(40);
  });

  it("counts daily training answers, the main practice route", () => {
    const daily = history("Daily training", sample("rw", 12, 9, "standard"));
    expect(estimateSat([daily]).rw.questions).toBe(12);
    expect(estimateSat([daily]).rw.score).not.toBeNull();
  });

  it("stays between 200 and 800 and never drops when more answers are right", () => {
    for (const section of ["rw", "math"] as const) {
      for (const level of ["foundation", "standard", "advanced"] as const) {
        let last = 0;
        for (let right = 0; right <= 20; right++) {
          const score = estimateSat([], sample(section, 20, right, level))[section].score!;
          expect(score).toBeGreaterThanOrEqual(200);
          expect(score).toBeLessThanOrEqual(800);
          expect(score, `${section} ${level} ${right}/20`).toBeGreaterThanOrEqual(last);
          last = score;
        }
      }
    }
  });

  it("uses live answers and counts each distinct question only once", () => {
    const answers = sample("math", 9, 9);
    expect(estimateSat([], [...answers, ...answers]).math).toMatchObject({
      questions: 9,
      score: null,
    });
    const previous = history(TOPIC_DRILL_SOURCE, sample("math", 10, 8));
    const result = estimateSat([previous], sample("math", 1, 0));
    expect(result.math.questions).toBe(10);
    expect(result.math.score).toBeLessThan(estimateSat([previous]).math.score!);
    expect(result.total).toBeNull();
  });

  it("distinguishes levels at equal accuracy and gives steady hard practice stronger evidence", () => {
    const easy = estimateSat([], sample("math", 24, 18, "foundation")).math.score!;
    const medium = estimateSat([], sample("math", 24, 18, "standard")).math.score!;
    const hard = estimateSat([], sample("math", 24, 18)).math.score!;
    expect(easy).toBeLessThan(medium);
    expect(medium).toBeLessThan(hard);
    const allEasy = estimateSat([], sample("math", 80, 80, "foundation")).math.score!;
    const shortHard = estimateSat([], sample("math", 10, 10)).math.score!;
    const sustainedHard = estimateSat([], sample("math", 24, 24)).math.score!;
    expect(allEasy).toBeLessThan(shortHard);
    expect(sustainedHard).toBeGreaterThan(shortHard);
    expect(sustainedHard).toBeLessThanOrEqual(800);
  });

  it("credits harder correct answers even on the same form with the same raw score", () => {
    const hard = sample("math", 20, 12);
    const easy = sample("math", 24, 10, "foundation").map((row, i) => ({
      ...row,
      question: { ...row.question, id: "easy" + i, prompt: "Foundation " + i },
    }));
    const score = (answers: ScoredQuestion[]) =>
      estimateSat([history("Math mock", answers)]).math.score!;
    const afterSwap = [
      ...hard.map((row, i) => ({ ...row, ok: i < 5 })),
      ...easy.map((row, i) => ({ ...row, ok: i < 17 })),
    ];
    expect(score([...hard, ...easy])).toBeGreaterThan(score(afterSwap));
  });

  it("makes each answer change depend on the evidence already available", () => {
    const accuracy = (count: number, correct: number) =>
      difficultyAdjustedScore(
        Array.from({ length: count }, (_, i) => ({ difficulty: "standard", ok: i < correct })),
      );
    const earlyChange = accuracy(10, 6) - accuracy(10, 5);
    const laterChange = accuracy(44, 23) - accuracy(44, 22);
    expect(earlyChange).toBeGreaterThan(laterChange);
    expect(laterChange).toBeGreaterThan(0);
  });

  it("uses past timed tests for each section and gives them more weight than drills", () => {
    const rw = sample("rw", 54, 27, "standard");
    const math = sample("math", 44, 26, "standard");
    const exam = history("Full SAT mock", [...rw, ...math]);
    const replay = estimateSat([exam, { ...exam, id: "retake" }]);
    const scoreFor = (rows: ScoredQuestion[]) =>
      difficultyAdjustedScore(
        rows.map(({ question, ok }) => ({ difficulty: question.difficulty, ok })),
      );
    expect(replay.rw).toMatchObject({ score: roundSectionEstimate(scoreFor(rw)), tests: 1 });
    expect(replay.math).toMatchObject({ score: roundSectionEstimate(scoreFor(math)), tests: 1 });
    expect(replay.total).toBe(replay.rw.score! + replay.math.score!);

    const completedDrill = sample("math", 20, 18);
    const practice = estimateSat([], completedDrill).math.score!;
    const combined = estimateSat([exam], completedDrill);
    expect(combined.math.questions).toBe(20);
    expect(combined.math.score).toBeGreaterThan(replay.math.score!);
    expect(combined.math.score! - replay.math.score!).toBeLessThan(practice - combined.math.score!);
  });
});
