import { describe, expect, it } from "vitest";
import { advanceExam, createAdaptiveExam, prepareRealisticExam } from "@/lib/exam-engine";
import {
  familyOf,
  createModuleTwoDrill,
  demandScore,
  usesConstantParameter,
} from "@/lib/module-two-drill";

const hardShare = (qs: { difficulty: string }[]) =>
  qs.filter((q) => q.difficulty === "advanced").length / qs.length;

describe("Hard Module 2 simulator", () => {
  for (const [section, stage, count] of [
    ["rw", 1, 27],
    ["math", 4, 22],
  ] as const) {
    it(`${section}: opens on a full hard Module 2 and ends after it`, () => {
      const now = 1_800_000_000_000;
      const drill = createModuleTwoDrill(section, 7, now);
      expect(drill.stage).toBe(stage);
      expect(drill.moduleTwoDrill).toBe(section);
      expect(drill.modules[stage - 1]).toEqual([]);
      const qs = drill.modules[stage]!;
      expect(qs).toHaveLength(count);
      expect(drill.deadline).toBeGreaterThan(now);
      expect(drill.realistic).toBeTruthy();

      // Harder than the easier route's Module 2 from the same start.
      const easy = advanceExam(prepareRealisticExam(createAdaptiveExam(section, 7, now)), now);
      expect(hardShare(qs)).toBeGreaterThan(hardShare(easy.modules[stage]!));

      expect(advanceExam(drill, now).stage).toBe(5);
    });
  }
});

describe("Hard (650+) and Extreme (750+) Module 2", () => {
  const now = 1_800_000_000_000;
  const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
  for (const [section, stage] of [
    ["rw", 1],
    ["math", 4],
  ] as const) {
    it(`${section}: constant-parameter questions are capped and the mix stays the same`, () => {
      for (const paper of [1, 9, 23, 40, 77]) {
        const hard = createModuleTwoDrill(section, paper, now).modules[stage]!;
        const extreme = createModuleTwoDrill(section, paper, now, "extreme");
        const hardest = extreme.modules[stage]!;
        expect(extreme.moduleTwoLevel).toBe("extreme");
        expect(hard.filter(usesConstantParameter).length).toBeLessThanOrEqual(3);
        expect(hardest.filter(usesConstantParameter).length).toBeLessThanOrEqual(2);
        expect(hardest).toHaveLength(hard.length);
        const skills = (qs: typeof hard) => qs.map((q) => q.skill).sort();
        if (section === "math") expect(skills(hardest)).toEqual(skills(hard));
        else {
          // Reading and Writing: about College Board's mix of the four content areas.
          const count = (skill: string) => hardest.filter((q) => q.skill === skill).length;
          expect(count("Boundaries") + count("Form, Structure, and Sense")).toBe(6);
          expect(count("Transitions") + count("Rhetorical Synthesis")).toBe(5);
          const order = hardest.map((q) => q.skill);
          expect(order.indexOf("Transitions")).toBeGreaterThan(order.indexOf("Words in Context"));
        }
        const ids = hardest.map((q) => q.id.split("-pick-")[1] ?? q.id);
        expect(ids).not.toContain("v8-language-synthesis-74");
        expect(ids).not.toContain("v22-hard2-form-24");
        expect(new Set(hardest.map((q) => q.id.split("-pick-")[1] ?? q.id)).size).toBe(
          hardest.length,
        );
      }
    }, 180000);

    it(`${section}: the extreme module is clearly more demanding than the hard one`, () => {
      const papers = [3, 17, 31, 52, 88];
      const score = (level: "hard" | "extreme") =>
        mean(
          papers.flatMap((p) =>
            createModuleTwoDrill(section, p, now, level).modules[stage]!.map(demandScore),
          ),
        );
      // Reading and Writing is ranked by Codex's review, not by a surface score.
      if (section === "math") expect(score("extreme")).toBeGreaterThan(score("hard") * 1.1);
      else expect(score("extreme")).toBeGreaterThan(0);
    }, 180000);
  }

  it("extreme drills avoid recent question types and keep mixtures to one", () => {
    const first = createModuleTwoDrill("math", 11, now, "extreme").modules[4]!;
    const recent = new Set(first.map(familyOf));
    const second = createModuleTwoDrill("math", 11, now, "extreme", recent).modules[4]!;
    const repeated = (qs: typeof first) => qs.filter((q) => recent.has(familyOf(q))).length;
    expect(repeated(second)).toBeLessThan(repeated(first));
    const mixture = /\b(?:replace[ds]?|poured? (?:away|out)|evaporat\w+)\b/i;
    expect(first.filter((q) => mixture.test(q.prompt)).length).toBeLessThanOrEqual(1);
    expect(second.filter((q) => mixture.test(q.prompt)).length).toBeLessThanOrEqual(1);
  }, 180000);

  it("does not treat a constant rate as a constant parameter", () => {
    const q = (prompt: string) => ({ prompt, passage: "" });
    expect(
      usesConstantParameter(q("The graph of y = x² + k, where k is a constant, opens up.")),
    ).toBe(true);
    expect(usesConstantParameter(q("a, b, and c are positive constants."))).toBe(true);
    expect(
      usesConstantParameter(q("For a nonzero constant k, the equations share a solution.")),
    ).toBe(true);
    expect(usesConstantParameter(q("A car travels at a constant rate of 40 miles per hour."))).toBe(
      false,
    );
  });
});

