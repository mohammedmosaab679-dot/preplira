import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STAGES } from "@/lib/exam-engine";
import type { PrivateQuestionPack } from "@/lib/private-question-pack";

const pack: PrivateQuestionPack = JSON.parse(
  readFileSync("src/data/published-question-pack.json", "utf8"),
);

describe("published practice papers and source questions", () => {
  it("contains complete, scored, non-repeating full-length papers", () => {
    const byId = new Map(pack.questions.map((question) => [question.id, question]));
    expect(byId.size).toBe(pack.questions.length);
    expect(pack.papers.length).toBeGreaterThanOrEqual(16);
    for (const paper of pack.papers) {
      expect(paper.mode).toBe("full");
      const ids: string[] = [];
      for (const stage of [0, 1, 3, 4]) {
        const module = paper.modules?.[stage] ?? [];
        expect(module.length, paper.id).toBe(STAGES[stage]!.count);
        for (const id of module) {
          const question = byId.get(id);
          expect(question?.answer, id).toBeTruthy();
          expect(question?.section, id).toBe(stage < 2 ? "rw" : "math");
        }
        ids.push(...module);
      }
      expect(new Set(ids).size, paper.id).toBe(98);
    }
  });

  it("references available public artwork and valid choice keys", () => {
    for (const question of pack.questions) {
      expect(question.prompt, question.id).toBeTruthy();
      if (question.input === "choice") {
        expect(question.choices.length, question.id).toBe(4);
        expect(["", "0", "1", "2", "3"], question.id).toContain(question.answer);
      }
      for (const figure of [question.figure, ...(question.choiceFigures ?? [])]) {
        if (figure?.kind !== "image") continue;
        expect(figure.src).toMatch(/^\/published-question-art\/[a-f0-9]{20}\.webp$/);
        expect(existsSync("public" + figure.src), question.id).toBe(true);
      }
      if (question.artwork) {
        expect(question.artwork).toMatch(/^\/published-question-art\/[a-f0-9]{20}\.webp$/);
        expect(existsSync("public" + question.artwork), question.id).toBe(true);
      }
    }
  });
});
