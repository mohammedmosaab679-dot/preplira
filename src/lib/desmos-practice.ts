import {
  LEGACY_DATA_PRACTICE_COUNT,
  DATA_PRACTICE_TOPICS,
  dataFamilyIndices,
  dataPracticeQuestion,
  legacyDataPracticeQuestion,
} from "./desmos-data-practice";
import { TILDE_TOPIC, TILDE_QUESTION_COUNT, tildePracticeQuestion } from "./desmos-tilde-practice";

import {
  SLIDER_TOPIC,
  SLIDER_QUESTION_COUNT,
  sliderPracticeQuestion,
  type DesmosSliderSetup,
} from "./desmos-slider-practice";

const LEGACY_GRAPH_COUNT = 2000;
const LEGACY_TOTAL = LEGACY_GRAPH_COUNT + LEGACY_DATA_PRACTICE_COUNT;
export const DESMOS_QUESTIONS_PER_TOPIC = 1504;
const GRAPH_TOPICS = ["Intersections", "Zeros", "Turning points", "Curves"] as const;
const SOLUTION_TOPIC = "Solution counts";
const CORE_TOPICS = [...GRAPH_TOPICS, ...DATA_PRACTICE_TOPICS, SOLUTION_TOPIC] as const;
export const DESMOS_TOPICS = [...CORE_TOPICS, TILDE_TOPIC, SLIDER_TOPIC] as const;
type Topic = (typeof GRAPH_TOPICS)[number] | typeof SOLUTION_TOPIC;
export type DesmosTopic = (typeof DESMOS_TOPICS)[number];
const MAIN_COUNT = CORE_TOPICS.length * DESMOS_QUESTIONS_PER_TOPIC;
const SLIDER_START = MAIN_COUNT + TILDE_QUESTION_COUNT;
export const DESMOS_PRACTICE_COUNT = SLIDER_START + SLIDER_QUESTION_COUNT;
type Point = [number, number];
type Curve = { entry: string; latex?: string; y: (x: number) => number };
type SolutionCount = 0 | 1 | 2 | "infinitely many";
type Draft = {
  prompt: string;
  curves: Curve[];
  point: Point;
  answer: number | "infinitely many";
  solutionPoints?: Point[];
  slider?: DesmosSliderSetup;
  read: string;
};
type Family = {
  topic: Topic;
  title: string;
  make: (a: number, b: number) => Draft;
};

const shift = (a: number) => (a === 0 ? "x" : a > 0 ? "x-" + a : "x+" + -a);
const line = (m: number, b: number): Curve => ({
  entry: "y=" + m + "x" + (b < 0 ? b : "+" + b),
  y: (x) => m * x + b,
});
const level = (y: number): Curve => ({ entry: "y=" + y, y: () => y });
const parabola = (a: number, b: number, scale = 1): Curve => ({
  entry:
    "y=" +
    (scale === 1 ? "" : scale === -1 ? "-" : scale) +
    "(" +
    shift(a) +
    ")^2" +
    (b < 0 ? b : "+" + b),
  y: (x) => scale * (x - a) ** 2 + b,
});
const root = (a: number, b: number): Curve => ({
  entry: "y=sqrt(" + shift(a) + ")+" + b,
  latex: "y=\\sqrt{" + shift(a) + "}+" + b,
  y: (x) => Math.sqrt(x - a) + b,
});
const abs = (a: number, b: number): Curve => ({
  entry: "y=abs(" + shift(a) + ")+" + b,
  latex: "y=\\left|" + shift(a) + "\\right|+" + b,
  y: (x) => Math.abs(x - a) + b,
});
const exponential = (base: number, a: number, b: number): Curve => ({
  entry: "y=" + base + "^(" + shift(a) + ")" + (b < 0 ? b : "+" + b),
  latex: "y=" + base + "^{" + shift(a) + "}" + (b < 0 ? b : "+" + b),
  y: (x) => base ** (x - a) + b,
});
const readX = "Select the indicated point and use its x-coordinate.";
const readY = "Select the indicated point and use its y-coordinate.";

