import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  readCompletedLessons,
  readPassedChecks,
  saveCompletedLesson,
  savePassedCheck,
} from "@/lib/lesson-progress";

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe("lesson progress", () => {
  it("preserves existing completions while discarding malformed and stale values", () => {
    localStorage.setItem(
      "sel:lessons",
      JSON.stringify(["agreement", "agreement", 5, "retired-topic"]),
    );
    expect(readCompletedLessons()).toEqual(["agreement"]);
    expect(saveCompletedLesson("modifiers")).toBe(true);
    expect(readCompletedLessons()).toEqual(["agreement", "modifiers"]);
  });
  it("saves correct checks independently for each lesson without duplicates", () => {
    savePassedCheck("agreement", 0);
    savePassedCheck("agreement", 0);
    savePassedCheck("modifiers", 1);
    expect(readPassedChecks("agreement")).toEqual([0]);
    expect(readPassedChecks("modifiers")).toEqual([1]);
    expect(readCompletedLessons()).toEqual([]);
  });
  it("recovers from invalid saved values and rejects unknown destinations", () => {
    localStorage.setItem("sel:lessons", "{");
    localStorage.setItem(
      "sel:lesson-checks:v2",
      JSON.stringify({ agreement: [0, 8, "1", 0], modifiers: null }),
    );
    expect(readCompletedLessons()).toEqual([]);
    expect(readPassedChecks("agreement")).toEqual([0]);
    expect(readPassedChecks("modifiers")).toEqual([]);
    expect(savePassedCheck("agreement", 3)).toBe(false);
    expect(saveCompletedLesson("retired-topic")).toBe(false);
  });
  it("returns a truthful failure when browser storage is blocked", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(savePassedCheck("agreement", 0)).toBe(false);
    expect(saveCompletedLesson("agreement")).toBe(false);
  });
});
