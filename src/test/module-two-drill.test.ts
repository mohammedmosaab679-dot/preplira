import { describe, expect, it } from "vitest";
import { advanceExam, createAdaptiveExam, prepareRealisticExam } from "@/lib/exam-engine";
import { createModuleTwoDrill } from "@/lib/module-two-drill";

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
