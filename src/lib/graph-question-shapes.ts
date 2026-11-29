import type { ExamFigure, ExamQuestion } from "./exam-bank";
import type { MathShape } from "./math-shapes";
import { mathHash } from "./varied-math";

type Plot = Extract<ExamFigure, { kind: "coordinate" }>;
const line = (slope: number, intercept: number): Plot => ({
  kind: "coordinate",
  xRange: [-6, 6],
  yRange: [-6, 6],
  plots: [
    {
      points: [
        [-6, -6 * slope + intercept],
        [6, 6 * slope + intercept],
      ],
    },
  ],
  description: `Coordinate graph of a line with slope ${slope} and y-intercept ${intercept}.`,
});
const signed = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
function graphChoices(
  id: string,
  seed: number,
  prompt: string,
  figures: Plot[],
  explanation: string,
  difficulty: ExamQuestion["difficulty"],
): ExamQuestion {
  const shift = mathHash(seed) % 4;
  const ordered = [...figures.slice(shift), ...figures.slice(0, shift)];
  return {
    id,
    section: "math",
    skill: "Algebra",
    passage: "",
    prompt,
    choices: ["Graph A", "Graph B", "Graph C", "Graph D"],
    choiceFigures: ordered,
    answer: String((4 - shift) % 4),
    explanation,
    difficulty,
    input: "choice",
  };
}

