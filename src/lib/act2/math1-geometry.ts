// Original Math 1 items, Geometry half. Same row format as math1-algebra.ts.
export const MATH1_GEOMETRY = `
# Angles and lines
Two angles are supplementary. One is 24° more than twice the other. What is the smaller angle? | 52° | 128° | 22° | 78° | x + 2x + 24 = 180 gives 3x = 156, so x = 52. | =(180-24)/3
Two parallel lines are cut by a transversal. Two same-side interior angles measure (3x + 10)° and (2x + 20)°. What is x? | 30 | 10 | 12 | 100 | Same-side interior angles add to 180: 5x + 30 = 180, so x = 30. | =150/5
Two lines cross. One of the four angles is 37°. What is the measure of an angle next to it? | 143° | 37° | 53° | 127° | Adjacent angles on a line add to 180°, and 180 − 37 = 143. | =180-37
Ray BD bisects angle ABC. Angle ABD is (4x − 5)° and angle DBC is (2x + 11)°. What is the measure of angle ABC? | 54° | 27° | 8° | 108° | The halves are equal: 4x − 5 = 2x + 11 gives x = 8. Each half is 27°, so the whole angle is 54°. | =2*(4*8-5)
# Triangle angles and sides
The angles of a triangle are in the ratio 2 : 3 : 4. What is the largest angle? | 80° | 60° | 40° | 90° | The 9 parts make 180°, so each is 20°. The largest is 4 × 20 = 80°. | =180/9*4
Two sides of a triangle are 5 and 12. Which could be the length of the third side? | 9 | 7 | 17 | 18 | The third side must be more than 7 and less than 17. Only 9 fits.
An exterior angle of a triangle is 115°. One of the two remote interior angles is 48°. What is the other? | 67° | 65° | 132° | 17° | The exterior angle equals the sum of the remote interior angles: 115 − 48 = 67. | =115-48
In triangle ABC, angle A = 50° and angle B = 60°. Which side is the longest? | AB | BC | AC | All three are equal. | Angle C is 70°, the largest angle. The side opposite C is AB.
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
Two similar triangles have matching sides of 6 and 15. The smaller has a perimeter of 20. What is the perimeter of the larger? | 50 | 29 | 45 | 125 | The scale factor is 15/6 = 2.5, and 20 × 2.5 = 50. | =20*15/6
A 1.8 m person casts a 2.4 m shadow while a tree casts a 12 m shadow. How tall is the tree, in meters? | 9 | 16 | 11.4 | 6.7 | The triangles are similar: 1.8/2.4 = h/12, so h = 9. | =1.8/2.4*12
In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 4, DB = 6 and DE = 5. What is BC? | 12.5 | 7.5 | 10 | 11 | The scale factor is AB/AD = 10/4 = 2.5. BC = 5 × 2.5 = 12.5. | =5*10/4
The areas of two similar polygons are 16 and 49. What is the ratio of the smaller side to the larger matching side? | 4 : 7 | 16 : 49 | 8 : 24.5 | 2 : 7 | Sides scale by the square root of the area ratio: √16 : √49 = 4 : 7.
# Right triangles
A right triangle has legs of 9 and 12. What is the hypotenuse? | 15 | 21 | √63 | 10.5 | √(81 + 144) = √225 = 15. | =Math.hypot(9,12)
A 13 m ladder leans on a wall with its foot 5 m from the wall. How high does it reach, in meters? | 12 | 8 | √194 | 18 | √(169 − 25) = √144 = 12. | =Math.sqrt(169-25)
Which set of lengths forms a right triangle? | 8, 15, 17 | 5, 6, 8 | 7, 10, 12 | 9, 11, 14 | 64 + 225 = 289, which is 17².
The altitude to the hypotenuse of a right triangle splits it into parts of 4 and 9. How long is the altitude? | 6 | 6.5 | 36 | 13 | The altitude is the geometric mean of the two parts: √(4 × 9) = 6. | =Math.sqrt(36)
# Special right triangles
The diagonal of a square is 10. What is its side length? | 5√2 | 5 | 10√2 | 2√5 | In a 45-45-90 triangle the leg is the hypotenuse divided by √2: 10/√2 = 5√2. | =10/Math.sqrt(2)
In a 30-60-90 triangle the hypotenuse is 14. How long is the side opposite the 60° angle? | 7√3 | 7 | 14√3 | 7√2 | The short leg is 7, and the side opposite 60° is √3 times it. | =7*Math.sqrt(3)
A right isosceles triangle has legs of 6. What is its perimeter? | 12 + 6√2 | 18 | 12 + 6√3 | 24 | The hypotenuse is 6√2, so the perimeter is 6 + 6 + 6√2. | =12+6*Math.sqrt(2)
A regular hexagon has sides of 4. What is its area? | 24√3 | 96 | 16√3 | 24 | It is made of 6 equilateral triangles, each of area (√3/4)(16) = 4√3. | =6*Math.sqrt(3)/4*16
# Right triangle trigonometry
In right triangle ABC with the right angle at C, AC = 8 and BC = 6. What is sin A? | 3/5 | 4/5 | 3/4 | 5/3 | The hypotenuse is 10. The side opposite A is BC = 6, so sin A = 6/10 = 3/5. | =6/10
From a point 50 m from the base of a tower, the angle of elevation to its top is 32°. Which expression gives the tower's height, in meters? | 50 tan 32° | 50 sin 32° | 50/tan 32° | 50 cos 32° | The height is opposite the angle and 50 m is adjacent, so tan 32° = height/50.
If cos θ = 5/13 for an acute angle θ, what is tan θ? | 12/5 | 5/12 | 12/13 | 13/5 | The opposite side is √(169 − 25) = 12, so tan θ = 12/5. | =12/5
For an acute angle x, sin x = cos 28°. What is x? | 62° | 28° | 152° | 118° | The sine of an angle equals the cosine of its complement: 90 − 28 = 62. | =90-28
# Quadrilaterals
In parallelogram ABCD, angle A is (3x)° and angle B is (2x + 30)°. What is x? | 30 | 15 | 36 | 60 | Neighboring angles of a parallelogram add to 180: 5x + 30 = 180, so x = 30. | =150/5
A rhombus has diagonals of 10 and 24. What is its side length? | 13 | 17 | 26 | 12 | The diagonals cut each other in half at right angles, making legs of 5 and 12. | =Math.hypot(5,12)
A trapezoid has bases of 8 and 14 and a height of 5. What is its area? | 55 | 110 | 70 | 56 | (8 + 14)/2 × 5 = 11 × 5 = 55. | =22/2*5
Which statement is true of every rectangle but not of every parallelogram? | Its diagonals are equal in length. | Its opposite sides are parallel. | Its opposite angles are equal. | Its diagonals bisect each other. | Only the equal diagonals are special to rectangles. The other three hold for all parallelograms.
# Polygons
What is the sum of the interior angles of an octagon? | 1,080° | 1,440° | 900° | 1,260° | (8 − 2) × 180 = 1,080. | =6*180
Each exterior angle of a regular polygon is 24°. How many sides does it have? | 15 | 24 | 14 | 7.5 | The exterior angles add to 360°, and 360 ÷ 24 = 15. | =360/24
Four angles of a pentagon are 90°, 100°, 110° and 130°. What is the fifth? | 110° | 70° | 90° | 120° | A pentagon's angles add to 540°, and 540 − 430 = 110. | =540-430
How many diagonals does a hexagon have? | 9 | 6 | 15 | 12 | Each of the 6 vertices joins 3 others by a diagonal. That counts each one twice, so 18/2 = 9. | =6*3/2
# Circles: length and area
A circle has a circumference of 18π. What is its area? | 81π | 324π | 18π | 9π | The radius is 9, so the area is 81π. | =81*Math.PI
What is the length of a 60° arc in a circle of radius 12? | 4π | 24π | 2π | 12π | A 60° arc is 1/6 of the circumference: 24π/6 = 4π. | =4*Math.PI
A sector with a 90° central angle has an area of 9π. What is the radius of the circle? | 6 | 3 | 9 | 36 | The full circle's area is 36π, so r = 6. | =Math.sqrt(36)
A circular path 2 m wide surrounds a round pond of radius 5 m. What is the area of the path, in square meters? | 24π | 4π | 49π | 20π | Subtract the pond from the larger circle: 49π − 25π = 24π. | =24*Math.PI
# Circles: angles and chords
An inscribed angle cuts off an arc of 104°. What is the angle? | 52° | 104° | 208° | 76° | An inscribed angle is half of its arc. | =104/2
AB is a diameter of a circle and C is another point on the circle. If angle CAB = 35°, what is angle CBA? | 55° | 35° | 90° | 145° | The angle at C stands on a diameter, so it is 90°. The third angle is 90 − 35 = 55. | =90-35
A chord of length 16 is 6 units from the center of a circle. What is the radius? | 10 | 8 | 22 | √292 | Half the chord is 8. The radius is √(64 + 36) = 10. | =Math.hypot(8,6)
PT is tangent to a circle with center O at T. If OT = 7 and PT = 24, what is OP? | 25 | 31 | 17 | √527 | The radius meets the tangent at 90°, so OP = √(49 + 576) = 25. | =Math.hypot(7,24)
# Coordinate geometry: distance and midpoint
What is the distance between (−3, 2) and (5, −4)? | 10 | 14 | √28 | 2√17 | √(8² + 6²) = 10. | =Math.hypot(8,6)
The midpoint of segment AB is (4, 1), and A is (−2, 5). What is B? | (10, −3) | (1, 3) | (6, −4) | (2, 6) | From A to the midpoint is +6 and −4. The same step again gives (10, −3).
What is the perimeter of the triangle with vertices (0, 0), (6, 0) and (6, 8)? | 24 | 14 | 48 | 20 | The sides are 6, 8 and 10. | =6+8+10
What is the area of the triangle with vertices (1, 1), (7, 1) and (4, 6)? | 15 | 30 | 18 | 12 | The base from (1, 1) to (7, 1) is 6 and the height is 5, so the area is 15. | =6*5/2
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
A 10 by 6 rectangle has a semicircle of diameter 6 attached to one short side. What is the total area? | 60 + 4.5π | 60 + 9π | 60 + 36π | 60 + 3π | The semicircle has radius 3, so its area is 9π/2 = 4.5π. | =60+4.5*Math.PI
A square with side 8 has a circle drawn inside it that touches all four sides. What is the area inside the square but outside the circle? | 64 − 16π | 64 − 64π | 32 − 16π | 64 − 8π | The circle has radius 4 and area 16π. | =64-16*Math.PI
The length of a rectangle is increased by 20% and its width is decreased by 10%. What happens to the area? | It increases by 8%. | It increases by 10%. | It decreases by 2%. | It increases by 30%. | 1.2 × 0.9 = 1.08, an increase of 8%. | =(1.2*0.9-1)*100
Tiles are 30 cm by 30 cm. How many tiles cover a floor that is 4.5 m by 6 m? | 300 | 30 | 900 | 270 | The floor is 15 tiles by 20 tiles, so 300 tiles. | =15*20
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
What is the length of the diagonal through the inside of a 3 by 4 by 12 box? | 13 | 19 | 12 | √153 | √(9 + 16 + 144) = √169 = 13. | =Math.sqrt(169)
Every edge of a cube is doubled. How does its volume change? | It is multiplied by 8. | It is multiplied by 2. | It is multiplied by 4. | It is multiplied by 6. | Volume scales by the cube of the length factor: 2³ = 8.
A cube has a surface area of 150. What is its volume? | 125 | 25 | 150 | 625 | Each face is 25, so the edge is 5 and the volume is 125. | =125
Two similar cones have heights of 4 and 6. The smaller has a volume of 32. What is the volume of the larger? | 108 | 48 | 72 | 96 | Volumes scale by (6/4)³ = 27/8, and 32 × 27/8 = 108. | =32*27/8
# Geometric probability and modeling
A point is picked at random inside a square of side 10. What is the probability that it lands in a 4 by 5 rectangle inside the square? | 1/5 | 2/5 | 1/20 | 9/20 | 20 ÷ 100 = 1/5. | =20/100
A spinner has a red sector with a central angle of 150°. What is the probability that it does not land on red? | 7/12 | 5/12 | 5/6 | 1/2 | (360 − 150)/360 = 210/360 = 7/12. | =210/360
A metal ball has a volume of 40 cm³ and a mass of 312 g. What is its density in grams per cm³? | 7.8 | 0.13 | 12.48 | 272 | Density is mass divided by volume: 312 ÷ 40 = 7.8. | =312/40
A city of 540,000 people covers a circle of radius 10 km. About how many people live in each square kilometer? | 1,720 | 5,400 | 54,000 | 8,600 | The area is about 314 km², and 540,000 ÷ 314 ≈ 1,720. | ~=540000/(Math.PI*100)
`;
