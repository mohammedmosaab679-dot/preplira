/** Light facts about the ACT 2 subject tests. Safe to import anywhere: it holds no questions. */
export const ACT2_SUBJECT_IDS = ["math1", "math2", "biology", "chemistry"] as const;
export type Act2SubjectId = (typeof ACT2_SUBJECT_IDS)[number];

export type Act2Subject = {
  id: Act2SubjectId;
  name: string;
  /** Timed parts in one full test. */
  parts: number;
  questionsPerPart: number;
  minutesPerPart: number;
  mix: string;
  intro: string;
  /** Formulas shown beside the calculator. */
  reference: readonly string[];
};

export const ACT2_SUBJECTS: readonly Act2Subject[] = [
  {
    id: "math1",
    name: "Math 1",
    parts: 1,
    questionsPerPart: 50,
    minutesPerPart: 60,
    mix: "30 Algebra I + 20 Geometry",
    intro: "Algebra I and geometry: 50 multiple-choice questions in 60 minutes.",
    reference: [
      "Slope: m = (y₂ − y₁)/(x₂ − x₁)",
      "Quadratic formula: x = (−b ± √(b² − 4ac))/(2a)",
      "Pythagorean theorem: a² + b² = c²",
      "Distance: √((x₂ − x₁)² + (y₂ − y₁)²)",
      "Circle: area = πr², circumference = 2πr",
      "Triangle area = ½bh",
      "Trapezoid area = ½(b₁ + b₂)h",
      "Cylinder volume = πr²h",
      "Cone volume = ⅓πr²h",
      "Sphere volume = 4⁄3 πr³",
      "Interior angles of an n-sided polygon: 180(n − 2)°",
      "Special right triangles: 1 : 1 : √2 and 1 : √3 : 2",
    ],
  },
  {
    id: "math2",
    name: "Math 2",
    parts: 1,
    questionsPerPart: 50,
    minutesPerPart: 60,
    mix: "25 Algebra II + 25 Precalculus",
    intro: "Advanced algebra and precalculus: 50 multiple-choice questions in 60 minutes.",
    reference: [
      "Quadratic formula: x = (−b ± √(b² − 4ac))/(2a)",
      "Law of cosines: c² = a² + b² − 2ab cos C",
      "Law of sines: a/sin A = b/sin B = c/sin C",
      "Circle: (x − h)² + (y − k)² = r²",
      "Geometric sum: S = a/(1 − r), for |r| < 1",
      "Polar conversion: x = r cos θ, y = r sin θ",
      "Unit circle: sin² θ + cos² θ = 1",
      "Standard score: z = (x − μ)/σ",
      "Dot product: u · v = |u||v| cos θ",
      "Determinant of a 2 × 2 matrix: ad − bc",
    ],
  },
  {
    id: "biology",
    name: "Biology",
    parts: 2,
    questionsPerPart: 38,
    minutesPerPart: 45,
    mix: "scientific process, cells, genetics and evolution, body systems and ecology",
    intro: "Two parts of 38 questions, 45 minutes each. You can take a break between them.",
    reference: [
      "Hardy-Weinberg: p + q = 1 and p² + 2pq + q² = 1",
      "Population density = individuals ÷ area",
      "Population change = (births + arrivals) − (deaths + departures)",
      "Energy passed to the next feeding level ≈ 10%",
      "Magnification = eyepiece × objective",
      "Percent change = (new − old) ÷ old × 100",
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    parts: 2,
    questionsPerPart: 38,
    minutesPerPart: 45,
    mix: "basic chemistry, structure of matter, solutions and reactions",
    intro: "Two parts of 38 questions, 45 minutes each. You can take a break between them.",
    reference: [
      "Density = mass ÷ volume",
      "Moles = mass ÷ molar mass",
      "Particles = moles × 6.02 × 10²³",
      "Heat: q = mcΔT",
      "Ideal gas: PV = nRT",
      "Combined gas law: P₁V₁/T₁ = P₂V₂/T₂",
      "Molar volume at STP = 22.4 L/mol",
      "Kelvin = °C + 273",
      "Molarity = moles ÷ liters of solution",
      "Dilution: M₁V₁ = M₂V₂",
      "pH = −log[H⁺] and pH + pOH = 14",
      "ΔG = ΔH − TΔS",
    ],
  },
];

export const act2Subject = (id: Act2SubjectId): Act2Subject =>
  ACT2_SUBJECTS.find((subject) => subject.id === id)!;

export const isAct2SubjectId = (value: unknown): value is Act2SubjectId =>
  ACT2_SUBJECT_IDS.includes(value as Act2SubjectId);