export const GRAPH_QUESTION_SHAPES: MathShape[] = [
  {
    key: "graph6-half-plane",
    domain: 0,
    figure: true,
    difficulties: new Set(["foundation"]),
    make: (seed) => {
      const k = 1 + (mathHash(seed) % 3),
        positive = mathHash(seed + 1) % 2 === 0,
        inclusive = mathHash(seed + 2) % 2 === 0;
      const figure = (pos: boolean, dashed: boolean, axis: "x" | "y" = "y"): Plot => ({
        kind: "coordinate",
        xRange: [-6, 6],
        yRange: [-6, 6],
        plots: [
          {
            points:
              axis === "y"
                ? [
                    [-6, k],
                    [6, k],
                  ]
                : [
                    [k, -6],
                    [k, 6],
                  ],
            dashed,
          },
        ],
        shade: { axis, value: k, positive: pos },
        description: `A ${dashed ? "dashed" : "solid"} ${axis === "y" ? "horizontal" : "vertical"} boundary at ${axis} = ${k}, with the ${axis === "y" ? (pos ? "upper" : "lower") : pos ? "right" : "left"} half-plane shaded.`,
      });
      return graphChoices(
        `satfam~graph6-half-plane~${seed}`,
        seed,
        `Which graph represents all solutions to y ${positive ? (inclusive ? "≥" : ">") : inclusive ? "≤" : "<"} ${k}?`,
        [
          figure(positive, !inclusive),
          figure(!positive, !inclusive),
          figure(positive, inclusive),
          figure(positive, !inclusive, "x"),
        ],
        `The boundary is the horizontal line y = ${k}. Shade ${positive ? "above" : "below"} it and use a ${inclusive ? "solid line because equality is included" : "dashed line because equality is excluded"}.`,
        "foundation",
      );
    },
  },
  {
    key: "graph6-line-equation",
    domain: 0,
    figure: true,
    difficulties: new Set(["standard"]),
    make: (seed) => {
      const m = 1 + (mathHash(seed) % 2),
        b = 1 + (mathHash(seed + 13) % 3);
      return graphChoices(
        `satfam~graph6-line-equation~${seed}`,
        seed,
        `Which graph represents the equation y = ${m}x + ${b}?`,
        [line(m, b), line(-m, b), line(m, -b), m === b ? line(m, b + 2) : line(b, -m)],
        `The y-intercept is ${b}. Moving 1 unit right increases y by ${m}. The correct line has both features.`,
        "standard",
      );
    },
  },
  {
    key: "graph6-transformed-line",
    domain: 0,
    figure: true,
    difficulties: new Set(["advanced"]),
    make: (seed) => {
      const m = 1 + (mathHash(seed) % 2),
        b = 1 + (mathHash(seed + 3) % 2),
        h = 1 + (mathHash(seed + 7) % 2),
        k = 1 + (mathHash(seed + 11) % 2),
        intercept = m * h - b + k;
      const alternatives = [
        line(-m, intercept),
        line(m, intercept),
        line(-m, -m * h - b + k),
        line(-m, m * h + b + k),
      ];
      return graphChoices(
        `satfam~graph6-transformed-line~${seed}`,
        seed,
        `For f(x) = ${m}x + ${b}, the function g is defined by g(x) = −f(x − ${h}) + ${k}. Which graph represents g?`,
        alternatives,
        `Substitute into f before applying the negative sign: g(x) = −[${m}(x − ${h}) + ${b}] + ${k} = −${m}x ${signed(intercept)}. Thus the slope is ${-m} and the y-intercept is ${intercept}.`,
        "advanced",
      );
    },
  },
  {
    key: "graph6-quadratic-equation",
    domain: 1,
    figure: true,
    difficulties: new Set(["standard"]),
    make: (seed) => {
      const h = 1 + (mathHash(seed) % 2),
        k = 1 + (mathHash(seed + 3) % 2),
        a = 1 + (mathHash(seed + 7) % 2);
      const points = Array.from({ length: 81 }, (_, i) => {
        const x = -4 + i / 10;
        return [x, a * (x - h) ** 2 + k] as [number, number];
      });
      const choices = [
        `${a}(x − ${h})² + ${k}`,
        `${a}(x + ${h})² + ${k}`,
        `−${a}(x − ${h})² + ${k}`,
        `${a}(x − ${h})² − ${k}`,
      ];
      const shift = mathHash(seed + 17) % 4;
      return {
        id: `satfam~graph6-quadratic-equation~${seed}`,
        section: "math",
        skill: "Advanced Math",
        difficulty: "standard",
        passage: "",
        prompt: "Which expression defines the function shown in the graph?",
        choices: [...choices.slice(shift), ...choices.slice(0, shift)],
        answer: String((4 - shift) % 4),
        explanation: `The vertex is (${h}, ${k}), and the parabola opens upward. At x = ${h + 1}, y = ${k + a}, so the leading coefficient is ${a}.`,
        input: "choice",
        figure: {
          kind: "coordinate",
          xRange: [-6, 6],
          yRange: [-6, 6],
          plots: [{ points }],
          dots: [
            [h, k],
            [h + 1, k + a],
          ],
          description: `An upward-opening parabola with vertex (${h}, ${k}), passing through (${h + 1}, ${k + a}).`,
        },
      };
    },
  },
  {
    key: "graph6-residual-comparison",
    domain: 2,
    figure: true,
    difficulties: new Set(["advanced"]),
    make: (seed, _difficulty, typed) => {
      const b = (mathHash(seed) % 2) + 1,
        x1 = 2 + (mathHash(seed + 4) % 3),
        x2 = x1 + 3 + (mathHash(seed + 8) % 2);
      const e1 = 1 + (mathHash(seed + 12) % 3),
        e2 = -(1 + (mathHash(seed + 16) % 3));
      const first = x1 + b + e1,
        second = x2 + b + e2,
        answer = e1 - e2;
      const wrong = [e1 + e2, -answer, answer + 2];
      const shift = mathHash(seed + 20) % 4;
      const choices = [String(answer), ...wrong.map(String)];
      return {
        id: `satfam~graph6-residual-comparison~${seed}`,
        section: "math",
        skill: "Problem-Solving and Data Analysis",
        difficulty: "advanced",
        passage: "",
        prompt: `The scatterplot includes the line y = x + ${b}. A residual is the observed y-value minus the value predicted by the line. What is the residual at x = ${x1} minus the residual at x = ${x2}?`,
        choices: typed ? [] : [...choices.slice(shift), ...choices.slice(0, shift)],
        answer: typed ? String(answer) : String((4 - shift) % 4),
        input: typed ? "number" : "choice",
        explanation: `At x = ${x1}, the observed value is ${first} and the prediction is ${x1 + b}, so the residual is ${e1}. At x = ${x2}, the observed value is ${second} and the prediction is ${x2 + b}, so the residual is ${e2}. Subtracting gives ${answer}.`,
        figure: {
          kind: "coordinate",
          xRange: [0, 12],
          yRange: [0, 12],
          plots: [
            {
              points: [
                [0, b],
                [12, 12 + b],
              ],
            },
          ],
          dots: [
            [0, b + 1],
            [x1, first],
            [x2, second],
            [10, 10 + b],
          ],
          description: `Scatterplot with points (0, ${b + 1}), (${x1}, ${first}), (${x2}, ${second}), and (10, ${10 + b}), with comparison line y = x + ${b}.`,
        },
      };
    },
  },
];
