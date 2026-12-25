import type { TrackFigure } from "@/lib/track-figure";

/** Figures for Math 1. Questions refer to them with "@id". */
type Entry = { text: string; figure: TrackFigure };
type Shapes = Extract<TrackFigure, { kind: "shapes" }>;

/** A geometry figure: corners, segments, what it shows in words, then marks and labels. */
export function shape(
  points: Shapes["points"],
  lines: string,
  alt: string,
  more: Partial<Pick<Shapes, "right" | "labels" | "circles">> = {},
  text = "Use this figure. It is not necessarily drawn to scale.",
): Entry {
  return {
    text,
    figure: { kind: "shapes", caption: "Figure", points, lines: lines.split(" "), alt, ...more },
  };
}

type Range = [min: number, max: number, step: number];
/** Graphs in the coordinate plane; each series is a label, where to write it, and its points. */
export function graph(
  text: string,
  x: Range,
  y: Range,
  series: [string, [number, number], [number, number][]][],
  { smooth = false, xLabel = "x", yLabel = "y", caption = "Graph" } = {},
): Entry {
  const axis = (label: string, [min, max, step]: Range) => ({ label, min, max, step });
  return {
    text,
    figure: {
      kind: "lines",
      caption,
      x: axis(xLabel, x),
      y: axis(yLabel, y),
      smooth,
      series: series.map(([label, at, points]) => ({ label, at, points })),
    },
  };
}

const curve = (f: (x: number) => number, from: number, to: number) =>
  Array.from({ length: 49 }, (_, i): [number, number] => {
    const x = from + ((to - from) * i) / 48;
    return [Number(x.toFixed(3)), Number(f(x).toFixed(3))];
  });