const families: Family[] = [
  {
    topic: "Intersections",
    title: "Compare two plans",
    make: (a, b) => {
      const fee = 2 * a + b;
      return {
        prompt:
          "Two repair plans charge " +
          (4 * a + fee) +
          " dollars plus $3 per visit, or " +
          fee +
          " dollars plus $7 per visit. At how many visits will their costs match?",
        curves: [line(3, 4 * a + fee), line(7, fee)],
        point: [a, 7 * a + fee],
        answer: a,
        read: readX,
      };
    },
  },
  {
    topic: "Intersections",
    title: "Find the cost at a tie",
    make: (a, b) => {
      return {
        prompt:
          "One print shop charges " +
          (b + 5 * a) +
          " cents plus 4 cents per page. Another charges " +
          b +
          " cents plus 9 cents per page. What is the total cost in cents when the two shops charge the same amount?",
        curves: [line(4, b + 5 * a), line(9, b)],
        point: [a, 9 * a + b],
        answer: 9 * a + b,
        read: readY,
      };
    },
  },
  {
    topic: "Intersections",
    title: "Balance a quadratic and a line",
    make: (a, b) => {
      const curve = parabola(a, b);
      const other = line(3, b - 3 * a);
      return {
        prompt:
          "A parabola has equation " +
          curve.entry +
          ". Its graph meets the line " +
          other.entry +
          " twice. What is the greater x-coordinate of the two intersections?",
        curves: [curve, other],
        point: [a + 3, b + 9],
        answer: a + 3,
        read: "Select the rightmost intersection and read its x-coordinate.",
      };
    },
  },
  {
    topic: "Intersections",
    title: "Compare two growth models",
    make: (a, b) => {
      const first = exponential(2, a, b);
      const second = exponential(4, a, b - 2);
      return {
        prompt:
          "What is the x-coordinate of the point where the graphs of " +
          first.entry +
          " and " +
          second.entry +
          " intersect in the xy-plane?",
        curves: [first, second],
        point: [a + 1, b + 2],
        answer: a + 1,
        read: readX,
      };
    },
  },
  {
    topic: "Intersections",
    title: "Square-root growth target",
    make: (a, b) => {
      const curve = root(a, b);
      return {
        prompt:
          "A model follows " +
          curve.entry +
          " for x at least " +
          a +
          ". What value of x gives an output of " +
          (b + 2) +
          "?",
        curves: [curve, level(b + 2)],
        point: [a + 4, b + 2],
        answer: a + 4,
        read: readX,
      };
    },
  },
  {
    topic: "Zeros",
    title: "Find a right-hand zero",
    make: (a, b) => {
      const radius = b + 1;
      const curve = parabola(a, -(radius ** 2));
      return {
        prompt:
          "The graph of " + curve.entry + " has two x-intercepts. What is the greater x-intercept?",
        curves: [curve, level(0)],
        point: [a + radius, 0],
        answer: a + radius,
        read: "Select the rightmost point on the x-axis and read its x-coordinate.",
      };
    },
  },
  {
    topic: "Zeros",
    title: "Recover the launch time",
    make: (a, b) => {
      const curve = parabola(a + b, b * b, -1);
      return {
        prompt:
          "An object's height at time x is modeled by " +
          curve.entry +
          ". The object leaves the ground, reaches a maximum, and lands later. At what time does the object leave the ground?",
        curves: [curve, level(0)],
        point: [a, 0],
        answer: a,
        read: "The earlier intercept marks the launch. Select it and read the time.",
      };
    },
  },
  {
    topic: "Zeros",
    title: "Find when a decline crosses zero",
    make: (a, b) => {
      const m = b + 1;
      const curve = line(-m, m * a);
      return {
        prompt:
          "A balance is modeled by " +
          curve.entry +
          ", where x is the number of months. After how many months does the balance reach zero?",
        curves: [curve, level(0)],
        point: [a, 0],
        answer: a,
        read: readX,
      };
    },
  },
  {
    topic: "Zeros",
    title: "Identify the middle root",
    make: (a, b) => {
      const curve = {
        entry: "y=(" + shift(a - 1) + ")(" + shift(a) + ")(" + shift(a + b) + ")",
        y: (x: number) => (x - a + 1) * (x - a) * (x - a - b),
      };
      return {
        prompt:
          "The graph of " +
          curve.entry +
          " crosses the x-axis at three distinct points. What is the middle x-intercept?",
        curves: [curve, level(0)],
        point: [a, 0],
        answer: a,
        read: "Of the three x-intercepts, select the one in the middle.",
      };
    },
  },
  {
    topic: "Zeros",
    title: "Find a rational function's intercept",
    make: (a, b) => {
      const numerator = shift(a);
      const denominator = shift(a - b);
      const curve = {
        entry: "y=(" + numerator + ")/(" + denominator + ")",
        latex: "y=\\frac{" + numerator + "}{" + denominator + "}",
        y: (x: number) => (Math.abs(x - a + b) < 0.01 ? NaN : (x - a) / (x - a + b)),
      };
      return {
        prompt: "At what x-value does " + curve.entry + " cross the x-axis?",
        curves: [curve, level(0)],
        point: [a, 0],
        answer: a,
        read: "Select the intercept and read its x-coordinate. A break in the graph marks an undefined input.",
      };
    },
  },
  {
    topic: "Turning points",
    title: "Locate a minimum cost",
    make: (a, b) => {
      const curve = parabola(a, b, 2);
      return {
        prompt:
          "A cost model is " +
          curve.entry +
          ", where x is the order size in hundreds. At what order size, in hundreds, is the cost smallest?",
        curves: [curve],
        point: [a, b],
        answer: a,
        read: "Select the lowest point. Its x-coordinate is the order size.",
      };
    },
  },
  {
    topic: "Turning points",
    title: "Estimate peak height",
    make: (a, b) => {
      const curve = parabola(a, 4 * a * a + b, -4);
      return {
        prompt:
          "The height in meters of a launched ball is modeled by " +
          curve.entry +
          ". What is the maximum height in meters?",
        curves: [curve],
        point: [a, 4 * a * a + b],
        answer: 4 * a * a + b,
        read: "Select the highest point and read its height from the y-coordinate.",
      };
    },
  },
  {
    topic: "Turning points",
    title: "Use a vertex to recover a time",
    make: (a, b) => {
      const curve = {
        entry: "y=-2x^2+" + 4 * a + "x+" + b,
        y: (x: number) => -2 * x * x + 4 * a * x + b,
      };
      return {
        prompt:
          "A fountain jet follows " +
          curve.entry +
          ", where x is horizontal distance in meters. How far horizontally from the nozzle does it reach its highest point?",
        curves: [curve],
        point: [a, 2 * a * a + b],
        answer: a,
        read: "Select the vertex and read its horizontal coordinate.",
      };
    },
  },
  {
    topic: "Turning points",
    title: "Minimize an absolute difference",
    make: (a, b) => {
      const curve = abs(a, b);
      return {
        prompt:
          "A sensor penalty at setting x is modeled by " +
          curve.entry +
          ". What is the smallest possible penalty?",
        curves: [curve],
        point: [a, b],
        answer: b,
        read: "Select the corner of the V and read its y-coordinate.",
      };
    },
  },
  {
    topic: "Turning points",
    title: "Find a tangency",
    make: (a, b) => {
      const curve = parabola(a, b);
      return {
        prompt:
          "The parabola " +
          curve.entry +
          " touches a horizontal line at just one point. What is the y-value of that line?",
        curves: [curve, level(b)],
        point: [a, b],
        answer: b,
        read: "The horizontal line touches at the vertex. Select that point and read its y-coordinate.",
      };
    },
  },
  {
    topic: "Curves",
    title: "Reach a population target",
    make: (a, b) => {
      const curve = exponential(3, a, b);
      return {
        prompt:
          "A population model is " +
          curve.entry +
          ". What value of x makes the population " +
          (b + 27) +
          "?",
        curves: [curve, level(b + 27)],
        point: [a + 3, b + 27],
        answer: a + 3,
        read: readX,
      };
    },
  },
  {
    topic: "Curves",
    title: "Read an absolute value threshold",
    make: (a, b) => {
      const curve = abs(a, b);
      const spread = (b % 4) + 3;
      return {
        prompt:
          "The graph of " +
          curve.entry +
          " reaches a height of " +
          (b + spread) +
          " at two inputs. What is the smaller input?",
        curves: [curve, level(b + spread)],
        point: [a - spread, b + spread],
        answer: a - spread,
        read: "Select the left intersection and read its x-coordinate.",
      };
    },
  },
  {
    topic: "Curves",
    title: "Find a point on a semicircle",
    make: (a, b) => {
      const radius = 5 * b;
      const expression = radius * radius + "-(" + shift(a) + ")^2";
      const curve = {
        entry: "y=sqrt(" + expression + ")",
        latex: "y=\\sqrt{" + expression + "}",
        y: (x: number) => Math.sqrt(radius * radius - (x - a) ** 2),
      };
      return {
        prompt:
          "A semicircular arch follows " +
          curve.entry +
          ". The arch reaches a height of " +
          4 * b +
          " at two points. What is the greater x-coordinate of those points?",
        curves: [curve, level(4 * b)],
        point: [a + 3 * b, 4 * b],
        answer: a + 3 * b,
        read: "Select the intersection to the right of the arch's peak and read its x-coordinate.",
      };
    },
  },
  {
    topic: "Curves",
    title: "Find a decreasing model's threshold",
    make: (a, b) => {
      const curve = {
        entry: "y=64(1/2)^(" + shift(a) + ")+" + b,
        latex: "y=64\\left(\\frac{1}{2}\\right)^{" + shift(a) + "}+" + b,
        y: (x: number) => 64 * 0.5 ** (x - a) + b,
      };
      return {
        prompt:
          "The resale value, in hundreds of dollars, is modeled by " +
          curve.entry +
          ". When does the model reach " +
          (b + 8) +
          " hundred dollars?",
        curves: [curve, level(b + 8)],
        point: [a + 3, b + 8],
        answer: a + 3,
        read: readX,
      };
    },
  },
  {
    topic: "Curves",
    title: "Compare a reciprocal model and a line",
    make: (a, b) => {
      const denominator = shift(a);
      const curve = {
        entry: "y=" + 6 * b + "/(" + denominator + ")",
        latex: "y=\\frac{" + 6 * b + "}{" + denominator + "}",
        y: (x: number) => (6 * b) / (x - a),
      };
      return {
        prompt:
          "For x greater than " +
          a +
          ", at what x-value does " +
          curve.entry +
          " reach " +
          2 * b +
          "?",
        curves: [curve, level(2 * b)],
        point: [a + 3, 2 * b],
        answer: a + 3,
        read: "Use the intersection on the positive branch to the right of the vertical asymptote.",
      };
    },
  },
];

