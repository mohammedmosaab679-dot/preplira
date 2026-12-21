import type { ActMathFamily } from "./act-forms";
import { graph, shape } from "./act2/math-figures";

// ACT 1 Math questions with a figure. Each takes the place, and the level, of the older family
// named first, so every other question keeps its position in the tests.
// Row: replaced family | skill | prompt | key | three wrong choices | explanation | = formula for the key.
export const ACT_MATH_FIGURE_ROWS = `
e-supplement-complement | Angles | In the figure, A, O and B lie on a line, and angle COB is four times as large as angle AOC. What is the measure of angle COB? | 144° | 36° | 135° | 120° | The two angles add to 180°. With x + 4x = 180, x = 36, so angle COB is 4 × 36° = 144°. | =180/5*4
e-trapezoid-area | Area | What is the area of trapezoid ABCD, in square units? | 57 | 114 | 72 | 42 | The parallel sides are 12 and 7 and the height is 6. The area is ½(12 + 7)(6) = 57. | =(12+7)/2*6
e-trapezoid-height | Pythagorean theorem | In the figure, triangle ABC has a right angle at A, and BCDE is a square. What is the area of the square, in square units? | 100 | 196 | 48 | 40 | The side BC satisfies BC² = 6² + 8² = 100, and BC² is also the area of the square on that side. | =36+64
g-box-diag | Area | In the figure, ABCD is a rectangle and E lies on side CD. What is the area of triangle ABE, in square units? | 70 | 140 | 50 | 35 | The base AB is 14 and the height from E to AB is the width of the rectangle, 10. The area is ½ × 14 × 10 = 70, wherever E is on CD. | =14*10/2
c-equilateral-triangle | Polygons | The figure shows a regular hexagon with sides of length 6. What is its area, in square units? | 54√3 | 36√3 | 9√3 | 108 | The dashed lines cut the hexagon into 6 equilateral triangles with side 6. Each has area (√3/4)(36) = 9√3, so the total is 54√3. | =6*9*Math.sqrt(3)
g-cycles | Rates and graphs | The graph shows a driver's distance from home during a 5-hour trip that included one stop. What was the driver's average speed, in kilometers per hour, while the car was moving? | 55 | 44 | 60 | 50 | The car covered 220 km. It did not move between hours 2 and 3, so it was moving for 4 hours, and 220 ÷ 4 = 55. | =220/4
g-sin-right | Trigonometry | In right triangle ABC, what is the value of sin A? | 8/17 | 15/17 | 8/15 | 17/8 | The hypotenuse is √(15² + 8²) = 17. The side opposite angle A is BC = 8, so sin A = 8/17. | =8/17
f-reflect-point | Coordinate geometry | Triangle PQR is reflected across the y-axis. What are the coordinates of the image of point R? | (−5, 4) | (5, −4) | (−5, −4) | (4, −5) | R is at (5, 4). A reflection across the y-axis changes the sign of the x-coordinate and leaves y the same.
g-tri-area-sin | Perimeter | In the figure, ABCE is a square with sides of length 8, and D is 3 units above the midpoint of side CE. What is the perimeter of pentagon ABCDE? | 34 | 40 | 30 | 32 | Half of CE is 4, so CD = √(4² + 3²) = 5 and DE = 5. The perimeter is 8 + 8 + 5 + 5 + 8 = 34. | =24+10
c-composite-semicircle | Area | In the figure, two circles of the same size touch each other and the sides of rectangle ABCD. What is the area inside the rectangle but outside the circles, in square units? | 200 − 50π | 200 − 100π | 200 − 25π | 50π | The height of the rectangle is 10, so each radius is 5 and each circle has area 25π. The rectangle has area 200, which leaves 200 − 50π.
e-l-shape | Perimeter | In the figure, sides that meet are perpendicular. What is the perimeter of the figure, in units? | 42 | 72 | 54 | 108 | The horizontal steps add up to 12 and the vertical steps add up to 9. The perimeter equals that of a 12 by 9 rectangle: 2(12 + 9) = 42. | =2*(12+9)
f-chord-length | Circles | In the figure, OA is 10 and M is the midpoint of chord AB, with OM = 6. What is the area of triangle OAB, in square units? | 48 | 96 | 60 | 30 | OM is perpendicular to the chord, so AM = √(10² − 6²) = 8 and AB = 16. The area is ½ × 16 × 6 = 48. | =16*6/2
g-trig-3060 | Special right triangles | In the figure, BD is perpendicular to AC. What is the length of BC? | 4√2 | 4 | 8√2 | 4√3 | In the 30-60-90 triangle ABD, BD is half of 8, or 4. Triangle BDC is a 45-45-90 triangle, so BC = 4√2. | =4*Math.SQRT2
c-pythagorean-triple | Pythagorean theorem | In rectangle ABCD, what is the perimeter, in units? | 68 | 50 | 100 | 34 | The other side is √(26² − 24²) = √100 = 10. The perimeter is 2(24 + 10) = 68. | =2*(24+10)
e-complement-multiple | Angles | In the figure, A, C and D lie on a line. What is the measure of angle B? | 70° | 35° | 50° | 60° | The exterior angle equals the sum of the two remote angles: (x + 15) + 2x = 120, so x = 35. Angle B is 2 × 35° = 70°. | =2*(120-15)/3
e-square-diagonal | Area | In the figure, the corners of square EFGH are the midpoints of the sides of square ABCD, and AB = 10. What is the area of EFGH, in square units? | 50 | 25 | 75 | 100 | Each corner triangle has legs of 5 and area 12.5. The four of them cover 50 of the 100 square units, which leaves 50. | =100-4*12.5
f-abs-intercepts | Graphs of functions | The graph of y = −|x − 2| + 3 is shown. What is the area of the triangle enclosed by the graph and the x-axis, in square units? | 9 | 18 | 6 | 12 | The graph meets the x-axis at −1 and 5, so the base is 6. The highest point is 3 above the axis. The area is ½ × 6 × 3 = 9. | =6*3/2
b-circle-diameter | Circles | In the figure, chords AB and CD of the circle meet at E, with AE = 4, EB = 6 and CE = 3. What is the length of chord CD? | 11 | 8 | 9 | 12 | When two chords cross, the products of their parts are equal: 4 × 6 = 3 × ED. So ED = 8 and CD = 3 + 8 = 11. | =3+24/3
e-circle-in-square | Area | In the figure, square ABCD is inscribed in a circle with radius 4. What is the area inside the circle but outside the square, in square units? | 16π − 32 | 16π − 64 | 8π − 16 | 16π − 16 | The diagonal of the square is the diameter, 8, so its area is ½ × 8 × 8 = 32. The circle has area 16π.
d-tangent | Circles | In the figure, segment PA is tangent to the circle with center O at point A. What is the area of triangle OAP, in square units? | 18√3 | 36√3 | 6√3 | 36 | A tangent is perpendicular to the radius, so PA = 6 tan 60° = 6√3. The area is ½ × 6 × 6√3 = 18√3. | =18*Math.sqrt(3)
c-triangle-third-angle | Angles | In the figure, AB = AC, and B, C and D lie on a line. What is the measure of angle ACD? | 110° | 70° | 140° | 40° | The base angles are equal: (180° − 40°)/2 = 70°. Angle ACD is 180° − 70° = 110°. | =180-70
c-parallel-same-side | Angles | In the figure, lines AB and CD are parallel. What is the measure of the acute angle formed by line CD and line PQ? | 80° | 20° | 100° | 60° | The marked angles are alternate interior angles, so 5x = 3x + 40 and x = 20. Each is 100°, so the acute angle is 180° − 100° = 80°. | =180-5*20
f-triangle-area | Coordinate geometry | What is the area of the triangle shown, in square units? | 24 | 48 | 30 | 20 | The horizontal base runs from x = −3 to x = 5, a length of 8. The top vertex is 6 units above it. The area is ½ × 8 × 6 = 24. | =8*6/2
b-vertex | Quadratic functions | The graph of the quadratic function f is shown. What is f(8)? | 21 | 5 | 24 | 12 | The zeros are 1 and 5 and the vertex is (3, −4), so f(x) = (x − 1)(x − 5). Then f(8) = 7 × 3 = 21. | =7*3
e-rhombus-area | Area | In the figure, ABCD is a rhombus with sides of length 10, and AC = 12. What is its area, in square units? | 96 | 192 | 48 | 60 | The diagonals bisect each other at right angles, so half of BD is √(10² − 6²) = 8 and BD = 16. The area is ½ × 12 × 16 = 96. | =12*16/2
e-isosceles-exterior | Pythagorean theorem | In right triangle ABC, what is the length of side AC? | 17 | 15 | 10 | 16 | x² + 8² = (x + 2)² gives 64 = 4x + 4, so x = 15 and AC = 15 + 2 = 17. | =60/4+2
g-right-perimeter | Circles | The circle with center O has a radius of 9. What is the area of the larger sector AOB, in square units? | 63π | 18π | 81π | 14π | The larger sector has a central angle of 360° − 80° = 280°. Its area is (280/360) × 81π = 63π. | =280/360*81*Math.PI
e-square-area-perimeter | Perimeter | In the figure, ABEF is a square with an area of 49 square units, and BC = 5. What is the perimeter of rectangle ACDF, in units? | 38 | 84 | 28 | 24 | The square has sides of length 7, so the rectangle is 12 by 7. Its perimeter is 2(12 + 7) = 38. | =2*(12+7)
b-slope | Lines | What is the slope of the line shown? | 3/2 | 2/3 | −3/2 | 3 | The line passes through (−2, −1) and (2, 5). Its slope is (5 − (−1))/(2 − (−2)) = 6/4 = 3/2. | =6/4
c-inscribed-angle | Circles | In the figure, A, B and C lie on the circle with center O. What is the measure of angle OAC? | 55° | 35° | 70° | 110° | The central angle AOC is twice the inscribed angle, or 70°. Triangle AOC is isosceles, so angle OAC is (180° − 70°)/2 = 55°. | =(180-70)/2
c-similar-triangles | Similar triangles | In the figure, posts BD and CE are vertical, and A, D and E lie on a line. How tall is post CE, in meters? | 10 | 6 | 13 | 22.5 | Triangles ABD and ACE are similar, so 4/6 = CE/15. Then CE = 15 × 4/6 = 10. | =15*4/6
b-circle-radius | Circles | In the figure, circles with centers A, B and C have radii of 3, 5 and 2, and each circle touches the other two. What is the perimeter of triangle ABC, in units? | 20 | 10 | 15 | 30 | The distance between the centers of touching circles is the sum of the radii: 8, 7 and 5. The perimeter is 8 + 7 + 5 = 20. | =8+7+5
f-transform-vertex | Transformations | The complete graph of the function f is shown. What is the maximum value of g(x) = 2f(x − 1) + 3? | 11 | 8 | 14 | 7 | The greatest value of f is 4. The shift to the right does not change it, so the greatest value of g is 2 × 4 + 3 = 11. | =2*4+3
b-exp-time | Exponential functions | The graph of the function f(x) = a(b)ˣ is shown. What is f(5)? | 2 | 4 | 0 | 1 | The graph passes through (0, 64) and (1, 32), so a = 64 and b = ½. Then f(5) = 64/32 = 2. | =64/32
e-exterior-sides | Polygons | The figure shows a regular pentagon with side AB extended to F. What is the measure of angle CBF? | 72° | 108° | 60° | 54° | The exterior angles of any polygon add to 360°. In a regular pentagon each is 360° ÷ 5 = 72°. | =360/5
b-y-intercept | Lines | The line shown is extended in both directions. What is the x-coordinate of the point on the line where y = 10? | 8 | 7 | 13 | 5 | The line has y-intercept −2 and slope 6/4 = 3/2. Then 10 = (3/2)x − 2 gives x = 8. | =12/1.5
f-axis-sym | Quadrilaterals | In the figure, AB = AD and CB = CD. What is the measure of angle C? | 60° | 70° | 80° | 110° | The figure is symmetric about line AC, so angle D is also 110°. The angles add to 360°, so angle C is 360° − 80° − 220° = 60°. | =360-80-220
c-arc-length | Circles | The circle with center O has a radius of 12. What is the length of the shorter arc AB, in units? | 10π | 5π | 60π | 20π | The arc is 150/360 of the circumference, and the circumference is 24π. The arc length is 10π. | =150/360*24*Math.PI
g-trig-extreme | Trigonometry | The graph of y = a sin x + d is shown, where a and d are constants. What is the value of a + d? | 5 | 2 | 3 | 8 | The midline is (5 + (−1))/2 = 2, so d = 2. The amplitude is 5 − 2 = 3, so a = 3 and a + d = 5. | =2+3
c-box-surface-area | Area | In the figure, two circles have the same center O. The smaller has a radius of 4 and the larger has a radius of 7. What is the area between them, in square units? | 33π | 9π | 3π | 65π | The areas are 49π and 16π, and 49π − 16π = 33π. | =33*Math.PI
e-diagonals-to-angle-sum | Angles | In the figure, ABCD is a square and triangle ABE is equilateral. What is the measure of angle ADE? | 75° | 60° | 30° | 45° | Angle DAE is 90° − 60° = 30°. Since AD = AB = AE, triangle ADE is isosceles, and angle ADE is (180° − 30°)/2 = 75°. | =(180-30)/2
f-exp-two-points | Systems of equations | The graphs of y = ½x + 1 and y = −x + 6 are shown. What are the coordinates of the point where the lines meet? | (10/3, 8/3) | (3, 3) | (10/3, 5/2) | (4, 2) | Setting ½x + 1 = −x + 6 gives 1.5x = 5, so x = 10/3. Then y = 6 − 10/3 = 8/3.
b-projectile | Quadratic functions | The graph shows the height of a water balloon that follows a parabola. What is its height, in feet, 1 second after launch? | 60 | 48 | 66 | 56 | The vertex is (2, 76) and the graph passes through (0, 12), so h = −16(t − 2)² + 76. At t = 1, h = −16 + 76 = 60. | =76-16
`;