export const MATH1_FIGURES: Record<string, Entry> = {
  a1: shape(
    { A: [2, 4], B: [8, 4], C: [4.31, 0], D: [8, 0], P: [5.57, 1.5], _a: [0, 4], _c: [0, 0] },
    "_a-B _c-D A-P P-C",
    "Line AB is parallel to line CD. P lies between them. Angle BAP is 35° and angle DCP is 50°.",
    {
      labels: [
        [3.6, 3.55, "35°"],
        [5.5, 0.4, "50°"],
      ],
    },
    "In the figure, line AB is parallel to line CD.",
  ),
  a2: shape(
    { A: [-5, 0], O: [0, 0], B: [5, 0], C: [-3.21, 3.83], D: [3.83, 3.21] },
    "A-B O-C O-D",
    "A, O and B lie on a line. Rays OC and OD are on the same side of it. Angle AOC is (2x + 10)°, angle COD is a right angle and angle DOB is (x + 20)°.",
    {
      right: ["C O D"],
      labels: [
        [-2.5, 0.9, "(2x + 10)°"],
        [2.9, 0.9, "(x + 20)°"],
      ],
    },
    "In the figure, points A, O and B lie on one line.",
  ),
  t1: shape(
    { A: [0, 0], C: [10, 0], B: [6.533, 7.786], D: [5.439, 0] },
    "A-B B-C A-C B-D",
    "Triangle ABC with D on side AC. Angle A is 50° and angle C is 66°. BD bisects angle ABC.",
    {
      labels: [
        [1.35, 0.6, "50°"],
        [8.8, 0.6, "66°"],
      ],
    },
    "In the figure, D lies on side AC and segment BD bisects angle ABC.",
  ),
  t2: shape(
    { B: [0, 0], D: [6, 0], C: [10.495, 0], A: [8.248, 5.563] },
    "B-A A-C B-C A-D",
    "Triangle ABC with D on side BC. Angle B is 34°, and segments BD, AD and AC have the same length.",
    { labels: [[1.9, 0.5, "34°"]] },
    "In the figure, D lies on side BC and BD = AD = AC.",
  ),
  s1: shape(
    { A: [4, 6], B: [0, 0], C: [9, 0], D: [1.6, 2.4], E: [7, 2.4] },
    "A-B A-C B-C D-E",
    "Triangle ABC with D on AB and E on AC. DE is parallel to BC, AD is 6 and DB is 4.",
    {
      labels: [
        [2.2, 4.4, "6"],
        [0.2, 1.4, "4"],
      ],
    },
    "In the figure, segment DE is parallel to segment BC.",
  ),
  s2: shape(
    { A: [0, 0], B: [13, 0], C: [4, 6], D: [4, 0] },
    "A-B B-C A-C C-D",
    "Triangle ABC has a right angle at C. CD is perpendicular to AB. AD is 4 and DB is 9.",
    {
      right: ["A C B", "C D B"],
      labels: [
        [2, -0.6, "4"],
        [8.5, -0.6, "9"],
      ],
    },
  ),
  r1: shape(
    { A: [0, 9], B: [0, 0], C: [12, 0], D: [16.8, 6.4] },
    "A-B B-C C-D D-A A~C",
    "Quadrilateral ABCD with diagonal AC. Angle ABC and angle ACD are right angles. AB is 9, BC is 12 and CD is 8.",
    {
      right: ["A B C", "A C D"],
      labels: [
        [-0.8, 4.5, "9"],
        [6, -0.9, "12"],
        [15.2, 2.7, "8"],
      ],
    },
  ),
  r2: shape(
    { A: [5, 12], B: [0, 0], C: [10, 0] },
    "A-B B-C A-C",
    "Triangle ABC with AB = 13, AC = 13 and BC = 10.",
    {
      labels: [
        [1.5, 6.3, "13"],
        [8.5, 6.3, "13"],
        [5, -0.9, "10"],
      ],
    },
  ),
  g1: shape(
    { A: [0, 0], B: [20, 0], C: [30, 0], T: [30, 17.32] },
    "A-C C-T A-T B-T",
    "A, B and C lie on level ground in that order. T is directly above C. AB is 20 m, angle TAC is 30° and angle TBC is 60°.",
    {
      right: ["B C T"],
      labels: [
        [10, -1.3, "20 m"],
        [4.6, 1, "30°"],
        [22.4, 1.2, "60°"],
      ],
    },
    "In the figure, T is the top of a tower that stands at C on level ground.",
  ),
  g2: shape(
    { A: [0, 0], D: [8.66, 0], B: [8.66, 5], C: [20.66, 0] },
    "A-B B-C A-C B~D",
    "Triangle ABC with D on AC. BD is perpendicular to AC, AB is 10, angle A is 30°.",
    {
      right: ["B D C"],
      labels: [
        [3.6, 3.1, "10"],
        [3.2, 0.7, "30°"],
      ],
    },
    "In the figure, BD is perpendicular to AC and tan C = 5/12.",
  ),
  q1: shape(
    { A: [0, 0], B: [10, 0], C: [16.93, 4], D: [6.93, 4] },
    "A-B B-C C-D D-A",
    "Parallelogram ABCD with AB = 10, AD = 8 and angle A = 30°.",
    {
      labels: [
        [5, -0.8, "10"],
        [2.7, 2.6, "8"],
        [2.4, 0.5, "30°"],
      ],
    },
    "The figure shows parallelogram ABCD.",
  ),
  q2: shape(
    { A: [0, 0], B: [20, 0], C: [14, 8], D: [6, 8] },
    "A-B B-C C-D D-A",
    "Trapezoid ABCD with AB parallel to CD. AB is 20, CD is 8, and AD and BC are each 10.",
    {
      labels: [
        [10, -1, "20"],
        [10, 9, "8"],
        [1.9, 4.6, "10"],
        [18.1, 4.6, "10"],
      ],
    },
    "In the figure, AB is parallel to CD.",
  ),
  c1: shape(
    { O: [0, 0], A: [-5, 0], B: [5, 0], C: [2.796, 4.145] },
    "A-B A-C B-C",
    "A circle with center O and diameter AB. C is on the circle and angle CAB is 28°.",
    { circles: [["O", 5]], labels: [[-2.7, 0.55, "28°"]] },
    "In the figure, AB is a diameter of the circle with center O, and C lies on the circle.",
  ),
  c2: shape(
    { O: [0, 0], P: [13, 0], A: [1.923, 4.615], B: [1.923, -4.615] },
    "O-A O-B P-A P-B O~P",
    "A circle with center O and radius 5. PA and PB touch the circle at A and B. OP is 13.",
    {
      circles: [["O", 5]],
      labels: [
        [0.3, 2.6, "5"],
        [7.5, 0.6, "13"],
      ],
    },
    "In the figure, PA and PB are tangent to the circle with center O.",
  ),
  d1: shape(
    { O: [0, 0], A: [6, 0], B: [-3, 5.196] },
    "O-A O-B",
    "A circle with center O and radius 6. Angle AOB is 120°.",
    {
      circles: [["O", 6]],
      labels: [
        [1, 1.1, "120°"],
        [3.4, -0.8, "6"],
      ],
    },
    "The figure shows a circle with center O.",
  ),
  d2: shape(
    { O: [0, 0], A: [-4, 3], B: [4, 3] },
    "A-B",
    "Two circles with the same center O. Chord AB of the larger circle touches the smaller circle. AB is 8.",
    {
      circles: [
        ["O", 3],
        ["O", 5],
      ],
      labels: [[0, 3.6, "8"]],
    },
    "In the figure, both circles have center O, and chord AB of the larger circle is tangent to the smaller circle.",
  ),
  e1: shape(
    { A: [0, 0], B: [10, 0], C: [10, 10], D: [0, 10], _o: [5, 5] },
    "A-B B-C C-D D-A",
    "A circle inside square ABCD that touches all four sides. AB is 10.",
    { circles: [["_o", 5]], labels: [[5, -0.9, "10"]] },
    "In the figure, the circle touches all four sides of square ABCD.",
  ),
  e2: shape(
    { A: [0, 0], B: [12, 0], C: [12, 4], D: [5, 4], E: [5, 9], F: [0, 9] },
    "A-B B-C C-D D-E E-F F-A",
    "Six-sided figure ABCDEF, an L shape in which every pair of sides that meet is perpendicular. AB is 12, BC is 4, EF is 5 and FA is 9.",
    {
      labels: [
        [6, -0.8, "12"],
        [12.7, 2, "4"],
        [2.5, 9.7, "5"],
        [-0.7, 4.5, "9"],
      ],
    },
    "In the figure, each pair of sides that meet is perpendicular.",
  ),
  p1: graph(
    "The graph of the quadratic function f is shown. Its vertex and intercepts have integer coordinates.",
    [-3, 5, 1],
    [-5, 6, 1],
    [["f", [4.2, 5], curve((x) => (x - 1) ** 2 - 4, -2, 4)]],
    { smooth: true },
  ),
  p2: graph(
    "The graph of the quadratic function f is shown.",
    [-3, 5, 1],
    [-1, 10, 1],
    [["f", [2.4, 8.2], curve((x) => 9 - (x - 1) ** 2, -2, 4)]],
    { smooth: true },
  ),
  h1: graph(
    "The complete graph of the function f is shown. It is made of three line segments.",
    [-5, 6, 1],
    [-3, 5, 1],
    [
      [
        "f",
        [-0.8, 4.2],
        [
          [-4, 1],
          [-1, 4],
          [2, -2],
          [5, 1],
        ],
      ],
    ],
  ),
  h2: graph(
    "The complete graph of the function f is shown. It is made of three line segments.",
    [-6, 5, 1],
    [-3, 5, 1],
    [
      [
        "f",
        [-1.7, 4.2],
        [
          [-5, -2],
          [-2, 4],
          [1, 1],
          [4, 4],
        ],
      ],
    ],
  ),
  j1: graph(
    "The complete graph of the function f is shown.",
    [-4, 5, 1],
    [-2, 6, 1],
    [
      [
        "f",
        [0.3, 5.2],
        [
          [-3, -1],
          [0, 5],
          [4, 1],
        ],
      ],
    ],
  ),
  j2: graph(
    "The complete graph of the function f is shown.",
    [-5, 6, 1],
    [-4, 4, 1],
    [
      [
        "f",
        [-1.7, 3.1],
        [
          [-4, -3],
          [-2, 3],
          [3, -2],
          [5, 2],
        ],
      ],
    ],
  ),
  l1: graph(
    "Water drains from a tank at a constant rate. The graph shows the volume of water during the first 8 minutes.",
    [0, 10, 2],
    [0, 70, 10],
    [
      [
        "Volume",
        [4.4, 45],
        [
          [0, 60],
          [8, 28],
        ],
      ],
    ],
    { xLabel: "Time (minutes)", yLabel: "Water (liters)", caption: "Water in a tank" },
  ),
  l2: graph(
    "The graph shows the monthly cost of two phone plans for up to 8 gigabytes of data. Both costs continue to increase at the same constant rates.",
    [0, 8, 1],
    [0, 80, 10],
    [
      [
        "Plan A",
        [6.6, 47],
        [
          [0, 20],
          [8, 60],
        ],
      ],
      [
        "Plan B",
        [5.4, 68],
        [
          [0, 0],
          [8, 80],
        ],
      ],
    ],
    { xLabel: "Data (GB)", yLabel: "Cost ($)", caption: "Monthly cost" },
  ),
};