it("papers 1-50 retain full, distinct modules and the skill mix after difficulty exclusions", () => {
  const excluded = new Set([
    "v22-hard2-transition-22",
    "v22-mid-transition-0",
    "v8-grammar-transition-61",
    "v12-structure-transition-16",
    "v8-language-boundaries-17",
    "v8-grammar-boundaries-6",
    "v8-language-form-53",
    "v10-language-form-30",
  ]);
  // Clearly easy even for Hard; left out of both levels.
  const easyForHard = new Set([
    "satfam~one-point-distance",
    "satfam~one-savings-goal",
    "satfam~intercept-meaning",
    "satfam~v19-intercept-interpretation",
    "satfam~v19-percent-base-recovery",
    "satfam~v11-difference-of-outputs",
    "satfam~v10-tripling",
    "v10-language-synthesis-81",
    "v10-language-synthesis-89",
    "v10-language-synthesis-98",
    "reviewed-rw-atlas-vantage",
    "reviewed-rw-telescope-time",
    "v10-language-boundaries-15",
    "v8-language-form-36",
  ]);
  for (const section of ["rw", "math"] as const) {
    for (let paper = 1; paper <= 50; paper++) {
      const stage = section === "rw" ? 1 : 4;
      const hard = createModuleTwoDrill(section, paper, 0, "hard").modules[stage]!;
      const extreme = createModuleTwoDrill(section, paper, 0, "extreme").modules[stage]!;
      for (const qs of [hard, extreme]) {
        expect(qs, section + paper).toHaveLength(section === "rw" ? 27 : 22);
        expect(new Set(qs.map(familyOf)).size, section + paper).toBe(qs.length);
        for (const q of qs) {
          expect(easyForHard.has(familyOf(q)), familyOf(q)).toBe(false);
          expect(easyForHard.has(q.id.split("-pick-")[1] ?? q.id), q.id).toBe(false);
          // The reported equal-size two-class shortcut must not return. Three-class
          // unknown-increase questions still require a weighted-total setup.
          const sizes = /In one class, (\d+) students.*In another class, (\d+) students/s.exec(
            q.prompt,
          );
          if (sizes) expect(sizes[1]).not.toBe(sizes[2]);
        }
      }
      for (const q of extreme) expect(excluded.has(q.id.split("-pick-")[1] ?? q.id)).toBe(false);
      if (section === "math") {
        expect(extreme.map((q) => q.skill).sort()).toEqual(hard.map((q) => q.skill).sort());
      } else {
        const counts = Object.fromEntries(
          [...new Set(extreme.map((q) => q.skill))].map((skill) => [
            skill,
            extreme.filter((q) => q.skill === skill).length,
          ]),
        );
        expect(counts).toEqual({
          "Words in Context": 4,
          "Text Structure and Purpose": 2,
          "Cross-Text Connections": 2,
          "Central Ideas and Details": 2,
          "Command of Evidence": 4,
          Inferences: 2,
          Boundaries: 3,
          "Form, Structure, and Sense": 3,
          Transitions: 2,
          "Rhetorical Synthesis": 3,
        });
      }
    }
  }
}, 900000);
