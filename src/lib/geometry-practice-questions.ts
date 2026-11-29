import type { ExamFigure, ExamQuestion } from "./exam-bank";

type Item = [
  id: string,
  prompt: string,
  answer: string,
  explanation: string,
  figure?: ExamFigure | undefined,
  distractors?: [string, string, string],
];

const items: Item[] = [
  [
    "arc-gap",
    "A circular track has circumference 84 meters. Two sensors enclose a 120° minor arc. A runner follows the longer arc between the sensors. How many meters farther is that than the shorter route?",
    "28",
    "The minor arc is one third of the track, or 28 meters. The other arc is 56 meters, a difference of 28.",
    { kind: "sector", radius: "", angle: 120 },
    ["14", "42", "56"],
  ],
  [
    "radians-route",
    "A camera sweeps through an angle of 5π/12 radians clockwise and then turns 20° counterclockwise. What is the net clockwise rotation in degrees?",
    "55",
    "Convert 5π/12 radians to 75° by multiplying by 180/π. Then subtract the 20° counterclockwise turn.",
  ],
  [
    "tangent-contact",
    "A circle is centered at (2, −4), and a tangent touches the circle at (8, 4). At what y-coordinate does the tangent cross the y-axis?",
    "10",
    "The radius to the point of contact has slope 8/6 = 4/3, so the tangent has slope −3/4. From (8, 4), moving 8 units left raises y by 6.",
  ],
  [
    "chord-height",
    "A decorative panel is a circle with radius 17 centimeters. A horizontal seam is 8 centimeters above the center. How many centimeters longer is the diameter than the seam across the circle?",
    "4",
    "The perpendicular from the center bisects the seam. Each half is √(17² − 8²) = 15 centimeters. Subtract the seam's length, 30, from the diameter, 34.",
    { kind: "chord-triangle", centerBelowChord: true, radius: "17 cm", offsetRatio: 8 / 17 },
    ["2", "15", "19"],
  ],
  [
    "two-radii",
    "A circle is centered at O and has radius 20. Two points A and B lie on the circle, and angle AOB is 90°. If chord AB has length k√2, what is k?",
    "20",
    "The two equal radii are perpendicular. By the Pythagorean theorem, AB² = 20² + 20² = 800, so AB = 20√2.",
  ],
  [
    "compound-perimeter",
    "A square courtyard has side length 18 meters. A semicircular planting area outside the square uses one full side as its diameter. The perimeter of the combined region equals a + bπ meters. What is a + b?",
    "63",
    "The shared diameter is inside the combined region. The boundary includes three 18-meter sides and a semicircular arc of length 9π. Thus a + b = 54 + 9.",
    undefined,
    ["54", "72", "81"],
  ],
  [
    "parallel-cut",
    "Two parallel guide rails are crossed by a brace. One interior angle measures (5x + 10)°, and the same-side interior angle measures (2x + 16)°. What is the difference between their measures in degrees?",
    "60",
    "The same-side interior angles sum to 180°, so 7x + 26 = 180 and x = 22. The measures are 120° and 60°.",
    undefined,
    ["22", "52", "120"],
  ],
  [
    "exterior-bisected",
    "Angles A and B of triangle ABC measure (2x + 10)° and (x + 20)°. The exterior angle at C measures 120°. If the interior angle at C is bisected, how much larger is angle A than one of the two angles formed by the bisector?",
    "40",
    "The exterior angle equals A + B. Thus 3x + 30 = 120, giving x = 30 and A = 70°. The interior angle at C is 60°, and half is 30°.",
  ],
  [
    "similar-cutout",
    "A triangular fabric panel has area 108 square inches. A seam parallel to its base cuts off a smaller triangle whose base is two thirds as long as the original base. What is the area of the fabric between the seam and the original base?",
    "60",
    "The triangles are similar. The small triangle's area is (2/3)² × 108 = 48. Subtract that from 108.",
    undefined,
    ["36", "48", "72"],
  ],
  [
    "survey-river",
    "Two survey stakes are 18 meters apart on a straight riverbank. From the first stake, a marker on the other bank lies directly perpendicular to the bank. From the second stake, the line to the marker has an angle with the bank whose tangent is 7/3. What is the straight-line distance from the first stake to the marker?",
    "42",
    "The riverbank segment is adjacent to the angle, and the unknown distance is opposite it. Multiply 18 by 7/3.",
    { kind: "right-triangle", base: "18 m", vertical: "?", hypotenuse: "" },
  ],
  [
    "triangle-projection",
    "The hypotenuse of a right triangle is 30 centimeters and one leg is 18 centimeters. The altitude from the right angle meets the hypotenuse at H. How far is H from the endpoint shared by the 18-centimeter leg and the hypotenuse?",
    "10.8",
    "At the shared endpoint the cosine is 18/30. In the smaller triangle formed by the altitude, the projected segment is 18 × (18/30) = 10.8.",
  ],
  [
    "isosceles-area",
    "The altitude to the base of an isosceles triangle is 15 centimeters. Each equal side is 17 centimeters long. The triangle is enlarged so its base increases by 8 centimeters. What is the area of the enlarged triangle in square centimeters?",
    "270",
    "The altitude bisects the original base, giving half-base √(17² − 15²) = 8. The new base is 24 instead of 16, so the area increases by (24/16)². The original area was 120.",
    undefined,
    ["180", "240", "360"],
  ],
  [
    "hexagon-angle",
    "A regular polygon has an interior angle 54° larger than the interior angle of a regular pentagon. How many sides does the polygon have?",
    "20",
    "A pentagon has interior angle 108°. The new interior angle is 162°, leaving an exterior angle of 18°. Dividing the full turn, 360°, by 18° gives 20 sides.",
  ],
  [
    "cylinder-scale",
    "Two cylindrical reservoirs are geometrically similar. The smaller holds 54π cubic meters and has exterior surface area 66π square meters. The larger holds 250π cubic meters. Its exterior surface area is kπ square meters. Find k.",
    "550/3",
    "The ratio of volumes is 125/27, so the length scale is 5/3. Multiplying 66 by the squared scale 25/9 gives 550/3.",
    undefined,
    ["110", "275/3", "275"],
  ],
  [
    "cone-height",
    "A right circular cone has a base radius of 9 centimeters and slant height 15 centimeters. Its volume is kπ cubic centimeters. What is k?",
    "324",
    "The slant height, radius, and height form a right triangle. The height is √(15² − 9²) = 12. Then k = 9² × 12 ÷ 3.",
    { kind: "cone", radius: "9 cm", height: "?", slant: "15 cm" },
    ["108", "405", "972"],
  ],
  [
    "cone-drained",
    "A cone-shaped funnel holds 400π cubic centimeters when full. After some liquid drains, the depth measured from its tip is 60% of the full depth. The remaining liquid has volume kπ cubic centimeters. What is k?",
    "86.4",
    "The remaining liquid forms a similar cone. The volume scales by 0.6³. Thus k = 400 × 0.216.",
    { kind: "cone", radius: "", height: "", slant: "" },
  ],
  [
    "pyramid-volume",
    "A right square pyramid has base side length 14 centimeters and triangular faces with slant height 25 centimeters. What is its volume in cubic centimeters?",
    "1568",
    "The slant height reaches the midpoint of a base side. Half of the side is 7, giving vertical height √(25² − 7²) = 24. The volume is 14² × 24 ÷ 3.",
    { kind: "square-pyramid", side: "14 cm", slant: "25 cm" },
    ["784", "1633", "4704"],
  ],
  [
    "pyramid-surface",
    "A right square pyramid has base side length 18 inches and perpendicular height 12 inches. How many square inches of material are needed to cover only its four triangular faces?",
    "540",
    "The distance from the center of the base to a side midpoint is 9 inches. The face slant height is √(12² + 9²) = 15. Four triangles of area 18 × 15 ÷ 2 give 540.",
    { kind: "square-pyramid", side: "18 in", slant: "?" },
  ],
  [
    "stacked-cubes",
    "Eight identical solid cubes with edge length 25 centimeters are arranged to make one larger cube. What is the exterior surface area of the larger cube in square meters?",
    "1.5",
    "The larger cube is two small cubes along each edge, so it measures 50 centimeters, or 0.5 meter, per side. Its six faces have area 6 × 0.5².",
    undefined,
    ["0.375", "3", "15"],
  ],
  [
    "prism-wrapping",
    "A right rectangular box has a square base and an internal height of 18 centimeters. It holds 1,152 cubic centimeters. A label wraps once around the four vertical faces and covers their full height. What is its area in square centimeters?",
    "576",
    "Divide the volume by height to find a base area of 64, so the side length is 8. The four vertical faces have total area 4 × 8 × 18.",
  ],
  [
    "density-cored",
    "A 10-centimeter metal cube has a square tunnel of side length 4 centimeters drilled all the way through it, perpendicular to a face. The metal has density 2.5 grams per cubic centimeter. What mass in kilograms remains?",
    "2.1",
    "Remove 4² × 10 = 160 cubic centimeters from 1,000. The remaining 840 cubic centimeters have mass 2,100 grams, or 2.1 kilograms.",
    undefined,
    ["0.4", "2.5", "2.9"],
  ],
  [
    "surface-from-volume",
    "The volumes of two similar solids are in the ratio 27:64, from smaller to larger. The smaller solid has surface area 216 square centimeters. By how many square centimeters does the larger solid's surface area exceed it?",
    "168",
    "The length scale is the cube root of 64/27, or 4/3. The larger area is 216 × 16/9 = 384, an increase of 168.",
  ],
  [
    "coordinate-area",
    "In the coordinate plane, A is at (−4, 1) and B is at (8, 1). Point C lies at (2, 9). Point D is on AC with y-coordinate 5. What fraction of the area of triangle ABC lies outside triangle ABD?",
    "1/2",
    "The triangles share AB as a base. The heights measured from y = 1 are 8 and 4. Triangle ABD has half the full area, leaving one half outside.",
  ],
  [
    "complementary-trig",
    "Angles A and B are the acute angles of a right triangle. If tan A = 5/12, what is the value of 26 cos B?",
    "10",
    "A 5–12–13 triangle has sin A = 5/13. Because A and B are complementary, cos B = sin A, so 26 cos B = 10.",
    undefined,
    ["12", "24", "26"],
  ],
];

export const PACK_GEOMETRY_QUESTIONS: ExamQuestion[] = items.map(
  ([id, prompt, answer, explanation, figure, distractors], index) => {
    const choices = distractors ? [...distractors] : [];
    const key = (3 * index + 1) % 4;
    if (distractors) choices.splice(key, 0, answer);
    return {
      id: "reviewed-math-geometry-" + id,
      section: "math",
      skill: "Geometry and Trigonometry",
      difficulty: "advanced",
      input: distractors ? "choice" : "number",
      passage: "",
      prompt,
      choices,
      answer: distractors ? String(key) : answer,
      explanation,
      ...(figure ? { figure } : {}),
    };
  },
);

export const isPackGeometryQuestion = (id: string) => id.startsWith("reviewed-math-geometry-");
