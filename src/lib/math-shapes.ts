import { COMPARISON_MATH } from "./comparison-math";
import { GRAPH_QUESTION_SHAPES } from "./graph-question-shapes";
import { REASONING_MATH } from "./reasoning-math";
import { calibrateMathDemand } from "./exam-selection";
import { REFINED_MATH_FAMILIES } from "./refined-math-families";
import { rendersDiagram } from "@/components/GeometryDiagram";
import type { Difficulty, ExamFigure, ExamQuestion } from "./exam-bank";
import { freshMultiStepFamilies } from "./fresh-exam";
import { FRESH_MATH_ONE } from "./fresh-exam-parts";
import { mathDomain } from "./realism-audit";
import { SAT_STYLE_FIGURE_SHAPES, satStyleMathFigureShape } from "./sat-style-math";
import { SHAPE_FAMILIES, type FamilyRandom } from "./sat-style-math-families";

/**
 * A catalog of Math "shapes": question templates that differ in more than their numbers. The
 * realism pass picks shapes per exam in a seeded order, so different exams use different shapes
 * and a shape never appears twice in one exam.
 */
export type MathShape = {
  key: string;
  domain: 0 | 1 | 2 | 3;
  figure: boolean;
  difficulties: Set<Difficulty>;
  make: (variant: number, difficulty: Difficulty, typed: boolean) => ExamQuestion | undefined;
};

const MATH_SKILLS = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
] as const;

/** Prompt with numbers, single-letter variables and money blanked out. */
export function promptShape(prompt: string) {
  return prompt
    .replace(/\$?[−-]?\d+(?:[.,]\d+)?%?/g, "#")
    .replace(/\b[a-zA-Z]\b/g, "v")
    .replace(/\b(dollars?|cents?)\b/g, "$")
    .replace(/\s+/g, " ")
    .slice(0, 60);
}
export function mathShapeKey(q: Pick<ExamQuestion, "id" | "prompt">) {
  const family = /satfam~([^~]+)~/.exec(q.id);
  if (family) return family[1]!;
  const figure = /sat-style-math-(\d)-(\d+)-/.exec(q.id);
  if (figure) return `figure-${figure[1]}-${figure[2]}`;
  return promptShape(q.prompt);
}

function random(seed: number): FamilyRandom {
  let state = seed >>> 0 || 1;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return (state ^ (state >>> 15)) >>> 0;
  };
  for (let i = 0; i < 6; i++) next();
  return {
    int: (min, max) => min + (next() % (max - min + 1)),
    pick: (items) => items[next() % items.length]!,
  };
}

type Draft = {
  passage?: string;
  figure?: ExamFigure;
  prompt: string;
  answer: number | string;
  wrong: (number | string)[];
  explanation: string;
};
const numeric = /^-?\d+(\.\d+)?$|^-?\d+\/\d+$/;

function fromDraft(
  draft: Draft,
  r: FamilyRandom,
  id: string,
  domain: number,
  difficulty: Difficulty,
  typed: boolean,
): ExamQuestion | undefined {
  const answer = String(draft.answer);
  if (!answer || answer === "NaN" || answer.includes("undefined")) return undefined;
  const base = {
    id,
    section: "math" as const,
    skill: MATH_SKILLS[domain]!,
    passage: draft.passage ?? "",
    ...(draft.figure ? { figure: draft.figure } : {}),
    prompt: draft.prompt,
    explanation: draft.explanation,
    difficulty,
  };
  if (typed && numeric.test(answer)) return { ...base, choices: [], answer, input: "number" };
  const options = [answer];
  for (const item of draft.wrong) {
    let text = String(item);
    for (let bump = 1; options.includes(text) && bump < 20; bump++) {
      text =
        typeof item === "number"
          ? String(Number((item + bump).toFixed(3)))
          : `${item}${" ".repeat(bump)}`;
    }
    if (!options.includes(text)) options.push(text);
    if (options.length === 4) break;
  }
  if (options.length < 4) return undefined;
  for (let i = 3; i > 0; i--) {
    const j = r.int(0, i);
    [options[i], options[j]] = [options[j]!, options[i]!];
  }
  return { ...base, choices: options, answer: String(options.indexOf(answer)), input: "choice" };
}

export function familyShape(
  id: string,
  domain: 0 | 1 | 2 | 3,
  difficulty: Difficulty,
  make: (r: FamilyRandom) => Draft,
): MathShape {
  return {
    key: id,
    domain,
    figure: false,
    difficulties: new Set([difficulty]),
    make: (variant, _difficulty, typed) => {
      const r = random(variant);
      try {
        return fromDraft(make(r), r, `satfam~${id}~${variant}`, domain, difficulty, typed);
      } catch {
        return undefined;
      }
    },
  };
}

