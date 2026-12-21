// Original Math 1 items, Geometry half. Same row format as math1-algebra.ts.
export const MATH1_GEOMETRY = `
# Angles and lines
@a1 What is the measure of angle APC? | 85° | 95° | 15° | 130° | Draw a line through P parallel to AB. It splits angle APC into angles equal to 35° and 50°, so the angle is 85°. | =35+50
A line crosses two parallel lines. Two angles on the same side of it, between the parallel lines, measure (3x + 10)° and (2x + 20)°. What is the measure of the larger angle? | 100° | 80° | 30° | 120° | The two angles add to 180°: 5x + 30 = 180, so x = 30. The angles are 100° and 80°. | =3*30+10
@a2 What is the measure of angle AOC? | 50° | 20° | 40° | 70° | The three angles make a straight angle: (2x + 10) + 90 + (x + 20) = 180. So x = 20 and angle AOC is 50°. | =2*20+10
Four angles around a point are in the ratio 2 : 3 : 4 : 6. How many degrees greater is the largest angle than the smallest? | 96° | 24° | 144° | 48° | The 15 parts make 360°, so each part is 24°. The difference is 6 − 2 = 4 parts, which is 96°. | =360/15*4
# Triangle angles and sides
@t1 What is the measure of angle BDC? | 82° | 98° | 64° | 116° | Angle ABC is 180° − 50° − 66° = 64°, so angle DBC is 32°. Then angle BDC is 180° − 66° − 32° = 82°. | =180-66-(180-50-66)/2
Two sides of a triangle have lengths 7 and 12. The third side is a whole number and the perimeter is even. How many lengths are possible for the third side? | 6 | 13 | 7 | 5 | The third side is between 5 and 19. For an even perimeter it must be odd: 7, 9, 11, 13, 15 or 17. | =6
In triangle ABC, angle A is (x + 30)° and angle B is (2x + 5)°. The exterior angle at C is (4x + 10)°. What is the measure of interior angle C? | 70° | 110° | 25° | 55° | The exterior angle equals the sum of the two remote angles: 3x + 35 = 4x + 10, so x = 25. The exterior angle is 110° and angle C is 70°. | =180-(4*25+10)
@t2 What is the measure of angle BAC? | 78° | 44° | 68° | 112° | Since BD = AD, angle BAD is 34° and angle ADC is 68°. Since AD = AC, angle C is 68°. Then angle BAC is 180° − 34° − 68° = 78°. | =180-34-68
# Isosceles and equilateral triangles
The vertex angle of an isosceles triangle is 44°. What is each base angle? | 68° | 44° | 46° | 136° | The base angles share 180 − 44 = 136, so each is 68°. | =(180-44)/2
An equilateral triangle has a perimeter of 24. What is its height? | 4√3 | 8 | 4 | 8√3 | Each side is 8. The height splits it into right triangles with legs 4 and 4√3. | =4*Math.sqrt(3)
An isosceles triangle has sides of 10, 10 and 12. What is its area? | 48 | 60 | 96 | 50 | The height to the side of 12 is √(100 − 36) = 8. The area is 12 × 8/2 = 48. | =12*Math.sqrt(100-36)/2
An isosceles triangle has two sides of length 4 and 9. What is its perimeter? | 22 | 17 | 13 | 26 | The sides 4, 4, 9 cannot form a triangle because 4 + 4 < 9. So the sides are 4, 9 and 9. | =4+9+9
# Congruence and proof
Which information is NOT enough to prove that two triangles are congruent? | Three pairs of equal angles | Three pairs of equal sides | Two sides and the angle between them | Two angles and the side between them | Equal angles give the same shape but not always the same size.
Triangle ABC is congruent to triangle DEF. AB = 7, BC = 9 and DF = 12. What is the perimeter of triangle DEF? | 28 | 21 | 19 | 16 | DF matches AC, so AC = 12. The perimeter is 7 + 9 + 12 = 28. | =7+9+12
What is the converse of "If a figure is a square, then it is a rectangle"? | If a figure is a rectangle, then it is a square. | If a figure is not a square, then it is not a rectangle. | If a figure is not a rectangle, then it is not a square. | A square is not a rectangle. | The converse switches the "if" part and the "then" part.
Which figure is a counterexample to "Every quadrilateral with four equal sides is a square"? | A rhombus with angles of 60° and 120° | A rectangle with sides 3 and 5 | A square with side 4 | A trapezoid with one right angle | A counterexample must have four equal sides and still not be a square. This rhombus does.
# Similarity
@s1 The area of triangle ADE is 27. What is the area of quadrilateral DBCE? | 48 | 75 | 45 | 18 | The side ratio is AB/AD = 10/6 = 5/3, so the area of ABC is 27 × 25/9 = 75. Subtracting 27 leaves 48. | =27*(10/6)**2-27
A person 1.5 m tall stands 8 m from a lamp post that is 4.5 m tall. How long, in meters, is the person's shadow from the lamp? | 4 | 2.7 | 12 | 24 | Similar triangles give 1.5/s = 4.5/(s + 8). Then 1.5s + 12 = 4.5s and s = 4. | =1.5*8/(4.5-1.5)
@s2 What is the area of triangle ABC? | 39 | 78 | 36 | 18 | Triangles ACD and CBD are similar, so CD² = 4 × 9 and CD = 6. The area is ½ × 13 × 6 = 39. | =13*Math.sqrt(36)/2
On a map, 1 cm represents 200 m. A park has an area of 6 cm² on the map. What is its actual area in square meters? | 240,000 | 1,200 | 48,000 | 2,400 | One square centimeter represents 200 × 200 = 40,000 m², so 6 cm² represents 240,000 m². | =6*200*200
# Right triangles
@r1 What is the perimeter of quadrilateral ABCD? | 46 | 61 | 44 | 38 | AC = √(9² + 12²) = 15, so AD = √(15² + 8²) = 17. The perimeter is 9 + 12 + 8 + 17 = 46. | =9+12+8+Math.hypot(15,8)
A hiker walks 9 km north, 5 km east and then 3 km north. How many kilometers is the hiker from the starting point, in a straight line? | 13 | 17 | 11 | 7 | The hiker is 12 km north and 5 km east of the start, and √(12² + 5²) = 13. | =Math.hypot(12,5)
@r2 What is the shortest distance from point B to side AC? | 120/13 | 12 | 60/13 | 10 | The height to BC is √(13² − 5²) = 12, so the area is 60. With AC as the base, ½ × 13 × h = 60 gives h = 120/13. | =120/13
A 25-foot ladder leans against a wall with its foot 7 feet from the wall. The top slides down 4 feet. How many feet does the foot of the ladder move? | 8 | 4 | 15 | 11 | The top was at √(625 − 49) = 24 feet and is now at 20 feet. The foot is now √(625 − 400) = 15 feet away, so it moved 8 feet. | =15-7
# Special right triangles
The diagonal of a square is 10. What is its side length? | 5√2 | 5 | 10√2 | 2√5 | In a 45-45-90 triangle the leg is the hypotenuse divided by √2: 10/√2 = 5√2. | =10/Math.sqrt(2)
In a 30-60-90 triangle the hypotenuse is 14. How long is the side opposite the 60° angle? | 7√3 | 7 | 14√3 | 7√2 | The short leg is 7, and the side opposite 60° is √3 times it. | =7*Math.sqrt(3)
A right isosceles triangle has legs of 6. What is its perimeter? | 12 + 6√2 | 18 | 12 + 6√3 | 24 | The hypotenuse is 6√2, so the perimeter is 6 + 6 + 6√2. | =12+6*Math.sqrt(2)
A regular hexagon has sides of 4. What is its area? | 24√3 | 96 | 16√3 | 24 | It is made of 6 equilateral triangles, each of area (√3/4)(16) = 4√3. | =6*Math.sqrt(3)/4*16
# Right triangle trigonometry
@g1 What is the height of the tower, in meters? | 10√3 | 20√3 | 10 | 20 | Angle ATB is 60° − 30° = 30°, so BT = AB = 20. Then the height is 20 sin 60° = 10√3. | =20*Math.sin(Math.PI/3)
In a right triangle, sin A = 5/13 and the hypotenuse is 39. What is the perimeter of the triangle? | 90 | 54 | 51 | 75 | The triangle is a 5-12-13 triangle enlarged by 3, so its sides are 15, 36 and 39. | =15+36+39
@g2 What is the length of BC? | 13 | 12 | 15 | 5√3 | BD = 10 sin 30° = 5. Since tan C = 5/12, DC = 12, and BC = √(5² + 12²) = 13. | =Math.hypot(5,12)
For an acute angle θ, cos θ = 0.6. What is the value of sin θ + tan θ? | 32/15 | 7/5 | 8/15 | 23/20 | sin θ = 0.8 = 4/5 and tan θ = 0.8/0.6 = 4/3. Their sum is 12/15 + 20/15 = 32/15. | =0.8+0.8/0.6
# Quadrilaterals
@q1 What is the area of the parallelogram? | 40 | 80 | 40√3 | 36 | The height is 8 sin 30° = 4, so the area is 10 × 4 = 40. | =10*8/2
The diagonals of a rhombus are 16 and 30. What is its perimeter? | 68 | 92 | 34 | 46 | The diagonals bisect each other at right angles, so each side is √(8² + 15²) = 17. The perimeter is 4 × 17 = 68. | =4*Math.hypot(8,15)
@q2 What is the area of trapezoid ABCD? | 112 | 140 | 224 | 80 | Each end of AB extends (20 − 8)/2 = 6 beyond CD, so the height is √(10² − 6²) = 8. The area is ½(20 + 8)(8) = 112. | =(20+8)/2*8
The length of a rectangle is 3 more than its width, and its diagonal is 15. What is its area? | 108 | 42 | 90 | 135 | w² + (w + 3)² = 225 gives w² + 3w − 108 = 0, so w = 9. The area is 9 × 12 = 108. | =9*12
# Polygons
What is the sum of the interior angles of an octagon? | 1,080° | 1,440° | 900° | 1,260° | (8 − 2) × 180 = 1,080. | =6*180
Each exterior angle of a regular polygon is 24°. How many sides does it have? | 15 | 24 | 14 | 7.5 | The exterior angles add to 360°, and 360 ÷ 24 = 15. | =360/24
Four angles of a pentagon are 90°, 100°, 110° and 130°. What is the fifth? | 110° | 70° | 90° | 120° | A pentagon's angles add to 540°, and 540 − 430 = 110. | =540-430
How many diagonals does a hexagon have? | 9 | 6 | 15 | 12 | Each of the 6 vertices joins 3 others by a diagonal. That counts each one twice, so 18/2 = 9. | =6*3/2
# Circles: length and area
@d1 What is the perimeter of the smaller sector AOB, including the two radii? | 4π + 12 | 4π | 12π + 12 | 4π + 6 | The arc is 120/360 of 12π, which is 4π. Adding the two radii gives 4π + 12.
A wheel has a diameter of 70 cm. Using 22/7 for π, how many full turns does it make in 1.1 km? | 500 | 250 | 1,000 | 50 | One turn covers 22/7 × 70 = 220 cm = 2.2 m. Then 1,100 ÷ 2.2 = 500 turns. | =1100/2.2
@d2 What is the area of the region between the two circles? | 16π | 64π | 8π | 4π | Half of the chord is 4. If the radii are R and r, then R² − r² = 4² = 16, so the area is π(R² − r²) = 16π. | =16*Math.PI
The radius of a circle increases by 20%. By what percent does its area increase? | 44% | 20% | 40% | 120% | The area is multiplied by 1.2² = 1.44, an increase of 44%. | =(1.2**2-1)*100
# Circles: angles and chords
@c1 What is the measure of the arc AC that does not contain B? | 124° | 56° | 62° | 152° | Inscribed angle CAB is half of arc BC, so arc BC is 56°. Arc ACB is a semicircle, so arc AC is 180° − 56° = 124°. | =180-2*28
A chord of length 24 is 5 units from the center of a circle. What is the circumference of the circle? | 26π | 13π | 10π | 24π | The radius to an end of the chord is √(12² + 5²) = 13, so the circumference is 26π. | =2*Math.PI*Math.hypot(12,5)
@c2 What is the area of quadrilateral OAPB? | 60 | 30 | 34 | 65 | A radius is perpendicular to a tangent, so PA = √(13² − 5²) = 12. Each right triangle has area ½ × 5 × 12 = 30, and there are two. | =5*12
Quadrilateral ABCD is inscribed in a circle. Angle A is (2x + 10)° and angle C is (3x + 20)°. What is the measure of angle C? | 110° | 70° | 80° | 30° | Opposite angles of an inscribed quadrilateral add to 180°: 5x + 30 = 180, so x = 30 and angle C is 110°. | =3*30+20
# Coordinate geometry: distance and midpoint
A triangle has vertices A(1, 1), B(6, −1) and C(4, 9). What is the distance from A to the midpoint of BC? | 5 | 10 | 7 | √29 | The midpoint is (5, 4). Its distance from (1, 1) is √(4² + 3²) = 5. | =Math.hypot(5-1,4-1)
The endpoints of a diameter of a circle are (−4, 1) and (2, 9). What is the area of the circle? | 25π | 100π | 10π | 50π | The diameter is √(6² + 8²) = 10, so the radius is 5 and the area is 25π. | =25*Math.PI
M(3, −2) is the midpoint of segment AB, and A is (−1, 4). What is the sum of the coordinates of B? | −1 | 1 | 15 | 4 | B is (2·3 + 1, 2·(−2) − 4) = (7, −8). The sum is −1. | =7-8
What is the area of the triangle with vertices (0, 0), (8, 2) and (3, 9)? | 33 | 66 | 36 | 30 | Subtract three right triangles from the 8 by 9 rectangle: 72 − 8 − 17.5 − 13.5 = 33. | =(8*9-3*2)/2
# Equations of circles
What is the radius of the circle (x + 2)² + (y − 5)² = 49? | 7 | 49 | 24.5 | 5 | The right side is r², so r = 7. | =Math.sqrt(49)
Which equation describes the circle with center (3, −1) and radius 4? | (x − 3)² + (y + 1)² = 16 | (x + 3)² + (y − 1)² = 16 | (x − 3)² + (y + 1)² = 4 | (x − 3)² + (y − 1)² = 8 | Use (x − h)² + (y − k)² = r² with h = 3, k = −1 and r = 4.
A circle has a diameter with endpoints (−2, 3) and (6, 3). What is its center? | (2, 3) | (4, 3) | (4, 0) | (8, 3) | The center is the midpoint of the diameter: ((−2 + 6)/2, 3).
Where is the point (4, 3) in relation to the circle x² + y² = 30? | Inside the circle | On the circle | Outside the circle | At its center | 16 + 9 = 25, which is less than 30, so the point is inside.
# Transformations
The point (3, −5) is reflected across the y-axis. What is its image? | (−3, −5) | (3, 5) | (−3, 5) | (−5, 3) | A reflection across the y-axis changes the sign of x only.
The point (2, 7) is rotated 90° counterclockwise about the origin. What is its image? | (−7, 2) | (7, −2) | (−2, −7) | (7, 2) | A 90° counterclockwise turn sends (x, y) to (−y, x).
A triangle is enlarged from the origin by a scale factor of 3. What happens to its area? | It is multiplied by 9. | It is multiplied by 3. | It is multiplied by 6. | It stays the same. | Lengths are multiplied by 3, so area is multiplied by 3² = 9.
A translation sends (1, 4) to (−3, 6). Where does it send (5, 0)? | (1, 2) | (9, −2) | (1, −2) | (2, 1) | The translation subtracts 4 from x and adds 2 to y.
# Area of combined figures
@e1 What is the area inside the square but outside the circle? | 100 − 25π | 100 − 10π | 25π | 100 − 20π | The square has area 100. The circle has radius 5 and area 25π. Subtract to get 100 − 25π.
A garden is 12 m by 8 m. A path 2 m wide goes all the way around the outside. Paving costs $5 per square meter. How much does the path cost? | $480 | $200 | $960 | $220 | The outer rectangle is 16 m by 12 m, so the path covers 192 − 96 = 96 m². The cost is 96 × $5 = $480. | =(16*12-12*8)*5
@e2 What is the area of the figure? | 73 | 108 | 68 | 93 | The missing corner of a 12 by 9 rectangle is 7 by 5. The area is 108 − 35 = 73. | =12*9-(12-5)*(9-4)
A window is a rectangle 6 feet wide and 4 feet high with a semicircle on top. The diameter of the semicircle is the width of the window. What is the area of the window in square feet? | 24 + 4.5π | 24 + 9π | 24 + 18π | 24 + 3π | The rectangle is 24 square feet. The semicircle has radius 3 and area ½ × 9π = 4.5π.
# Volume of prisms and cylinders
A cylinder has a radius of 3 and a height of 10. What is its volume? | 90π | 60π | 30π | 300π | V = πr²h = π · 9 · 10 = 90π. | =90*Math.PI
A box is 5 by 4 by 3. What is its surface area? | 94 | 60 | 47 | 120 | 2(20 + 15 + 12) = 94. | =2*(20+15+12)
A triangular prism is 12 long. Its base is a right triangle with legs of 5 and 8. What is its volume? | 240 | 480 | 160 | 156 | The base area is 20, and 20 × 12 = 240. | =5*8/2*12
A tank with a base of 50 cm by 40 cm holds water 30 cm deep. How many liters is that? (1 liter = 1,000 cm³) | 60 | 600 | 6 | 120 | 50 × 40 × 30 = 60,000 cm³, which is 60 liters. | =50*40*30/1000
# Volume of cones, pyramids and spheres
A cone has a radius of 6 and a height of 7. What is its volume? | 84π | 252π | 42π | 126π | V = (1/3)π · 36 · 7 = 84π. | =84*Math.PI
A sphere has a volume of 36π. What is its radius? | 3 | 27 | 9 | 6 | (4/3)πr³ = 36π gives r³ = 27, so r = 3. | =Math.cbrt(27)
A pyramid has a square base with side 9 and a height of 10. What is its volume? | 270 | 810 | 405 | 90 | (1/3) × 81 × 10 = 270. | =81*10/3
A cone and a cylinder have the same radius and the same volume. The cylinder is 5 tall. How tall is the cone? | 15 | 5 | 10 | 5/3 | A cone holds a third of a cylinder of the same height, so it must be 3 times as tall. | =15
# Solids: diagonals and scaling
The surface area of a cube is 150. What is the length of the diagonal through its inside, from one corner to the opposite corner? | 5√3 | 5√2 | 25 | 15 | Each face has area 25, so each edge is 5. The diagonal is √(25 + 25 + 25) = 5√3. | =5*Math.sqrt(3)
Two similar cones have heights of 4 and 6. The volume of the smaller cone is 32. What is the volume of the larger cone? | 108 | 48 | 72 | 96 | Volume grows with the cube of the length ratio: 32 × (3/2)³ = 32 × 27/8 = 108. | =32*1.5**3
The radius of a cylinder is doubled and its height is halved. What happens to its volume? | It doubles. | It stays the same. | It becomes four times as large. | It is halved. | The new volume is π(2r)²(h/2) = 2πr²h, twice the original.
The edges of a rectangular box are in the ratio 1 : 2 : 3, and its volume is 162. What is its surface area? | 198 | 99 | 162 | 108 | 6x³ = 162 gives x = 3, so the edges are 3, 6 and 9. The surface area is 2(18 + 27 + 54) = 198. | =2*(18+27+54)
# Geometric probability and modeling
A point is picked at random inside a square of side 10. What is the probability that it lands in a 4 by 5 rectangle inside the square? | 1/5 | 2/5 | 1/20 | 9/20 | 20 ÷ 100 = 1/5. | =20/100
A spinner has a red sector with a central angle of 150°. What is the probability that it does not land on red? | 7/12 | 5/12 | 5/6 | 1/2 | (360 − 150)/360 = 210/360 = 7/12. | =210/360
A metal ball has a volume of 40 cm³ and a mass of 312 g. What is its density in grams per cm³? | 7.8 | 0.13 | 12.48 | 272 | Density is mass divided by volume: 312 ÷ 40 = 7.8. | =312/40
A city of 540,000 people covers a circle of radius 10 km. About how many people live in each square kilometer? | 1,720 | 5,400 | 54,000 | 8,600 | The area is about 314 km², and 540,000 ÷ 314 ≈ 1,720. | ~=540000/(Math.PI*100)
`;