const plot = (f: (x: number) => number, from: number, to: number) =>
  Array.from({ length: 49 }, (_, i): [number, number] => {
    const x = from + ((to - from) * i) / 48;
    return [Number(x.toFixed(3)), Number(f(x).toFixed(3))];
  });

export const ACT_MATH_FIGURES = {
  "e-supplement-complement": shape(
    { A: [-5, 0], O: [0, 0], B: [5, 0], C: [-4.05, 2.94] },
    "A-B O-C",
    "A, O and B lie on a line, and ray OC is above it.",
  ),
  "e-trapezoid-area": shape(
    { A: [0, 0], B: [12, 0], C: [7, 6], D: [0, 6] },
    "A-B B-C C-D D-A",
    "Trapezoid ABCD with AB = 12, CD = 7 and AD = 6. AB is parallel to CD, and AD is perpendicular to both.",
    {
      right: ["B A D", "A D C"],
      labels: [
        [6, -0.7, "12"],
        [3.5, 6.6, "7"],
        [-0.6, 3, "6"],
      ],
    },
  ),
  "e-trapezoid-height": shape(
    { A: [0, 0], B: [6, 0], C: [0, 8], D: [8, 14], E: [14, 6] },
    "A-B A-C B-C C-D D-E E-B",
    "Right triangle ABC with the right angle at A, AB = 6 and AC = 8. Square BCDE is drawn outward on side BC.",
    {
      right: ["B A C"],
      labels: [
        [3, -1, "6"],
        [-0.9, 4, "8"],
      ],
    },
  ),
  "g-box-diag": shape(
    { A: [0, 0], B: [14, 0], C: [14, 10], D: [0, 10], E: [5, 10] },
    "A-B B-C C-D D-A A-E B-E",
    "Rectangle ABCD with AB = 14 and BC = 10. E is on CD, with DE = 5. Segments AE and BE are drawn.",
    {
      labels: [
        [7, -1, "14"],
        [14.9, 5, "10"],
        [2.5, 10.8, "5"],
      ],
    },
  ),
  "c-equilateral-triangle": shape(
    { _a: [6, 0], _b: [3, 5.196], _c: [-3, 5.196], _d: [-6, 0], _e: [-3, -5.196], _f: [3, -5.196] },
    "_a-_b _b-_c _c-_d _d-_e _e-_f _f-_a _a~_d _b~_e _c~_f",
    "A regular hexagon with side 6. Dashed lines join opposite corners.",
    { labels: [[0, -5.9, "6"]] },
  ),
  "g-cycles": graph(
    "",
    [0, 5, 1],
    [0, 240, 40],
    [
      [
        "Car",
        [3.2, 170],
        [
          [0, 0],
          [2, 100],
          [3, 100],
          [5, 220],
        ],
      ],
    ],
    {
      xLabel: "Time (hours)",
      yLabel: "Distance (km)",
      caption: "Distance from home",
    },
  ),
  "g-sin-right": shape(
    { A: [0, 0], C: [15, 0], B: [15, 8] },
    "A-C C-B A-B",
    "Right triangle ABC with the right angle at C, AC = 15 and BC = 8.",
    {
      right: ["A C B"],
      labels: [
        [7.5, -1, "15"],
        [16, 4, "8"],
      ],
    },
  ),
  "f-reflect-point": graph(
    "",
    [-6, 6, 1],
    [-5, 5, 1],
    [
      [
        "P(1, 1)",
        [0.2, 0.4],
        [
          [1, 1],
          [5, 1],
        ],
      ],
      [
        "Q(5, 1)",
        [4.4, 0.4],
        [
          [5, 1],
          [5, 4],
        ],
      ],
      [
        "R(5, 4)",
        [4.4, 4.3],
        [
          [5, 4],
          [1, 1],
        ],
      ],
    ],
  ),
  "g-tri-area-sin": shape(
    { A: [0, 0], B: [8, 0], C: [8, 8], D: [4, 11], E: [0, 8] },
    "A-B B-C C-D D-E E-A C~E",
    "Pentagon ABCDE made of square ABCE with side 8 and triangle CDE on top of it.",
    {
      labels: [
        [4, -0.8, "8"],
        [8.8, 4, "8"],
      ],
    },
  ),
  "c-composite-semicircle": shape(
    { A: [0, 0], B: [20, 0], C: [20, 10], D: [0, 10], _o: [5, 5], _p: [15, 5] },
    "A-B B-C C-D D-A",
    "Rectangle ABCD with AB = 20 and BC = 10. Two equal circles side by side touch each other and the sides.",
    {
      circles: [
        ["_o", 5],
        ["_p", 5],
      ],
      labels: [
        [10, -1, "20"],
        [21, 5, "10"],
      ],
    },
  ),
  "e-l-shape": shape(
    {
      _a: [0, 0],
      _b: [12, 0],
      _c: [12, 3],
      _d: [8, 3],
      _e: [8, 6],
      _f: [4, 6],
      _g: [4, 9],
      _h: [0, 9],
    },
    "_a-_b _b-_c _c-_d _d-_e _e-_f _f-_g _g-_h _h-_a",
    "A figure like a staircase with three steps. The bottom side is 12 and the left side is 9.",
    {
      labels: [
        [6, -0.7, "12"],
        [-0.6, 4.5, "9"],
      ],
    },
  ),
  "f-chord-length": shape(
    { O: [0, 0], A: [-8, 6], B: [8, 6], M: [0, 6] },
    "A-B O-A O-B O~M",
    "A circle with center O and radius 10. M is the midpoint of chord AB, and OM is 6.",
    {
      circles: [["O", 10]],
      labels: [
        [-4.9, 2.4, "10"],
        [0.9, 3.2, "6"],
      ],
    },
  ),
  "g-trig-3060": shape(
    { A: [0, 0], D: [6.928, 0], B: [6.928, 4], C: [10.928, 0] },
    "A-C A-B B-C B~D",
    "Triangle ABC with D on AC and BD perpendicular to AC. AB is 8, angle A is 30° and angle C is 45°.",
    {
      right: ["B D C"],
      labels: [
        [3, 2.4, "8"],
        [2.1, 0.5, "30°"],
        [9.5, 0.5, "45°"],
      ],
    },
  ),
  "c-pythagorean-triple": shape(
    { A: [0, 0], B: [24, 0], C: [24, 10], D: [0, 10] },
    "A-B B-C C-D D-A A-C",
    "Rectangle ABCD with diagonal AC. AB is 24 and AC is 26.",
    {
      labels: [
        [12, -1.5, "24"],
        [11, 6.4, "26"],
      ],
    },
  ),
  "e-complement-multiple": shape(
    { A: [0, 0], C: [10, 0], D: [15, 0], B: [5.924, 7.06] },
    "A-D A-B B-C",
    "Triangle ABC with side AC extended to D. Angle A is (x + 15)°, angle B is (2x)° and angle BCD is 120°.",
    {
      labels: [
        [2.6, 0.7, "(x + 15)°"],
        [5.9, 5.5, "(2x)°"],
        [11, 0.8, "120°"],
      ],
    },
  ),
  "e-square-diagonal": shape(
    {
      A: [0, 0],
      B: [10, 0],
      C: [10, 10],
      D: [0, 10],
      E: [5, 0],
      F: [10, 5],
      G: [5, 10],
      H: [0, 5],
    },
    "A-B B-C C-D D-A E-F F-G G-H H-E",
    "Square ABCD with AB = 10. E, F, G and H are the midpoints of its sides and are joined to form a square.",
  ),
  "f-abs-intercepts": graph(
    "",
    [-3, 7, 1],
    [-2, 4, 1],
    [
      [
        "y",
        [3.4, 2.4],
        [
          [-3, -2],
          [2, 3],
          [7, -2],
        ],
      ],
    ],
  ),
  "b-circle-diameter": shape(
    { A: [-4, 0], B: [6, 0], C: [0, -3], D: [0, 8], E: [0, 0], _o: [1, 2.5] },
    "A-B C-D",
    "A circle with chords AB and CD that cross at E. AE is 4, EB is 6 and CE is 3.",
    {
      circles: [["_o", 5.59]],
      labels: [
        [-2, 0.6, "4"],
        [3, 0.6, "6"],
        [0.6, -1.5, "3"],
      ],
    },
  ),
  "e-circle-in-square": shape(
    { A: [-2.828, -2.828], B: [2.828, -2.828], C: [2.828, 2.828], D: [-2.828, 2.828], _o: [0, 0] },
    "A-B B-C C-D D-A _o~C",
    "Square ABCD with all four corners on a circle of radius 4.",
    { circles: [["_o", 4]], labels: [[1, 1.7, "4"]] },
  ),
  "d-tangent": shape(
    { O: [0, 0], A: [6, 0], P: [6, 10.392] },
    "O-A A-P O-P",
    "A circle with center O and radius 6. PA touches the circle at A, and angle AOP is 60°.",
    {
      circles: [["O", 6]],
      right: ["O A P"],
      labels: [
        [3, -0.9, "6"],
        [1.7, 1, "60°"],
      ],
    },
  ),
  "c-triangle-third-angle": shape(
    { B: [0, 0], C: [6, 0], D: [10, 0], A: [3, 8.24] },
    "B-D A-B A-C",
    "Triangle ABC with AB = AC and angle A = 40°. Side BC is extended to D.",
    { labels: [[3, 6.2, "40°"]] },
  ),
  "c-parallel-same-side": shape(
    { A: [-1, 4], B: [9, 4], C: [-1, 0], D: [9, 0], P: [4.41, 6], Q: [2.65, -2] },
    "A-B C-D P-Q",
    "Parallel lines AB and CD are crossed by line PQ. The alternate interior angles are (5x)°, above CD on the left, and (3x + 40)°, below AB on the right.",
    {
      labels: [
        [1.9, 0.6, "(5x)°"],
        [5.9, 3.3, "(3x + 40)°"],
      ],
    },
  ),
  "f-triangle-area": graph(
    "",
    [-4, 6, 1],
    [-2, 6, 1],
    [
      [
        "",
        [0, 0],
        [
          [-3, -1],
          [5, -1],
          [2, 5],
          [-3, -1],
        ],
      ],
    ],
  ),
  "b-vertex": graph(
    "",
    [-1, 7, 1],
    [-5, 6, 1],
    [["f", [6.05, 4.3], plot((x) => (x - 1) * (x - 5), 0, 6)]],
  ),
  "e-rhombus-area": shape(
    { A: [-6, 0], B: [0, -8], C: [6, 0], D: [0, 8] },
    "A-B B-C C-D D-A A~C B~D",
    "Rhombus ABCD with side 10 and diagonal AC = 12. Both diagonals are dashed.",
    { labels: [[-4.1, 4.9, "10"]] },
  ),
  "e-isosceles-exterior": shape(
    { A: [0, 0], B: [15, 0], C: [15, 8] },
    "A-B B-C A-C",
    "Right triangle ABC with the right angle at B. AB is x, BC is 8 and AC is x + 2.",
    {
      right: ["A B C"],
      labels: [
        [7.5, -1, "x"],
        [16, 4, "8"],
        [6.4, 5, "x + 2"],
      ],
    },
  ),
  "g-right-perimeter": shape(
    { O: [0, 0], A: [9, 0], B: [1.563, 8.863] },
    "O-A O-B",
    "A circle with center O and radius 9. Angle AOB is 80°.",
    {
      circles: [["O", 9]],
      labels: [
        [2, 1.5, "80°"],
        [4.8, -1.1, "9"],
      ],
    },
  ),
  "e-square-area-perimeter": shape(
    { A: [0, 0], B: [7, 0], C: [12, 0], D: [12, 7], E: [7, 7], F: [0, 7] },
    "A-C C-D D-F F-A B-E",
    "Rectangle ACDF is divided by segment BE into square ABEF and a rectangle. BC is 5.",
    { labels: [[9.5, -0.7, "5"]] },
  ),
  "b-slope": graph(
    "",
    [-4, 5, 1],
    [-4, 7, 1],
    [
      [
        "",
        [0, 0],
        [
          [-4, -4],
          [3.333, 7],
        ],
      ],
    ],
  ),
  "c-inscribed-angle": shape(
    { O: [0, 0], A: [-2.868, -4.096], C: [2.868, -4.096], B: [-0.868, 4.924] },
    "B-A B-C O-A O-C A-C",
    "A circle with center O. A, B and C are on the circle, and angle ABC is 35°.",
    { circles: [["O", 5]], labels: [[-0.64, 2.3, "35°"]] },
  ),
  "c-similar-triangles": shape(
    { A: [0, 0], B: [6, 0], C: [15, 0], D: [6, 4], E: [15, 10] },
    "A-C A-E B-D C-E",
    "A, B and C lie on level ground, with AB = 6 m and BC = 9 m. Post BD is 4 m tall. The line AE passes through D.",
    {
      right: ["A B D", "A C E"],
      labels: [
        [3, -0.9, "6 m"],
        [10.5, -0.9, "9 m"],
        [7.3, 1.9, "4 m"],
      ],
    },
  ),
  "b-circle-radius": shape(
    { A: [0, 0], B: [8, 0], C: [2.5, 4.33] },
    "A-B B-C A-C",
    "Three circles with centers A, B and C and radii 3, 5 and 2. Each touches the other two.",
    {
      circles: [
        ["A", 3],
        ["B", 5],
        ["C", 2],
      ],
    },
  ),
  "f-transform-vertex": graph(
    "",
    [-5, 5, 1],
    [-3, 5, 1],
    [
      [
        "f",
        [0.2, 3.3],
        [
          [-4, -2],
          [-1, 4],
          [3, 0],
        ],
      ],
    ],
  ),
  "b-exp-time": graph(
    "",
    [0, 4, 1],
    [0, 64, 8],
    [["f", [0.8, 42], plot((x) => 64 * 0.5 ** x, 0, 4)]],
  ),
  "e-exterior-sides": shape(
    { A: [0, 0], B: [4, 0], C: [5.236, 3.804], D: [2, 6.155], E: [-1.236, 3.804], F: [7.5, 0] },
    "A-F B-C C-D D-E E-A",
    "Regular pentagon ABCDE with side AB extended past B to F.",
  ),
  "b-y-intercept": graph(
    "",
    [-2, 6, 1],
    [-5, 6, 1],
    [
      [
        "",
        [0, 0],
        [
          [-2, -5],
          [5.333, 6],
        ],
      ],
    ],
  ),
  "f-axis-sym": shape(
    { A: [0, 4], B: [-2.571, 0.936], C: [0, -3.517], D: [2.571, 0.936] },
    "A-B B-C C-D D-A",
    "Quadrilateral ABCD with AB = AD and CB = CD. Angle A is 80° and angle B is 110°.",
    {
      labels: [
        [0, 3, "80°"],
        [-1.65, 0.85, "110°"],
      ],
    },
  ),
  "c-arc-length": shape(
    { O: [0, 0], A: [0, 12], B: [6, -10.392] },
    "O-A O-B",
    "A circle with center O and radius 12. Angle AOB is 150°.",
    {
      circles: [["O", 12]],
      labels: [
        [2.8, 0.9, "150°"],
        [-1.2, 6, "12"],
      ],
    },
  ),
  "g-trig-extreme": graph(
    "",
    [0, 360, 90],
    [-2, 6, 1],
    [["y", [130, 4.9], plot((x) => 3 * Math.sin((x * Math.PI) / 180) + 2, 0, 360)]],
    { xLabel: "x (degrees)" },
  ),
  "c-box-surface-area": shape(
    { O: [0, 0], A: [4, 0], B: [-4.95, 4.95] },
    "O-A O-B",
    "Two circles with center O. A is on the smaller circle, with OA = 4. B is on the larger circle, with OB = 7.",
    {
      circles: [
        ["O", 4],
        ["O", 7],
      ],
      labels: [
        [2, -0.8, "4"],
        [-3.2, 4.4, "7"],
      ],
    },
  ),
  "e-diagonals-to-angle-sum": shape(
    { A: [0, 0], B: [8, 0], C: [8, 8], D: [0, 8], E: [4, 6.928] },
    "A-B B-C C-D D-A A-E B-E D-E",
    "Square ABCD with point E inside it. Triangle ABE is equilateral, and segment DE is drawn.",
  ),
  "f-exp-two-points": graph(
    "",
    [-2, 7, 1],
    [-1, 7, 1],
    [
      [
        "",
        [0, 0],
        [
          [-2, 0],
          [7, 4.5],
        ],
      ],
      [
        " ",
        [0, 0],
        [
          [-1, 7],
          [7, -1],
        ],
      ],
    ],
  ),
  "b-projectile": graph(
    "",
    [0, 4, 1],
    [0, 80, 10],
    [["Height", [2.9, 68], plot((x) => 76 - 16 * (x - 2) ** 2, 0, 4)]],
    {
      xLabel: "Time (s)",
      yLabel: "Height (ft)",
      caption: "Height of a water balloon",
    },
  ),
};