const countPrompt = "How many solutions does the system of equations have?";
function solutionCount(
  curves: Curve[],
  point: Point,
  answer: SolutionCount,
  solutionPoints: Point[],
  read: string,
): Draft {
  return {
    curves,
    point,
    answer,
    solutionPoints,
    read,
    prompt:
      "Consider the system consisting of the equations " +
      curves.map((curve) => curve.entry).join(" and ") +
      ". " +
      countPrompt,
  };
}

families.push(
  {
    topic: SOLUTION_TOPIC,
    title: "Compare two linear equations",
    make: (a, b) =>
      solutionCount(
        [line(a, b), line(a + 1, b - 2)],
        [2, 2 * a + b],
        1,
        [[2, 2 * a + b]],
        "The lines have different slopes. They cross once, so the system has exactly one solution.",
      ),
  },
  {
    topic: SOLUTION_TOPIC,
    title: "Compare lines with the same slope",
    make: (a, b) =>
      solutionCount(
        [line(a, b), line(a, b + 3)],
        [0, b + 1.5],
        0,
        [],
        "The lines have the same slope and different y-intercepts. They are parallel and never intersect.",
      ),
  },
  {
    topic: SOLUTION_TOPIC,
    title: "Compare two forms of a linear equation",
    make: (a, b) => {
      const original = line(a, b);
      const equivalent = { ...original, entry: "3y=" + 3 * a + "x+" + 3 * b };
      return solutionCount(
        [original, equivalent],
        [0, b],
        "infinitely many",
        [],
        "Divide every term in the second equation by 3. Both equations describe the same line. Every point on that line solves the system.",
      );
    },
  },
  {
    topic: SOLUTION_TOPIC,
    title: "Compare a parabola and a horizontal line",
    make: (a, b) =>
      solutionCount(
        [parabola(a, b), level(b + 4)],
        [a, b + 4],
        2,
        [
          [a - 2, b + 4],
          [a + 2, b + 4],
        ],
        "The line is above the vertex of the upward-opening parabola. It intersects once on each side.",
      ),
  },
  {
    topic: SOLUTION_TOPIC,
    title: "Count intersections when graphs touch",
    make: (a, b) =>
      solutionCount(
        [parabola(a, b, -1), level(b)],
        [a, b],
        1,
        [[a, b]],
        "The line touches the downward-opening parabola at its vertex. There is only one point of intersection.",
      ),
  },
  {
    topic: SOLUTION_TOPIC,
    title: "Compare a minimum with a horizontal line",
    make: (a, b) =>
      solutionCount(
        [parabola(a, b), level(b - 3)],
        [a, b],
        0,
        [],
        "The horizontal line is below the minimum value of the parabola. The two graphs do not meet.",
      ),
  },
);

