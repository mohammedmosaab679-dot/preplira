export const SLIDER_TOPIC = "Slider Intersections";
export const SLIDER_QUESTION_COUNT = 1550;

type Point = [number, number];
type Equation = { entry: string; latex?: string; y: (x: number, k: number) => number };

export type DesmosSliderSetup = {
  name: "k";
  start: number;
  min: number;
  max: number;
  step: number;
  instruction: string;
  bounds: { left: number; right: number; bottom: number; top: number };
};

type SliderDraft = {
  title: string;
  goal: string;
  equations: [Equation, Equation];
  answer: number;
  point: Point;
  reasoning: string;
  instruction: string;
};

const term = (value: number) => (value < 0 ? String(value) : "+" + value);
const shift = (a: number) => (a === 0 ? "x" : "x" + term(-a));
const t = (a: number) => "(" + shift(a) + ")";
const line = (entry: string, y: Equation["y"]): Equation => ({ entry: "y=" + entry, y });
const level = line("k", (_, k) => k);

const families: ((a: number, b: number, d: number) => SliderDraft)[] = [
  (a, b) => ({
    title: "Touch the vertex",
    goal: "Adjust k until the parabola and the horizontal line have exactly one point of intersection.",
    equations: [line(t(a) + "^2" + term(b), (x) => (x - a) ** 2 + b), level],
    answer: b,
    point: [a, b],
    reasoning: `An upward-opening parabola has exactly one intersection with a horizontal line at its minimum. The vertex is (${a}, ${b}), so k = ${b}.`,
    instruction:
      "Move k up from below the vertex. Stop when there is one contact point before the line crosses both branches.",
  }),
  (a, b) => ({
    title: "Make a rising line tangent",
    goal: "Use the slider k to make the two graphs meet at exactly one point.",
    equations: [
      line("-" + t(a) + "^2" + term(b), (x) => -((x - a) ** 2) + b),
      line("2" + t(a) + "+k", (x, k) => 2 * (x - a) + k),
    ],
    answer: b + 1,
    point: [a - 1, b - 1],
    reasoning: `Let t = x − (${a}). Equating the expressions gives (t + 1)² = ${b + 1} − k. One solution occurs when the right side is zero.`,
    instruction:
      "Raise the line until the two intersections merge on the left side of the parabola.",
  }),
  (a, b) => ({
    title: "Meet the absolute-value vertex",
    goal: "Find the value of k for which the absolute-value graph and the line intersect exactly once.",
    equations: [
      {
        ...line("2|" + shift(a) + "|" + term(b), (x) => 2 * Math.abs(x - a) + b),
        latex: "y=2\\left|" + shift(a) + "\\right|" + term(b),
      },
      line("x+k", (x, k) => x + k),
    ],
    answer: b - a,
    point: [a, b],
    reasoning: `Because the line's slope is between the slopes of the two branches, a single crossing occurs only at the corner. The line must satisfy ${b} = ${a} + k.`,
    instruction:
      "Slide the line until it just meets the corner. Above that corner it crosses the two different branches.",
  }),
  (a, b, d) => ({
    title: "Move the right intersection",
    goal: `Slide the parabola horizontally until its rightmost intersection with the line has x-coordinate ${a}. What is k?`,
    equations: [
      line("(x-k)^2" + term(b), (x, k) => (x - k) ** 2 + b),
      line(String(b + d * d), () => b + d * d),
    ],
    answer: a - d,
    point: [a, b + d * d],
    reasoning: `Both intersections are ${d} units from the axis x = k. The rightmost is x = k + ${d}, so set k + ${d} = ${a}.`,
    instruction: "Drag k and click the intersection on the right branch to check its x-coordinate.",
  }),
  (a, b, d) => ({
    title: "Set the gap between crossings",
    goal: `Adjust k until the two intersections are ${2 * d} units apart horizontally. What is k?`,
    equations: [line(t(a) + "^2+k", (x, k) => (x - a) ** 2 + k), line(String(b), () => b)],
    answer: b - d * d,
    point: [a + d, b],
    reasoning: `The crossings are symmetric around x = ${a}, so each is ${d} units away. At either intersection, ${d * d} + k = ${b}.`,
    instruction:
      "Move the parabola vertically and compare the x-coordinates of its two intersections with the horizontal line.",
  }),
  (a, b, d) => ({
    title: "Set an intersection on a square-root curve",
    goal: `Move the horizontal line so that its intersection with the square-root curve has x-coordinate ${a + d * d}. What is k?`,
    equations: [
      {
        ...line("sqrt" + t(a) + term(b), (x) => Math.sqrt(x - a) + b),
        latex: "y=\\sqrt{" + shift(a) + "}" + term(b),
      },
      level,
    ],
    answer: b + d,
    point: [a + d * d, b + d],
    reasoning: `At the desired x-value, the input to the square root is ${d * d}, so the curve's height is ${d} + (${b}) = ${b + d}.`,
    instruction:
      "Move k so the intersection travels along the square-root curve. Use the intersection label to check its x-coordinate.",
  }),
  (a, b, d) => ({
    title: "Match a growth curve at a given input",
    goal: `The curves must intersect at x = ${a + d}. Find k.`,
    equations: [
      {
        ...line("2^" + t(a) + "+k", (x, k) => 2 ** (x - a) + k),
        latex: "y=2^{" + shift(a) + "}+k",
      },
      line(t(a) + term(b), (x) => x - a + b),
    ],
    answer: b + d - 2 ** d,
    point: [a + d, b + d],
    reasoning: `At x = ${a + d}, the exponential expression is ${2 ** d} + k and the line has height ${b + d}. Equalizing the heights gives k = ${b + d - 2 ** d}.`,
    instruction:
      "Move the exponential curve vertically. If the graphs have more than one intersection, follow the one near the requested x-coordinate.",
  }),
  (a, b) => ({
    title: "Make two parabolas touch",
    goal: "Find k so the two parabolas have exactly one common point.",
    equations: [
      line("2" + t(a) + "^2+k", (x, k) => 2 * (x - a) ** 2 + k),
      line(t(a - 1) + "^2" + term(b), (x) => (x - a + 1) ** 2 + b),
    ],
    answer: b + 2,
    point: [a + 1, b + 4],
    reasoning: `Let t = x − (${a}). The difference of the heights becomes (t − 1)² + k − (${b + 2}). It has a single zero when k = ${b + 2}.`,
    instruction:
      "Move the narrower parabola until the two crossings on either side of the contact point merge.",
  }),
  (a, b, d) => ({
    title: "Match a reciprocal graph on the left",
    goal: `Find k so the horizontal line intersects the left branch of the reciprocal graph at x = ${a - d}.`,
    equations: [
      {
        ...line(3 * d + "/" + t(a) + term(b), (x) => (3 * d) / (x - a) + b),
        latex: "y=\\frac{" + 3 * d + "}{" + t(a) + "}" + term(b),
      },
      level,
    ],
    answer: b - 3,
    point: [a - d, b - 3],
    reasoning: `On the left branch, x − (${a}) = −${d}. The fractional term is −3 and the graph's height is ${b} − 3.`,
    instruction: "Move the line and follow the intersection to the left of the vertical asymptote.",
  }),
  (a, b, d) => ({
    title: "Set the meeting point of two lines",
    goal: `Find k so the lines cross at x = ${a}.`,
    equations: [
      line("2x+k", (x, k) => 2 * x + k),
      line(d + 2 + "x" + term(b), (x) => (d + 2) * x + b),
    ],
    answer: d * a + b,
    point: [a, (d + 2) * a + b],
    reasoning: `At x = ${a}, the second line has height ${(d + 2) * a + b}. The first line has height ${2 * a} + k, so equate those values.`,
    instruction:
      "Move k to change the vertical intercept of the first line and watch the x-coordinate of the crossing.",
  }),
];

export function sliderPracticeQuestion(index: number) {
  const variety = Math.floor(index / families.length);
  const a = ((variety % 31) - 15) / 2;
  const d = 2 + Math.floor(variety / 31);
  const b = d * 2 + a;
  const draft = families[index % families.length]!(a, b, d);
  const centerX = 10 * Math.floor(draft.point[0] / 10);
  const centerY = 10 * Math.floor(draft.point[1] / 10);
  const slider: DesmosSliderSetup = {
    bounds: { left: centerX - 12, right: centerX + 18, bottom: centerY - 18, top: centerY + 24 },
    name: "k",
    start: draft.answer === 0 ? 1 : 0,
    min: -100,
    max: 100,
    step: 0.5,
    instruction: draft.instruction,
  };
  return {
    title: draft.title,
    topic: SLIDER_TOPIC,
    method: "graph" as const,
    prompt:
      draft.goal + " Graph " + draft.equations.map((curve) => curve.entry).join(" and ") + ".",
    curves: draft.equations.map((curve) => ({
      ...curve,
      y: (x: number) => curve.y(x, draft.answer),
    })),
    point: draft.point,
    answer: draft.answer,
    read: draft.reasoning,
    slider,
  };
}
