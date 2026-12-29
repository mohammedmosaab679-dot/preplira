import { describe, expect, it } from "vitest";
import { EST_BLUEPRINTS } from "@/lib/est/blueprint";
import {
  EST_FORMS,
  EST_READY_SUBJECTS,
  estSections,
  estTestTotal,
  loadEstBank,
  loadEstPaper,
} from "@/lib/est/load";
import { estPracticeSet } from "@/lib/est/practice";
import { aiProfile, aiProfileOfArea } from "@/lib/exam-ai/profile";
import { otherTracks, trackFromPath, trackNav } from "@/lib/track";

describe("EST section", () => {
  it("is its own exam in the menu", () => {
    expect(trackFromPath("/est/exams")).toBe("est");
    expect(trackFromPath("/estimate")).toBe("sat");
    expect(otherTracks("est")).toEqual(["sat", "act", "ap"]);
    expect(trackNav("est")?.home.to).toBe("/est");
  });

  it("lists only tests that exist and gives each its full questions and time", async () => {
    expect(estTestTotal()).toBeGreaterThan(0);
    for (const subject of EST_READY_SUBJECTS)
      for (const form of EST_FORMS[subject]) {
        const sections = estSections(await loadEstPaper(subject, form));
        const { minutes, questions } = EST_BLUEPRINTS[subject];
        expect(sections.reduce((sum, item) => sum + item.questions.length, 0)).toBe(questions);
        expect(sections.reduce((sum, item) => sum + item.seconds, 0)).toBe(minutes * 60);
      }
    await expect(loadEstPaper("math", 999)).rejects.toThrow();
  });

  it("has an AI profile with the right number of choices for every subject", () => {
    for (const subject of EST_READY_SUBJECTS) {
      expect(aiProfile("est", subject)?.choices).toBe(EST_BLUEPRINTS[subject].choices);
      expect(aiProfileOfArea("est", `est-${subject}-1`)?.id).toBe(subject);
    }
  });

  it("builds practice sets without repeats and keeps matching sets together", async () => {
    for (const subject of EST_READY_SUBJECTS) {
      const bank = await loadEstBank(subject);
      const set = estPracticeSet(bank, 20);
      expect(new Set(set.map((item) => item.id)).size).toBe(set.length);
      expect(set.length).toBeGreaterThanOrEqual(20);
      const groups = set.map((item) => item.passage?.id ?? item.id);
      const runs = groups.filter((id, index) => id !== groups[index - 1]);
      expect(new Set(runs).size).toBe(runs.length);
    }
  });
});
