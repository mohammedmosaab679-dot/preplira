import { describe, it, expect } from "vitest";
import { createExam, advanceExam, examQuestions } from "@/lib/exam-engine";
import { englishQuestionOrder } from "@/lib/exam-bank";
import { arenaPhase, arenaAward, creditRank, publicArenaQuestion } from "@/lib/competitive";
import { createArenaPaper } from "@/lib/competitive.server";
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
      }
    }
    expect(signatures.size).toBe(300);
  });
  it("builds 150 complete subject papers with matching full-paper question selections", () => {
    for (let n = 1; n <= 150; n++) {
      const full = finish(n, "full", false);
      for (const mode of ["rw", "math"] as const) {
        const e = finish(n, mode, false);
        expect(examQuestions(e)).toHaveLength(mode === "rw" ? 54 : 44);
        expect(examQuestions(e).map((q) => q.id)).toEqual(
          examQuestions(full)
            .filter((q) => q.section === mode)
            .map((q) => q.id),
        );
      }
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
  it("only applies an ongoing twenty percent coupon at the earned milestone", () => {
    const coupon = { valid: true, percent_off: 20, amount_off: null, duration: "forever" };
    expect(earnedCreditDiscount(4999)).toBe(false);
    expect(earnedCreditDiscount(5000)).toBe(true);
    expect(validCreditCoupon(coupon, "pro")).toBe(true);
    expect(validCreditCoupon({ ...coupon, duration: "once" }, "pro")).toBe(false);
    expect(validCreditCoupon({ ...coupon, percent_off: 10 }, "pro")).toBe(false);
    expect(validCreditCoupon({ ...coupon, applies_to: { products: ["other"] } }, "pro")).toBe(
      false,
    );
  });
});
