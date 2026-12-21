import { describe, expect, it } from "vitest";
import { math2Form, MATH2_FORMS, MATH2_MINUTES } from "@/lib/act-math2";
import { actForm, actFormsForSeries } from "@/lib/act-forms";
import { ACT_NAV, isTrackLinkCurrent } from "@/lib/track";
describe("ACT Math 2 subject tests", () => {
  it("provides only full distinct tests at subject-test length and timing", () => {
    expect(MATH2_FORMS).toBeGreaterThanOrEqual(2);
    expect(MATH2_MINUTES).toBe(60);
    const seen = new Set<string>();
    const prompts = new Set<string>();
    const generalSources = new Set<string>();
    for (const s of [1, 2] as const)
      for (let n = 1; n <= actFormsForSeries(s); n++)
        for (const q of actForm(s, n).sections.math) generalSources.add(q.id.split("-ma-")[1]!);
    for (let n = 1; n <= MATH2_FORMS; n++) {
      const form = math2Form(n);
      expect(form).toEqual(math2Form(n));
      expect(form.length).toBe(50);
      for (const q of form) {
        expect(seen.has(q.id), q.id).toBe(false);
        expect(generalSources.has(q.id.replace(/^m2-/, "")), q.id).toBe(false);
        const prompt = q.prompt + JSON.stringify(q.passage?.table ?? q.passage?.figure ?? "");
        expect(prompts.has(prompt), q.id).toBe(false);
        expect(q.choices.length, q.id).toBe(4);
        expect(new Set(q.choices).size, q.id).toBe(4);
        expect(q.choices[q.answer], q.id).toBeTruthy();
        expect(q.explanation.trim(), q.id).toBeTruthy();
        seen.add(q.id);
        prompts.add(prompt);
      }
    }
    expect(() => math2Form(MATH2_FORMS + 1)).toThrow(RangeError);
  });
  it("uses a distinct ACT 2 navigation destination", () => {
    const [general, subject] = ACT_NAV.links;
    expect(isTrackLinkCurrent(general!, "/act/exams", { test: 2 })).toBe(true);
    expect(isTrackLinkCurrent(general!, "/act/exams", { subject: "math2" })).toBe(false);
    expect(isTrackLinkCurrent(subject!, "/act/exams", { subject: "math2" })).toBe(true);
  });
});
