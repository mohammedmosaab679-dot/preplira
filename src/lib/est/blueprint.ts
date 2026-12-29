/**
 * The shape of each EST test, from the official "EST High School Assessment Suite, 2026
 * Specifications". Holds no questions, so it is safe to import anywhere. See docs/est-2026-spec.md.
 */
export const EST_SUBJECT_IDS = [
  "literacy",
  "math",
  "math1",
  "math2",
  "biology",
  "chemistry",
  "physics",
] as const;
export type EstSubjectId = (typeof EST_SUBJECT_IDS)[number];

export const EST_LEVELS = ["knowledge", "application", "reasoning", "synthesis"] as const;
export type EstLevel = (typeof EST_LEVELS)[number];

/** Lowest and highest share of the test, in percent. */
type Share = readonly [number, number];
export type EstPart = { id: string; title: string; questions: Share; minutes?: number };
export type EstBlueprint = {
  id: EstSubjectId;
  exam: 1 | 2;
  name: string;
  questions: number;
  minutes: number;
  choices: 4 | 5;
  calculator: string | null;
  /** Question counts here are exact limits, not percentages. */
  parts: readonly EstPart[];
  domains: Readonly<Record<string, Share>>;
  levels: Partial<Record<EstLevel, Share>>;
};

const SCIENCE_PARTS: readonly EstPart[] = [
  { id: "a", title: "Part A: Recalling facts", questions: [15, 20] },
  { id: "b", title: "Part B: Multiple choice", questions: [40, 45] },
];
const ONE_PART = (n: number): readonly EstPart[] => [
  { id: "all", title: "All questions", questions: [n, n] },
];
const MATH2_LEVELS = {
  knowledge: [10, 20],
  application: [40, 50],
  reasoning: [25, 35],
  synthesis: [5, 15],
} as const;

export const EST_BLUEPRINTS: Readonly<Record<EstSubjectId, EstBlueprint>> = {
  literacy: {
    id: "literacy",
    exam: 1,
    name: "Literacy",
    questions: 85,
    minutes: 90,
    choices: 4,
    calculator: null,
    parts: [
      { id: "writing", title: "Module 1: Writing", questions: [35, 35], minutes: 30 },
      { id: "reading", title: "Module 2: Reading", questions: [25, 25], minutes: 30 },
      { id: "mixed", title: "Module 3: Reading and Writing", questions: [25, 25], minutes: 30 },
    ],
    domains: {},
    levels: {
      knowledge: [20, 30],
      application: [40, 60],
      reasoning: [20, 30],
      synthesis: [10, 20],
    },
  },
  math: {
    id: "math",
    exam: 1,
    name: "Math",
    questions: 50,
    minutes: 75,
    choices: 4,
    calculator: "Scientific or graphing calculator",
    parts: ONE_PART(50),
    domains: {
      "Foundational Algebra": [27, 32],
      "Data Analysis and Probability": [27, 32],
      "Advanced Algebra and Functions": [27, 32],
      "Geometry and Trigonometry": [8, 13],
    },
    levels: { knowledge: [35, 45], application: [45, 55], reasoning: [10, 20] },
  },
  math1: {
    id: "math1",
    exam: 2,
    name: "Math Level 1",
    questions: 40,
    minutes: 60,
    choices: 5,
    calculator: "Scientific or graphing calculator",
    parts: ONE_PART(40),
    domains: {
      "Numerations and Operations": [10, 15],
      "Algebra and Functions": [25, 30],
      "Plane Shapes and Measurement": [20, 25],
      "Coordinate Systems": [10, 15],
      Trigonometry: [5, 10],
      "Data Analysis, Statistics, and Probability": [15, 20],
    },
    levels: MATH2_LEVELS,
  },
  math2: {
    id: "math2",
    exam: 2,
    name: "Math Level 2",
    questions: 40,
    minutes: 60,
    choices: 5,
    calculator: "Scientific or graphing calculator",
    parts: ONE_PART(40),
    domains: {
      "Numerations and Operations": [20, 25],
      "Algebra and Functions": [30, 35],
      "Coordinate Systems": [5, 10],
      "Solid Shapes": [10, 15],
      Trigonometry: [10, 15],
      "Data Analysis, Statistics, and Probability": [10, 15],
    },
    levels: MATH2_LEVELS,
  },
  biology: {
    id: "biology",
    exam: 2,
    name: "Biology",
    questions: 60,
    minutes: 60,
    choices: 5,
    calculator: "Scientific calculator",
    parts: SCIENCE_PARTS,
    domains: {
      "Cell Structure and Molecular Biology": [25, 30],
      Ecology: [15, 20],
      "Genetics and Heredity": [15, 20],
      "Body Systems and Plants": [15, 20],
      "Classification and Evolution": [15, 20],
    },
    levels: { knowledge: [25, 30], application: [35, 40], reasoning: [30, 35] },
  },
  chemistry: {
    id: "chemistry",
    exam: 2,
    name: "Chemistry",
    questions: 60,
    minutes: 60,
    choices: 5,
    calculator: "Scientific calculator",
    parts: SCIENCE_PARTS,
    domains: {
      "Foundations of Chemistry": [25, 35],
      "Chemical Reactions and Quantitative Chemistry": [20, 25],
      "Chemical Behavior": [15, 20],
      "Chemical Kinetics and Equilibrium": [15, 20],
      "Experimental Chemistry": [10, 15],
    },
    levels: { knowledge: [22, 32], application: [38, 52], reasoning: [24, 34] },
  },
  physics: {
    id: "physics",
    exam: 2,
    name: "Physics",
    questions: 60,
    minutes: 60,
    choices: 5,
    calculator: "Scientific calculator",
    parts: SCIENCE_PARTS,
    domains: {
      Mechanics: [35, 40],
      "Electrostatics, Circuits, and Magnetism": [25, 30],
      "Waves and Optical Phenomena": [15, 20],
      Thermodynamics: [5, 10],
      "Modern Physics": [5, 10],
    },
    levels: { knowledge: [25, 30], application: [40, 45], reasoning: [30, 35] },
  },
};
