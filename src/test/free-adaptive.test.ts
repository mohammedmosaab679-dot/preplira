import { describe, expect, it } from "vitest";
import { createAdaptiveExam, createAdaptiveSectionExam } from "@/lib/exam-engine";
import { FREE_ADAPTIVE_TESTS, isFreeAdaptivePaper, isFreeAdaptiveSeed } from "@/lib/free-adaptive";

describe("free adaptive tests", () => {
  it("makes full-length Adaptive Tests 1–50 free and keeps the rest in Pro", () => {
    expect(FREE_ADAPTIVE_TESTS).toBe(50);
    expect(isFreeAdaptivePaper("full", 1)).toBe(true);
    expect(isFreeAdaptivePaper("full", 50)).toBe(true);
    expect(isFreeAdaptivePaper("full", 51)).toBe(false);
    expect(isFreeAdaptivePaper("rw", 1)).toBe(false);
    expect(isFreeAdaptivePaper("math", 1)).toBe(false);
  });

  it("recognizes the free tests by seed, so their credits need no Pro", () => {
    for (const paper of [1, 2, 25, 50])
      expect(isFreeAdaptiveSeed("full", createAdaptiveExam("full", paper).seed)).toBe(true);
    expect(isFreeAdaptiveSeed("full", createAdaptiveExam("full", 51).seed)).toBe(false);
    expect(isFreeAdaptiveSeed("full", createAdaptiveExam("full", 150).seed)).toBe(false);
    expect(isFreeAdaptiveSeed("rw", createAdaptiveSectionExam("rw", 1).seed)).toBe(false);
    expect(isFreeAdaptiveSeed("math", createAdaptiveSectionExam("math", 1).seed)).toBe(false);
  }, 120000);
});