export type ActMathFigureRow = {
  id: keyof typeof ACT_MATH_FIGURES;
  skill: string;
  prompt: string;
  choices: [string, string, string, string];
  explanation: string;
  /** Arithmetic that recomputes a numeric key; only the tests read it. */
  check?: string;
};

export const ACT_MATH_FIGURE_QUESTIONS: ActMathFigureRow[] = ACT_MATH_FIGURE_ROWS.split("\n")
  .filter((line) => line.trim())
  .map((line) => {
    const [
      id = "",
      skill = "",
      prompt = "",
      a = "",
      b = "",
      c = "",
      d = "",
      explanation = "",
      check,
    ] = line.split(" | ");
    return {
      id: id as ActMathFigureRow["id"],
      skill,
      prompt,
      choices: [a, b, c, d],
      explanation,
      ...(check ? { check } : {}),
    };
  });

/** Puts each figure question where the family it replaces was. */
export function withFigures(families: ActMathFamily[]): ActMathFamily[] {
  const rows = new Map<string, ActMathFigureRow>(ACT_MATH_FIGURE_QUESTIONS.map((r) => [r.id, r]));
  return families.map((family) => {
    const row = rows.get(family.id);
    if (!row) return family;
    const [answer, ...wrong] = row.choices;
    const { figure } = ACT_MATH_FIGURES[row.id];
    return {
      id: `fig-${family.id}`,
      skill: row.skill,
      level: family.level,
      make: () => ({
        prompt: row.prompt,
        answer,
        wrong,
        explanation: row.explanation,
        figure,
      }),
    };
  });
}