function graphQuestion(index: number, variant: number) {
  const family = families[index]!;
  const [a, b] =
    variant < 100
      ? [2 + (variant % 10), 1 + Math.floor(variant / 10)]
      : [12 + ((variant - 100) % 40), 1 + Math.floor((variant - 100) / 40)];
  const draft = family.make(a, b);
  return { ...draft, title: family.title, topic: family.topic, method: "graph" as const };
}

function isGraphTopic(topic: DesmosTopic): topic is Topic {
  return topic === SOLUTION_TOPIC || GRAPH_TOPICS.some((value) => value === topic);
}

const legacyGraphFamilyCount = 20;
const topicNumbers = new Map<DesmosTopic, number[]>(DESMOS_TOPICS.map((topic) => [topic, []]));
for (let id = 1; id <= LEGACY_TOTAL; id++) {
  const topic =
    id <= LEGACY_GRAPH_COUNT
      ? families[(id - 1) % legacyGraphFamilyCount]!.topic
      : legacyDataPracticeQuestion(id - LEGACY_GRAPH_COUNT - 1).topic;
  topicNumbers.get(topic)!.push(id);
}

const additions: { topic: DesmosTopic; family: number; variant: number }[] = [];
for (const topic of CORE_TOPICS) {
  const graph = isGraphTopic(topic);
  const indices = graph
    ? families.flatMap((family, index) => (family.topic === topic ? [index] : []))
    : dataFamilyIndices(topic);
  const numbers = topicNumbers.get(topic)!;
  const missing = DESMOS_QUESTIONS_PER_TOPIC - numbers.length;
  for (let index = 0; index < missing; index++) {
    additions.push({
      topic,
      family: indices[index % indices.length]!,
      variant: 100 + Math.floor(index / indices.length),
    });
    numbers.push(LEGACY_TOTAL + additions.length);
  }
}
topicNumbers.set(
  TILDE_TOPIC,
  Array.from({ length: TILDE_QUESTION_COUNT }, (_, index) => MAIN_COUNT + index + 1),
);

