import type { ExamQuestion } from "./exam-bank";

type SolidDraft = {
  id: string;
  legs: [string, string];
  height: string;
  prompt: string;
  value: string;
  explanation: string;
  distractors?: [string, string, string];
};

const drafts: SolidDraft[] = [
  {
    id: "pints",
    legs: ["9 in", "12 in"],
    height: "15 in",
    prompt:
      "A fabricator uses the tetrahedron shown as a hollow display container. The base is a right triangle with legs of lengths 9 inches and 12 inches. The perpendicular height is 15 inches. Using 1 pint = 28.875 cubic inches, which of the following is closest to the container’s capacity in pints? The volume of a pyramid is one third of its base area times its perpendicular height.",
    value: "9.4",
    distractors: ["4.7", "18.7", "28.1"],
    explanation:
      "The base area is 9 × 12 ÷ 2 = 54 square inches. The volume is 54 × 15 ÷ 3 = 270 cubic inches. Dividing by 28.875 gives about 9.35 pints, which is closest to 9.4.",
  },
  {
    id: "mixed-units",
    legs: ["1.2 m", "90 cm"],
    height: "80 cm",
    prompt:
      "A casting mold has the shape of the triangular pyramid shown. Its right-triangular base has perpendicular sides of lengths 1.2 meters and 90 centimeters, and the mold’s perpendicular height is 80 centimeters. How many liters of liquid would fill the mold? Use 1 liter = 1,000 cubic centimeters and V = Bh/3, where B is the base area and h is the height.",
    value: "144",
    distractors: ["1.44", "288", "432"],
    explanation:
      "Convert 1.2 meters to 120 centimeters. The base area is 120 × 90 ÷ 2 = 5,400 square centimeters. Then V = 5,400 × 80 ÷ 3 = 144,000 cubic centimeters, or 144 liters.",
  },
  {
    id: "quarts-height",
    legs: ["6 in", "11 in"],
    height: "h",
    prompt:
      "The triangular pyramid shown is designed to hold 4 quarts. Its base is a right triangle with legs of lengths 6 and 11 inches. To the nearest tenth of an inch, what perpendicular height h is needed? Use 1 quart = 57.75 cubic inches and V = Bh/3, where B is the base area.",
    value: "21",
    explanation:
      "Four quarts is 231 cubic inches. The base area is 6 × 11 ÷ 2 = 33 square inches, so V = 11h. Therefore h = 231 ÷ 11 = 21 inches.",
  },
  {
    id: "mass-density",
    legs: ["8 cm", "15 cm"],
    height: "12 cm",
    prompt:
      "A solid metal model has the shape of the triangular pyramid shown. Its right-triangular base has perpendicular sides of lengths 8 and 15 centimeters, and its perpendicular height is 12 centimeters. The metal has a density of 2.5 grams per cubic centimeter. What is the model’s mass in kilograms? Use V = Bh/3, where B is the base area and h is the height.",
    value: "0.6",
    distractors: ["0.24", "1.2", "1.8"],
    explanation:
      "The base area is 8 × 15 ÷ 2 = 60 square centimeters. The volume is 60 × 12 ÷ 3 = 240 cubic centimeters. Its mass is 240 × 2.5 = 600 grams, or 0.6 kilogram.",
  },
  {
    id: "missing-leg",
    legs: ["a", "12 cm"],
    height: "18 cm",
    prompt:
      "A triangular pyramid has a right-triangular base. The hypotenuse of the base triangle is 13 centimeters long, and one leg is 12 centimeters long. If the perpendicular height of the pyramid is 18 centimeters, what is its volume in cubic centimeters? Use V = Bh/3, where B is the base area and h is the height.",
    value: "180",
    explanation:
      "The missing leg is √(13² − 12²) = 5 centimeters. The base area is 5 × 12 ÷ 2 = 30 square centimeters, so the volume is 30 × 18 ÷ 3 = 180 cubic centimeters.",
  },
  {
    id: "base-edge-from-volume",
    legs: ["x", "x + 5 cm"],
    height: "12 cm",
    prompt:
      "The legs of the right-triangular base of the pyramid shown differ in length by 5 centimeters. The perpendicular height is 12 centimeters, and the volume is 168 cubic centimeters. What is the length, in centimeters, of the longer leg of the base? Use V = Bh/3.",
    value: "12",
    distractors: ["5", "7", "17"],
    explanation:
      "The base area is 168 × 3 ÷ 12 = 42. The legs therefore have product 84. The positive pair that differs by 5 is 7 and 12, so the longer leg is 12.",
  },
  {
    id: "cube-volume",
    legs: ["a", "a"],
    height: "a",
    prompt:
      "A tetrahedron is formed by taking one vertex of a cube and the three vertices joined to it by an edge. The tetrahedron has a volume of 288 cubic centimeters. What is the volume of the original cube in cubic centimeters? The volume of a pyramid is one third of the area of its base times its perpendicular height.",
    value: "1728",
    distractors: ["576", "864", "3456"],
    explanation:
      "If the cube’s edge is a, the three edges coming from the chosen vertex have length a and are mutually perpendicular. The tetrahedron’s base area is a²/2 and its height is a, so its volume is a³/6. The cube’s volume is 6 × 288 = 1,728.",
  },
  {
    id: "similar-slice",
    legs: ["10 cm", "18 cm"],
    height: "15 cm",
    prompt:
      "The right-triangular base of the pyramid shown has legs of lengths 10 and 18 centimeters, and the perpendicular height is 15 centimeters. A plane parallel to the base cuts the pyramid 6 centimeters below the top, creating a smaller pyramid above the cut. What is the volume of the part below the cut in cubic centimeters? Use V = Bh/3.",
    value: "421.2",
    explanation:
      "The original volume is (10 × 18 ÷ 2) × 15 ÷ 3 = 450. The smaller pyramid is similar with linear scale factor 6/15 = 0.4, so its volume is 450(0.4)³ = 28.8. Subtract to get 421.2 cubic centimeters.",
  },
  {
    id: "tilted-edge",
    legs: ["7 cm", "24 cm"],
    height: "h",
    prompt:
      "In the tetrahedron shown, the height meets the base at the base’s right-angle vertex. The legs of the base are 7 and 24 centimeters. The edge from the apex to the far endpoint of the 24-centimeter leg is 25 centimeters long. What is the tetrahedron’s volume in cubic centimeters? Use V = Bh/3.",
    value: "196",
    distractors: ["84", "168", "588"],
    explanation:
      "The 24-centimeter base edge, the height, and the 25-centimeter edge form a right triangle. The height is √(25² − 24²) = 7. The base area is 7 × 24 ÷ 2 = 84, so the volume is 84 × 7 ÷ 3 = 196.",
  },
  {
    id: "equal-capacity",
    legs: ["9 cm", "14 cm"],
    height: "h",
    prompt:
      "A triangular pyramid and a rectangular box have the same volume. The box is 5 centimeters long, 7 centimeters wide, and 9 centimeters high. The pyramid’s right-triangular base has legs of lengths 9 and 14 centimeters. What is the perpendicular height of the pyramid in centimeters? Use V = Bh/3.",
    value: "15",
    explanation:
      "The box has volume 5 × 7 × 9 = 315 cubic centimeters. The pyramid’s base area is 9 × 14 ÷ 2 = 63. Therefore 63h ÷ 3 = 315, which gives h = 15.",
  },
  {
    id: "surface-face",
    legs: ["3 cm", "4 cm"],
    height: "12 cm",
    prompt:
      "In the tetrahedron shown, the three edges that meet at the marked corner are mutually perpendicular and have lengths 3, 4, and 12 centimeters. What is the total area, in square centimeters, of the three faces that meet at the marked corner?",
    value: "48",
    distractors: ["24", "42", "96"],
    explanation:
      "The three right-triangular faces pair the perpendicular lengths (3, 4), (3, 12), and (4, 12). Their areas are 6, 18, and 24 square centimeters, for a total of 48.",
  },
  {
    id: "scaled-capacity",
    legs: ["a", "b"],
    height: "h",
    prompt:
      "A triangular-pyramid prototype has a volume of 96 cubic inches. A second model is made by doubling each leg of the right-triangular base and increasing the perpendicular height by 25%. What is the volume of the second model in cubic inches?",
    value: "480",
    explanation:
      "Doubling both perpendicular legs multiplies the base area by 4. Increasing the height by 25% multiplies it by 1.25. Thus the second volume is 96 × 4 × 1.25 = 480 cubic inches.",
  },
];

export const SOLID_GEOMETRY_QUESTIONS: ExamQuestion[] = drafts.map((draft, index) => {
  const choices = draft.distractors ? [...draft.distractors] : [];
  const answerIndex = index % 4;
  if (draft.distractors) choices.splice(answerIndex, 0, draft.value);
  return {
    id: "reviewed-math-tetrahedron-" + draft.id,
    section: "math",
    skill: "Geometry and Trigonometry",
    difficulty: "advanced",
    passage: "",
    prompt: draft.prompt,
    choices,
    input: draft.distractors ? "choice" : "number",
    answer: draft.distractors ? String(answerIndex) : draft.value,
    explanation: draft.explanation,
    figure: { kind: "right-tetrahedron", legs: draft.legs, height: draft.height },
  };
});

export function isSolidGeometryQuestion(id: string) {
  return id.startsWith("reviewed-math-tetrahedron-");
}
