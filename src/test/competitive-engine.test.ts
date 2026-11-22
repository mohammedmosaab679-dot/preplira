import { describe, it, expect } from "vitest";
import { createExam, advanceExam, examQuestions } from "@/lib/exam-engine";
import {
  CURRENT_EXAM_CONTENT,
  englishQuestionOrder,
  type ExamContentVersion,
} from "@/lib/exam-bank";
import { MATH_MODULE_TWO_BANK, mathModuleTwoTraits } from "@/lib/math-module-two";
import { NEW_LONG_READING_QUESTIONS } from "@/lib/long-reading";
import { PUBLIC_DOMAIN_READING } from "@/lib/public-domain-reading";
import {
  arenaPhase,
  arenaAward,
  creditRank,
  isRainDuration,
  publicArenaQuestion,
  RAIN_DURATIONS,
} from "@/lib/competitive";
import {
  arenaQuestionAt,
  createArenaPaper,
  paperRainDuration,
  rainPromptKey,
  rainCorrectStreak,
  type ArenaAnswer,
} from "@/lib/competitive.server";
import {
  earnedCreditDiscount,
  validCreditCoupon,
} from "../../supabase/functions/_shared/credit-discount";
function finish(paper: number, mode: "full" | "math" | "rw", correct: boolean, adaptive = false) {
  let e = createExam(mode, 100000, adaptive, paper * 104729);
  while (e.stage < 5) {
    for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = correct ? q.answer : "wrong";
    e = advanceExam(e, 100000);
  }
  return e;
}
describe("Numbered exams and competitive rules", () => {
  it("keeps the room's selected Question Rain duration from countdown to finish", () => {
    expect(RAIN_DURATIONS.map((seconds) => seconds / 60)).toEqual([5, 7.5, 10, 12.5, 15, 17.5, 20]);
    expect(isRainDuration(700)).toBe(false);
    expect(paperRainDuration(createArenaPaper("rain", 42))).toBe(600);
    const startsAt = 5000;
    for (const seconds of RAIN_DURATIONS) {
      expect(isRainDuration(seconds)).toBe(true);
      expect(paperRainDuration(createArenaPaper("rain", 42, seconds))).toBe(seconds);
      const endsAt = startsAt + seconds * 1000;
      expect(arenaPhase("rain", startsAt, startsAt - 1, endsAt).endsAt).toBe(startsAt);
      expect(arenaPhase("rain", startsAt, endsAt - 1, endsAt)).toMatchObject({
        key: "rain",
        endsAt,
      });
      expect(arenaPhase("rain", startsAt, endsAt, endsAt).key).toBe("ended");
    }
  });
  it("builds every requested free full paper with 98 distinct questions and ordered English modules", () => {
    const signatures = new Set<string>();
    for (let n = 1; n <= 300; n++) {
      const e = finish(n, "full", false);
      const qs = examQuestions(e);
      expect(qs).toHaveLength(98);
      expect(new Set(qs.map((q) => q.id)).size).toBe(98);
      signatures.add(qs.map((q) => q.id).join("|"));
      for (const stage of [0, 1]) {
        const ranks = e.modules[stage]!.map(englishQuestionOrder);
        expect(new Set(ranks)).toEqual(new Set([0, 1, 2, 3, 4]));
        expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
        expect([15, 16]).toContain(ranks.indexOf(2));
      }
    }
    expect(signatures.size).toBe(300);
  });
  it("builds 150 complete subject papers with different questions from the full-length papers", () => {
    for (let n = 1; n <= 150; n++) {
      const full = finish(n, "full", false);
      for (const mode of ["rw", "math"] as const) {
        const e = finish(n, mode, false);
        expect(examQuestions(e)).toHaveLength(mode === "rw" ? 54 : 44);
        const subject = examQuestions(e);
        const fullSection = examQuestions(full).filter((q) => q.section === mode);
        if (mode === "math")
          expect(subject.some((q) => fullSection.some((full) => full.id === q.id))).toBe(false);
        else expect(subject.slice(0, 4)).not.toEqual(fullSection.slice(0, 4));
      }
    }
  });
  it("cycles through at least 140 vocabulary targets with no repeated word on adjacent papers", () => {
    for (const mode of ["full", "rw"] as const) {
      let previous = new Set<string>();
      const all = new Set<string>();
      for (let paper = 1; paper <= (mode === "full" ? 300 : 150); paper++) {
        const exam = finish(paper, mode, false);
        const words = examQuestions(exam)
          .filter((q) => q.section === "rw" && englishQuestionOrder(q) === 0)
          .map((q) => q.choices[Number(q.answer)]!);
        expect(new Set(words).size).toBe(8);
        expect(words.some((word) => previous.has(word))).toBe(false);
        for (const word of words) all.add(word);
        previous = new Set(words);
      }
      expect(all.size).toBe(144);
    }
  });
  it("uses a fixed hard second module in both sections and still adapts Pro exams", () => {
    for (let n = 1; n <= 100; n++) {
      const fixed = finish(n, "full", false);
      const fixedHigh = finish(n, "full", true);
      const adaptiveLow = finish(n, "full", false, true);
      const adaptiveHigh = finish(n, "full", true, true);
      for (const stage of [1, 4]) {
        expect(fixed.modules[stage]).toEqual(fixedHigh.modules[stage]);
        expect(fixed.modules[stage]).toEqual(adaptiveHigh.modules[stage]);
        const advanced = (exam: typeof fixed) =>
          exam.modules[stage]!.filter((q) => q.difficulty === "advanced").length;
        expect(advanced(fixed)).toBeGreaterThan(advanced(adaptiveLow));
      }
      expect(createArenaPaper("full", fixed.seed)).toEqual(examQuestions(fixed));
    }
  });
  it.each([
    ["rw", 0, 22],
    ["math", 3, 18],
  ] as const)("switches %s to the harder route at its Module 1 cutoff", (mode, stage, cutoff) => {
    const first = createExam(mode, 0, true, 104729);
    const withCorrect = (
      correct: number,
      contentVersion: ExamContentVersion = CURRENT_EXAM_CONTENT,
    ) =>
      advanceExam(
        {
          ...first,
          contentVersion,
          answers: Object.fromEntries(
            first.modules[stage]!.slice(0, correct).map((q) => [q.id, q.answer]),
          ),
        },
        0,
      ).modules[stage + 1]!.map((q) => q.id);
    const fixed = advanceExam(createExam(mode, 0, false, 104729), 0).modules[stage + 1]!.map(
      (q) => q.id,
    );
    expect(withCorrect(cutoff - 1)).not.toEqual(fixed);
    expect(withCorrect(cutoff)).toEqual(fixed);
    expect(withCorrect(cutoff - 1, 5)).toEqual(withCorrect(cutoff, 5));
  });
  it("selects extended passages and distinct Math problem families in hard modules", () => {
    for (const seed of [1, 26, 77, 150, 300]) {
      const exam = finish(seed, "full", false);
      expect(exam.modules[1]).toHaveLength(27);
      expect(exam.modules[1]!.every((q) => q.passage.trim().split(/\s+/).length >= 70)).toBe(true);
      const comprehension = exam.modules[1]!.filter((q) => englishQuestionOrder(q) === 1);
      expect(comprehension.length).toBeGreaterThanOrEqual(11);
      for (const q of comprehension) {
        const passageWords = q.passage.trim().split(/\s+/).length;
        expect(passageWords).toBeGreaterThanOrEqual(120);
        expect(passageWords).toBeLessThanOrEqual(150);
        expect(q.choices.every((choice) => choice.trim().split(/\s+/).length >= 18)).toBe(true);
      }
      expect(exam.modules[4]).toHaveLength(22);
      expect(new Set(exam.modules[4]!.map((q) => q.id.replace(/-\d+$/, ""))).size).toBe(22);
    }
  });
  it("ends Math Module 1 with three stretch questions and mixes harder problems across Module 2", () => {
    const mathFamilies = new Set<string>();
    const geometryMixes = new Set<string>();
    let previousMath = new Set<string>();
    for (let paper = 1; paper <= 300; paper++) {
      const exam = finish(paper, "full", false);
      const first = exam.modules[3]!;
      const second = exam.modules[4]!;
      expect(
        first
          .slice(-3)
          .every((q) => q.difficulty === "advanced" && q.id.startsWith("variant-math-")),
      ).toBe(true);
      expect(new Set(first.map((q) => q.id.replace(/-\d+$/, ""))).size).toBe(22);
      expect(first.some((q) => q.input === "number")).toBe(true);
      expect(second.some((q) => q.input === "number")).toBe(true);
      const math = [...first, ...second];
      expect(math.some((q) => previousMath.has(q.id))).toBe(false);
      previousMath = new Set(math.map((q) => q.id));
      const traits = second.map((q) => mathModuleTwoTraits(q.id)!);
      expect(traits.filter((q) => q.level === "medium")).toHaveLength(15);
      expect(traits.filter((q) => q.level === "hard")).toHaveLength(4);
      expect(traits.filter((q) => q.level === "very-hard")).toHaveLength(3);
      const geometry = (questions: typeof first) =>
        questions.filter((q) => /geometry|trigonometry/i.test(q.skill)).length;
      const mix = `${geometry(first)}/${geometry(second)}`;
      expect(["1/2", "2/3"]).toContain(mix);
      geometryMixes.add(mix);
      expect(traits.filter((q) => q.graphing)).toHaveLength(2);
      for (const [start, end] of [
        [0, 7],
        [7, 14],
        [14, 22],
      ] as const) {
        expect(traits.slice(start, end).some((q) => q.level === "very-hard")).toBe(true);
      }
      for (const q of traits) mathFamilies.add(q.id);
    }
    for (const family of [
      "print-shop-break-even",
      "panel-area-difference",
      "quadratic-regression",
    ]) {
      expect(mathFamilies.has(family)).toBe(true);
    }
    expect(mathFamilies.size).toBeGreaterThan(30);
    expect(geometryMixes.size).toBe(2);
  });
  it("rotates different student-notes topics and graphing problems between numbered papers", () => {
    const allNotes = new Set<string>();
    const allChallenges = new Set<string>();
    let previousTopics = new Set<string>();
    let featured = 0;
    for (let paper = 1; paper <= 300; paper++) {
      const exam = finish(paper, "full", false);
      const notes = examQuestions(exam).filter(
        (q) => englishQuestionOrder(q) === 4 && q.section === "rw",
      );
      const topics = new Set(
        notes.map((q) => (q.id.startsWith("rw-study-notes-") ? q.id.replace(/-\d+$/, "") : q.id)),
      );
      expect(notes).toHaveLength(6);
      expect(topics.size).toBe(6);
      expect([...topics].some((topic) => previousTopics.has(topic))).toBe(false);
      previousTopics = topics;
      for (const q of notes) allNotes.add(q.id);

      const challenges = exam.modules[4]!.filter(
        (q) => mathModuleTwoTraits(q.id)?.introduced === 10,
      );
      expect(challenges.length).toBeLessThanOrEqual(1);
      if (challenges.length) featured++;
      for (const q of challenges) allChallenges.add(q.id);
    }
    expect(allNotes.size).toBe(140);
    expect(allChallenges.size).toBe(121);
    expect(featured).toBe(150);
  });

  it.each([
    ["delta-positive-threshold", 33],
    ["delta-absolute-parameter", 100],
    ["delta-same-tangent", -70],
    ["graph-circle-secant", 17.493],
    ["graph-quartic-gap", 4],
  ] as const)(
    "keys the first %s question to the independently calculated answer",
    (id, expected) => {
      const q = MATH_MODULE_TWO_BANK.find((question) => question.id === `module-two-${id}-1`)!;
      expect(Number(q.input === "number" ? q.answer : q.choices[Number(q.answer)])).toBe(expected);
    },
  );
  it("spreads the new paired text and evidence questions across numbered papers", () => {
    const seen = new Set<string>();
    for (let paper = 1; paper <= 12; paper++) {
      const questions = finish(paper, "rw", false).modules[1]!;
      for (const question of questions) seen.add(question.id);
    }
    for (const question of NEW_LONG_READING_QUESTIONS) {
      expect(seen.has(question.id)).toBe(true);
    }
  });
  it("rotates credited literature and nonfiction across hard and standard Reading & Writing routes", () => {
    const seen = new Set<string>();
    for (let paper = 1; paper <= 100; paper++) {
      const fixed = finish(paper, "rw", false);
      const adaptiveLow = finish(paper, "rw", false, true);
      const first = fixed.modules[0]!.filter((q) => q.source);
      const hard = fixed.modules[1]!.filter((q) => q.source);
      const standard = adaptiveLow.modules[1]!.filter((q) => q.source);
      expect(first).toHaveLength(1);
      expect(hard).toHaveLength(2);
      expect(standard).toHaveLength(1);
      expect([...hard, ...standard].every((q) => q.id !== first[0]!.id)).toBe(true);
      for (const q of hard) seen.add(q.id);
    }
    expect(seen).toEqual(new Set(PUBLIC_DOMAIN_READING.map((q) => q.id)));
  });
  it.each([
    ["print-shop-break-even", 86],
    ["panel-area-difference", 21],
    ["quadratic-regression", 76],
  ] as const)("checks the first %s answer against an independent calculation", (family, value) => {
    const question = MATH_MODULE_TWO_BANK.find((q) => q.id === `module-two-${family}-1`)!;
    const answer = Number(
      question.input === "number" ? question.answer : question.choices[Number(question.answer)],
    );
    expect(answer).toBe(Math.round(value * 10) / 10);
  });
  it("raises Rain difficulty at each streak threshold and resets after a miss", () => {
    const slots = createArenaPaper("rain", 37);
    const answers: Record<string, ArenaAnswer> = {};
    expect(slots).toHaveLength(120);
    expect(
      slots.every(({ variants }) => variants.foundation && variants.standard && variants.advanced),
    ).toBe(true);
    expect(arenaQuestionAt(slots, 0, answers)).toEqual(slots[0]!.variants.foundation);
    for (let i = 0; i < 3; i++) answers[i] = { picked: "1", correct: true };
    expect(arenaQuestionAt(slots, 3, answers)).toEqual(slots[3]!.variants.standard);
    for (let i = 3; i < 6; i++) answers[i] = { picked: "1", correct: true };
    expect(rainCorrectStreak(answers, 6)).toBe(6);
    expect(arenaQuestionAt(slots, 6, answers)).toEqual(slots[6]!.variants.advanced);
    expect(mathModuleTwoTraits(slots[6]!.variants.advanced.id)?.level).toMatch(/hard/);
    answers[6] = { picked: "", correct: false };
    expect(arenaQuestionAt(slots, 7, answers)).toEqual(slots[7]!.variants.advanced);
    answers[7] = { picked: "", correct: false };
    expect(arenaQuestionAt(slots, 8, answers)).toEqual(slots[8]!.variants.foundation);
    expect(arenaQuestionAt(slots, 3, answers)).toEqual(slots[3]!.variants.standard);
  });
  it("gives each Rain round distinct prompts and varies the opening math families", () => {
    for (const seed of [1, 37, 101, 9567, 0xffffffff]) {
      const paper = createArenaPaper("rain", seed);
      const questions = paper.flatMap(({ variants }) => Object.values(variants));
      expect(questions).toHaveLength(360);
      const prompts = questions.map(rainPromptKey);
      expect(new Set(prompts).size).toBe(prompts.length);
      const openingMath = paper
        .slice(0, 12)
        .map(({ variants }) => variants.foundation)
        .filter((question) => question.section === "math")
        .slice(0, 8);
      expect(new Set(openingMath.map((question) => question.id.replace(/-\d+$/, ""))).size).toBe(
        openingMath.length,
      );
    }
  });
  it("uses ten-minute Rain and shared full-exam breaks", () => {
    expect(arenaPhase("rain", 1000, 600999).key).toBe("rain");
    expect(arenaPhase("rain", 1000, 601000).key).toBe("ended");
    expect(arenaPhase("full", 1000, 3841000).key).toBe("break");
    expect(arenaPhase("full", 1000, 4441000).key).toBe("math1");
    const full = createArenaPaper("full", 37);
    expect(full).toHaveLength(98);
    expect(new Set(full.map((q) => q.id)).size).toBe(98);
    expect(createArenaPaper("full", 37)).toEqual(full);
    expect(publicArenaQuestion(full[0]!, 0)).not.toHaveProperty("answer");
    expect(publicArenaQuestion(full[0]!, 0)).not.toHaveProperty("explanation");
  });
  it("uses non-overlapping tiers and bounded credit awards", () => {
    expect(creditRank(99).name).toBe("Unranked");
    expect(creditRank(100).name).toBe("Bronze");
    expect(creditRank(199).name).toBe("Bronze");
    expect(creditRank(200).name).toBe("Silver");
    expect(creditRank(399).name).toBe("Silver");
    expect(creditRank(400).name).toBe("Gold");
    expect(creditRank(699).name).toBe("Gold");
    expect(creditRank(700).name).toBe("Platinum");
    expect(creditRank(999).name).toBe("Platinum");
    expect(creditRank(1000).name).toBe("Diamond");
    expect(creditRank(1299).name).toBe("Diamond");
    expect(creditRank(1300).name).toBe("Elite");
    expect(creditRank(1599).name).toBe("Elite");
    expect(creditRank(1600).name).toBe("Champion");
    expect(creditRank(1999).name).toBe("Champion");
    expect(creditRank(2000).name).toBe("Master");
    expect(arenaAward("rain", 100)).toBe(20);
    expect(arenaAward("full", 98)).toBe(75);
  });
  it("only applies an ongoing 50 percent coupon at the earned milestone", () => {
    const coupon = { valid: true, percent_off: 50, amount_off: null, duration: "forever" };
    expect(earnedCreditDiscount(9999)).toBe(false);
    expect(earnedCreditDiscount(10000)).toBe(true);
    expect(validCreditCoupon(coupon, "pro")).toBe(true);
    expect(validCreditCoupon({ ...coupon, duration: "once" }, "pro")).toBe(false);
    expect(validCreditCoupon({ ...coupon, percent_off: 10 }, "pro")).toBe(false);
    expect(validCreditCoupon({ ...coupon, applies_to: { products: ["other"] } }, "pro")).toBe(
      false,
    );
  });
});
