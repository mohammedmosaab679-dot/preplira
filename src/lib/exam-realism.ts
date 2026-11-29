import {
  englishQuestionOrder,
  REVISED_DYNAMIC_CONTENT,
  selectModule,
  type ExamQuestion,
} from "./exam-bank";
import { practiceFamily, practicePromptKey } from "./practice-variety";
import { PACK_GEOMETRY_QUESTIONS } from "./geometry-practice-questions";
import { REVIEWED_PRACTICE } from "./reviewed-practice";

const domain = (q: ExamQuestion) =>
  /geometry|trigonometry/i.test(q.skill)
    ? 3
    : /data|problem.solving/i.test(q.skill)
      ? 2
      : /advanced/i.test(q.skill)
        ? 1
        : 0;
const words = (q: ExamQuestion) => q.passage.trim().split(/\s+/).filter(Boolean).length;
const usable = (q: ExamQuestion) =>
  q.input === "number" || (q.choices.length === 4 && new Set(q.choices).size === 4);

/** Applied only to newly started sessions. Saved sessions retain their original questions. */
export function realisticModule(
  questions: ExamQuestion[],
  previous: ExamQuestion[],
  seed: number,
  stage: number,
  hard: boolean,
) {
  if (!questions.length) return questions;
  const section = stage < 2 ? "rw" : "math";
  const module = stage === 1 || stage === 4 ? 2 : 1;
  const candidates = Array.from({ length: 16 }, (_, index) =>
    selectModule(
      section,
      module,
      seed + index * 104729 + stage * 7919,
      [],
      hard ? "hard" : 0,
      REVISED_DYNAMIC_CONTENT,
    ),
  )
    .flat()
    .concat(
      section === "math"
        ? PACK_GEOMETRY_QUESTIONS
        : REVIEWED_PRACTICE.filter((q) => q.section === "rw"),
    )
    .filter(usable);
  const seen = new Set(previous.map(practicePromptKey));
  const families = new Set<string>();
  const counts = [0, 0, 0, 0];
  // Across the two modules this produces 15 Algebra, 16 Advanced Math, 6 Data, 7 Geometry.
  const targets = module === 1 ? [8, 7, 3, 4] : [7, 9, 3, 3];
  const result = questions.map((original, slot) => {
    const desired =
      section === "math" && counts[domain(original)]! >= targets[domain(original)]!
        ? targets.findIndex((limit, index) => counts[index]! < limit)
        : domain(original);
    const category = englishQuestionOrder(original);
    const acceptable = (q: ExamQuestion, checkFamily = true) =>
      usable(q) &&
      !seen.has(practicePromptKey(q)) &&
      (!checkFamily || !families.has(practiceFamily(q))) &&
      (section === "math" ? domain(q) === desired : englishQuestionOrder(q) === category) &&
      (section !== "rw" || category !== 1 || (words(q) >= 40 && words(q) <= 150));
    const replace =
      !acceptable(original) || (section === "rw" && category === 1 && words(original) > 150);
    const matching = candidates.filter(
      (q) => acceptable(q) && q.difficulty === original.difficulty && q.input === original.input,
    );
    const fallback = candidates.filter(
      (q) => acceptable(q) && q.difficulty === original.difficulty,
    );
    const relaxed = candidates.filter(
      (q) => acceptable(q, false) && q.difficulty === original.difficulty,
    );
    const pool = matching.length ? matching : fallback.length ? fallback : relaxed;
    const selected = replace && pool.length ? pool[(seed + slot * 37) % pool.length]! : original;
    seen.add(practicePromptKey(selected));
    families.add(practiceFamily(selected));
    counts[domain(selected)]!++;
    return {
      ...selected,
      id: `realism-v1-${stage}-${slot}-${original.id}-pick-${selected.id}`,
      ...(selected.figure ? { diagramSourceId: selected.diagramSourceId ?? selected.id } : {}),
    };
  });
  return section === "rw"
    ? result.sort((a, b) => englishQuestionOrder(a) - englishQuestionOrder(b))
    : result;
}