topicNumbers.set(
  SLIDER_TOPIC,
  Array.from({ length: SLIDER_QUESTION_COUNT }, (_, index) => SLIDER_START + index + 1),
);

function tildeQuestion(id: number) {
  return {
    table: undefined,
    headers: undefined,
    ...tildePracticeQuestion(id - MAIN_COUNT - 1),
    id,
  };
}

export function desmosPracticeQuestion(number: number) {
  const id = Math.min(DESMOS_PRACTICE_COUNT, Math.max(1, Math.trunc(number) || 1));
  if (id > SLIDER_START)
    return { ...sliderPracticeQuestion(id - SLIDER_START - 1), solutionPoints: undefined, id };
  if (id > MAIN_COUNT) return tildeQuestion(id);
  if (id <= LEGACY_GRAPH_COUNT) {
    return {
      ...graphQuestion(
        (id - 1) % legacyGraphFamilyCount,
        Math.floor((id - 1) / legacyGraphFamilyCount),
      ),
      id,
    };
  }
  if (id <= LEGACY_TOTAL) return { ...legacyDataPracticeQuestion(id - LEGACY_GRAPH_COUNT - 1), id };
  const added = additions[id - LEGACY_TOTAL - 1]!;
  const question = isGraphTopic(added.topic)
    ? graphQuestion(added.family, added.variant)
    : dataPracticeQuestion(added.family, added.variant);
  return { ...question, id };
}

export function desmosPracticeNumbers(topic: DesmosTopic): readonly number[] {
  return topicNumbers.get(topic)!;
}

export function desmosAnswerMatches(input: string, answer: Draft["answer"]) {
  const trimmed = input.trim();
  if (answer === "infinitely many") {
    return /^(?:∞|infinite(?:\s+solutions)?|infinitely\s+many(?:\s+solutions)?)$/i.test(trimmed);
  }
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:\s*\/\s*[+-]?\d+)?$/.test(trimmed)) return false;
  const [numerator = "", denominator = "1"] = trimmed.split("/");
  return Math.abs(Number(numerator) / Number(denominator) - answer) < 0.00001;
}
