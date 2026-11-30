import type { Difficulty, ExamQuestion } from "./exam-bank";
import type { RwType } from "./realism-audit";
import { canonicalRwSkill } from "./sat-style-reading";

/** [type, difficulty, passage, prompt, correct, wrong, wrong, wrong, explanation] */
export type V8Row = [
  RwType,
  "f" | "s" | "a",
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];
const DIFFICULTY: Record<"f" | "s" | "a", Difficulty> = {
  f: "foundation",
  s: "standard",
  a: "advanced",
};

export function v8Items(group: string, rows: V8Row[], version = "v8"): ExamQuestion[] {
  return rows.map(([type, level, passage, prompt, correct, a, b, c, explanation], index) => {
    const answer = (index * 3 + 1) % 4;
    const choices = [a, b, c];
    choices.splice(answer, 0, correct);
    return {
      id: `${version}-${group}-${type}-${index}`,
      section: "rw",
      skill: canonicalRwSkill(type),
      passage,
      prompt,
      choices,
      answer: String(answer),
      explanation,
      difficulty: DIFFICULTY[level],
      input: "choice",
    };
  });
}