let catalog: MathShape[][] | undefined;

/** Shapes by domain: bank groups plus generator families. Built once, lazily. */
export function mathShapes(bank: ExamQuestion[], refined: boolean | 5 | 6 = false): MathShape[][] {
  if (refined) {
    const base = mathShapes(bank);
    const next = base.map((shapes) =>
      shapes.map((shape) => {
        if (!shape.key.startsWith("figure-")) return shape;
        return {
          ...shape,
          make: (variant: number, difficulty: Difficulty, typed: boolean) => {
            const q = shape.make(variant, difficulty, typed);
            if (!q) return q;
            // Reading one value from a graph or substituting into a supplied line is medium practice.
            if (
              /predicted by the line of best fit|area of the shaded sector|slope of the line of best fit/i.test(
                q.prompt,
              )
            )
              return { ...q, difficulty: "standard" as const };
            return q;
          },
        };
      }),
    );
    for (const f of [
      ...REFINED_MATH_FAMILIES,
      ...(refined === 6 ? COMPARISON_MATH : []),
      ...(refined === 5 || refined === 6 ? REASONING_MATH : []),
    ]) {
      const shape = familyShape(f.id, f.domain, f.difficulty, f.make);
      shape.figure = Boolean(f.make(random(1)).figure);
      next[f.domain]!.push(shape);
    }
    if (refined === 6) for (const shape of GRAPH_QUESTION_SHAPES) next[shape.domain]!.push(shape);
    return refined === 5 || refined === 6
      ? next.map((shapes) =>
          shapes.map((shape) => ({
            ...shape,
            make: (variant: number, difficulty: Difficulty, typed: boolean) => {
              const q = shape.make(variant, difficulty, typed);
              if (!q) return undefined;
              if (refined === 6 && q.id.includes("v5-tetrahedron-density"))
                return {
                  ...q,
                  prompt: q.prompt.replace(
                    "of its longest edge?",
                    "of the longest of these three perpendicular edges?",
                  ),
                  explanation: q.explanation.replace(
                    "the longest edge is",
                    "the longest of the three perpendicular edges is",
                  ),
                };
              if (
                refined === 6 &&
                /x-intercepts.*are opposites after the graph is shifted/.test(q.prompt)
              ) {
                const equation = q.prompt.match(/y = (.*?) are opposites/)?.[1];
                if (equation)
                  return calibrateMathDemand({
                    ...q,
                    prompt: `The graph of y = ${equation} intersects the x-axis at two points whose horizontal distance is 5 units. What is 4k?`,
                  });
              }
              return calibrateMathDemand(q);
            },
          })),
        )
      : next;
  }
  if (catalog) return catalog;
  const byDomain: MathShape[][] = [[], [], [], []];
  const groups = new Map<string, ExamQuestion[]>();
  for (const q of bank) {
    const key = `${mathDomain(q)}|${promptShape(q.prompt)}|${rendersDiagram(q) ? "F" : ""}`;
    groups.set(key, [...(groups.get(key) ?? []), q]);
  }
  for (const [key, list] of groups) {
    const domain = mathDomain(list[0]!);
    byDomain[domain]!.push({
      key: promptShape(list[0]!.prompt),
      domain,
      figure: key.endsWith("|F"),
      difficulties: new Set(list.map((q) => q.difficulty)),
      make: (variant, difficulty) => {
        const matching = list.filter((q) => q.difficulty === difficulty);
        const pool = matching.length ? matching : list;
        return pool[variant % pool.length];
      },
    });
  }
  for (const family of SHAPE_FAMILIES) {
    byDomain[family.domain]!.push(
      familyShape(family.id, family.domain, family.difficulty, family.make),
    );
  }
  for (const family of FRESH_MATH_ONE) {
    const domain = mathDomain({ skill: family.skill } as ExamQuestion);
    byDomain[domain]!.push(familyShape(`one-${family.id}`, domain, "standard", family.make));
  }
  for (const family of freshMultiStepFamilies()) {
    const domain = mathDomain({ skill: family.skill } as ExamQuestion);
    byDomain[domain]!.push(familyShape(`multi-${family.id}`, domain, "advanced", family.make));
  }
  for (const domain of [2, 3] as const) {
    const count = SAT_STYLE_FIGURE_SHAPES[domain];
    for (let index = 0; index < count; index++) {
      byDomain[domain]!.push({
        key: `figure-${domain}-${10 + index}`,
        domain,
        figure: true,
        difficulties: new Set(["foundation", "standard", "advanced"]),
        make: (variant) => satStyleMathFigureShape(domain, index, variant),
      });
    }
  }
  return (catalog = byDomain);
}
