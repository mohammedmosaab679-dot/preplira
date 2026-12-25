import { graph, shape } from "./math-figures";

// Original Math 2 items. "# 3 algebra" starts the Algebra II half of Test 3. Tests 1 and 2 take
// three figure questions per half from here; the rest of those tests is in act-math2.ts.
// Row: skill | prompt | key | three wrong choices | explanation | = formula that recomputes the key.
// "@id" shows a figure.
export const MATH2_ROWS = `
# 1 algebra
Quadratic functions | @m1 What is f(7)? | 16 | 14 | 40 | 32 | The zeros are −1 and 5 and the vertex is (2, −9), so f(x) = (x + 1)(x − 5). Then f(7) = 8 × 2 = 16. | =8*2
Exponential functions | @m2 If the pattern continues, how many grams will remain after 6 hours? | 1.25 | 2.5 | 0.625 | 5 | The amount halves every hour: 80 × (1/2)⁶ = 1.25. | =80/64
Transformations of functions | @m3 Which equation describes the graph? | y = √(x + 4) − 1 | y = √(x − 4) − 1 | y = √(x + 1) − 4 | y = √(x + 4) + 1 | The graph of y = √x starts at (0, 0). This one starts at (−4, −1), so it is shifted 4 left and 1 down.
# 1 precalculus
Graphs of sine and cosine | @m4 Which equation describes the graph? | y = 4 sin x + 3 | y = 3 sin x + 4 | y = 8 sin x − 1 | y = 4 sin(2x) + 3 | The midline is (7 + (−1))/2 = 3 and the amplitude is 7 − 3 = 4. One full wave takes 360°.
Law of cosines | @m5 What is the length of AB? | 7 | √73 | 11 | √97 | AB² = 3² + 8² − 2(3)(8) cos 60° = 73 − 24 = 49, so AB = 7. | =Math.sqrt(9+64-24)
Rational functions | @m6 The function has the form f(x) = a/(x − 1) + 2. What is f(11)? | 2.2 | 2 | 2.5 | 2.1 | The graph passes through (3, 3), so a/2 + 2 = 3 and a = 2. Then f(11) = 2/10 + 2 = 2.2. | =2/10+2
# 2 algebra
Polynomial graphs | @m7 Which of these could be f(x)? | (x + 1)(x − 2)² | (x − 1)(x + 2)² | (x + 1)²(x − 2) | (x + 1)(x − 2) | The graph crosses the x-axis at −1 and only touches it at 2, so x + 1 appears once and x − 2 appears twice.
Quadratic models | @m8 What is the height of the ball, in meters, after 2.5 seconds? | 18.75 | 17.5 | 19 | 16.25 | The vertex is (2, 20) and the graph passes through the origin, so h = −5(t − 2)² + 20. At t = 2.5, h = −1.25 + 20 = 18.75. | =20-5*0.25
Absolute value functions | @m9 If the graph continues in the same way, what is f(10)? | 8 | 6 | 7 | 10 | The vertex is (−1, −3) and the slopes are −1 and 1, so f(x) = |x + 1| − 3 and f(10) = 8. | =11-3
# 2 precalculus
Radian measure and sectors | @m10 What is the area of the smaller sector AOB? | 20π | 4π | 40π | 10π | The sector is 72/360 = 1/5 of the circle, and the circle has area 100π. | =100*Math.PI/5
Graphs of sine and cosine | @m11 Which equation describes the graph? | y = 3 cos(πx/2) | y = 3 cos(2πx) | y = 3 cos(4x) | y = 6 cos(πx/2) | The amplitude is 3 and one wave takes 4 units. The period of cos(bx) is 2π/b, so b = 2π/4 = π/2.
Inverse functions | @m12 What is f⁻¹(3) + f⁻¹(−1)? | 2 | 3 | 4 | −1 | f(2) = 3 and f(0) = −1, so the inverse gives 2 and 0. Their sum is 2. | =2+0
# 3 algebra
Complex numbers | If (2 + i)² + (1 − 3i) = a + bi, what is the value of ab? | 4 | 5 | 7 | 8 | (2 + i)² = 3 + 4i. Adding 1 − 3i gives 4 + i, so ab = 4. | =4*1
Polynomial equations | What is the sum of the positive solutions of x⁴ − 13x² + 36 = 0? | 5 | 13 | 4 | 6 | The equation factors as (x² − 4)(x² − 9) = 0. The positive solutions are 2 and 3. | =2+3
Logarithms | What are all the solutions of log₂ x + log₂(x − 6) = 4? | 8 | 8 and −2 | 10 | 16 | x(x − 6) = 16 gives x = 8 or x = −2. A logarithm needs a positive input, so only 8 works. | =8
Rational equations | What is the positive solution of 1/x + 1/(x + 3) = 1/2? | 3 | 2 | 6 | 1 | Multiply by 2x(x + 3): 2(2x + 3) = x² + 3x. So x² − x − 6 = 0, and the positive solution is 3. | =(1+Math.sqrt(1+24))/2
Polynomial graphs | @n1 The polynomial f has degree 3. What is f(4)? | 18 | 12 | 24 | 30 | The zeros are −2, 1 and 3, so f(x) = a(x + 2)(x − 1)(x − 3). f(0) = 6a = 6 gives a = 1, and f(4) = 6 × 3 × 1 = 18. | =6*3*1
Inverse functions | If f(x) = (2x + 3)/(x − 4), what is f⁻¹(5)? | 23/3 | 13 | 17/3 | 7 | Solve (2x + 3)/(x − 4) = 5: 2x + 3 = 5x − 20, so x = 23/3. | =23/3
Sequences and series | In an arithmetic sequence, the 4th term is 17 and the 10th term is 47. What is the sum of the first 12 terms? | 354 | 342 | 57 | 384 | The difference is 30/6 = 5, so the first term is 2 and the 12th is 57. The sum is 12/2 × (2 + 57) = 354. | =6*(2+57)
Sequences and series | An infinite geometric series has first term 12 and sum 18. What is its third term? | 4/3 | 4 | 2/3 | 8/3 | 12/(1 − r) = 18 gives r = 1/3. The third term is 12 × (1/3)² = 4/3. | =12/9
Exponential equations | What is the solution of 4ˣ⁺¹ = 8ˣ⁻¹? | 5 | 2 | 4 | −5 | As powers of 2, the exponents are 2x + 2 and 3x − 3. They are equal when x = 5. | =2+3
Remainder theorem | When 2x³ − 5x² + kx + 4 is divided by x − 2, the remainder is 6. What is k? | 3 | 6 | 1 | −3 | The remainder is the value at x = 2: 16 − 20 + 2k + 4 = 2k. So 2k = 6 and k = 3. | =6/2
Quadratic inequalities | How many integers satisfy x² − 4x − 12 ≤ 0? | 9 | 8 | 7 | 5 | (x − 6)(x + 2) ≤ 0 for −2 ≤ x ≤ 6, which includes 9 integers. | =6+2+1
Quadratic models | At a price of p dollars, a shop sells 200 − 4p shirts per week. What is the greatest possible weekly revenue? | $2,500 | $5,000 | $2,400 | $1,250 | Revenue is p(200 − 4p), which is greatest halfway between its zeros 0 and 50. At p = 25 the revenue is 25 × 100 = $2,500. | =25*(200-100)
Systems of equations | If x + y = 5, y + z = 8 and x + z = 7, what is the value of z? | 5 | 3 | 2 | 10 | Adding all three gives 2(x + y + z) = 20, so x + y + z = 10 and z = 10 − 5 = 5. | =(5+8+7)/2-5
Matrices | The matrix with rows (1, 2) and (3, k) has no inverse. What is k? | 6 | −6 | 3/2 | 2/3 | A matrix has no inverse when its determinant is 0: k − 6 = 0. | =2*3
Matrices | The matrix with rows (2, 1) and (1, 3) is multiplied by the column (x, y), and the result is the column (7, 11). What is xy? | 6 | 5 | 2 | 12 | The equations are 2x + y = 7 and x + 3y = 11. Their solution is x = 2, y = 3. | =2*3
Counting | How many different arrangements of the letters in LEVEL are possible? | 30 | 120 | 60 | 20 | There are 5! = 120 orders, but L and E each appear twice, so divide by 2! × 2! = 4. | =120/4
Probability | A player makes 60% of her free throws, and each shot is independent. What is the probability that she makes exactly 2 of 3? | 0.432 | 0.36 | 0.144 | 0.648 | There are 3 ways to choose the missed shot: 3 × 0.6² × 0.4 = 0.432. | =3*0.36*0.4
Normal distribution | Scores are normally distributed with mean 500 and standard deviation 100. About what percent of scores are above 700? | 2.5% | 5% | 16% | 95% | 700 is 2 standard deviations above the mean. About 95% of scores lie within 2, which leaves 5%, half of it above. | =5/2
Exponential functions | @n2 If f(x) = a · bˣ, what is f(5)? | 96 | 48 | 192 | 30 | The graph passes through (0, 3) and (1, 6), so a = 3 and b = 2. Then f(5) = 3 × 32 = 96. | =3*32
Rational exponents | Which expression is equal to (27x⁶)^(2/3) for every x? | 9x⁴ | 18x⁴ | 9x⁸ | 3x⁴ | The cube root of 27x⁶ is 3x². Squaring it gives 9x⁴.
Radical equations | What are all the solutions of √(2x + 15) = x? | 5 | 5 and −3 | −3 | 15 | Squaring gives x² − 2x − 15 = 0, so x = 5 or x = −3. A square root is never negative, so only 5 works. | =5
Complex numbers | The equation x² + bx + 25 = 0, where b is real, has 3 + 4i as a solution. What is b? | −6 | 6 | −8 | 8 | The other solution is 3 − 4i. The sum of the solutions is 6, and it equals −b. | =-(3+3)
Variation | y varies directly with the square of x and inversely with z. When x = 2 and z = 3, y = 12. What is y when x = 4 and z = 6? | 24 | 12 | 48 | 6 | y = kx²/z gives 12 = 4k/3, so k = 9. Then y = 9 × 16/6 = 24. | =9*16/6
Absolute value functions | What is the sum of the zeros of f(x) = |2x − 5| − 3? | 5 | 3 | 4 | 1 | 2x − 5 = 3 gives x = 4, and 2x − 5 = −3 gives x = 1. The sum is 5. | =4+1
Logarithms | If log_b 3 = m and log_b 2 = n, which expression is equal to log_b 12? | m + 2n | 2mn | m + n² | 2m + n | 12 = 3 × 2², so log_b 12 = log_b 3 + 2 log_b 2 = m + 2n.
# 3 precalculus
Trigonometric equations | How many solutions does 2cos²x − cos x − 1 = 0 have for 0 ≤ x < 2π? | 3 | 2 | 4 | 1 | (2cos x + 1)(cos x − 1) = 0. cos x = 1 gives x = 0, and cos x = −1/2 gives two angles. | =1+2
Trigonometric identities | If sin θ = 3/5 and θ is in Quadrant II, what is sin 2θ? | −24/25 | 24/25 | −12/25 | 7/25 | cos θ is −4/5 in Quadrant II. Then sin 2θ = 2(3/5)(−4/5) = −24/25. | =2*0.6*-0.8
Graphs of sine and cosine | @n3 Which equation describes the graph? | y = 2 sin(2x) + 3 | y = 2 sin(x/2) + 3 | y = 4 sin(2x) + 1 | y = 3 sin(2x) + 2 | The midline is 3 and the amplitude is 2. One wave takes 180°, so there are two waves in 360°.
Law of cosines | Two sides of a triangle are 5 and 8, and the angle between them is 60°. What is the length of the third side? | 7 | √129 | 13 | √89 | c² = 25 + 64 − 2(5)(8)(1/2) = 49, so c = 7. | =Math.sqrt(25+64-40)
Law of sines | @n5 What is the length of AC? | 6√2 | 3√2 | 12 | 6√3 | AC/sin 45° = 6/sin 30°, so AC = 12 × √2/2 = 6√2. | =6*Math.sin(Math.PI/4)/0.5
Conic sections | @n6 What is the distance between the two foci of the ellipse? | 8 | 4 | 16 | √34 | The ellipse reaches 5 from its center along the x-axis and 3 along the y-axis. c² = 25 − 9 = 16, so each focus is 4 from the center and they are 8 apart. | =2*Math.sqrt(25-9)
Limits | What is the limit of (√x − 2)/(x − 4) as x approaches 4? | 1/4 | 0 | 1/2 | 4 | x − 4 = (√x − 2)(√x + 2), so the expression equals 1/(√x + 2), which approaches 1/4. | =1/(2+2)
Vectors | The vectors (3, k) and (4, −6) are perpendicular. What is k? | 2 | −2 | 8 | 1/2 | The dot product must be 0: 12 − 6k = 0, so k = 2. | =12/6
Polar coordinates | A point has polar coordinates (4, 2π/3). What are its rectangular coordinates? | (−2, 2√3) | (2, 2√3) | (−2√3, 2) | (−2, −2√3) | x = 4 cos(2π/3) = −2 and y = 4 sin(2π/3) = 2√3.
Parametric equations | A curve is given by x = t² and y = t + 1. Which equation describes it? | x = (y − 1)² | x = y² − 1 | x = (y + 1)² | y = x² + 1 | From y = t + 1, t = y − 1. Substituting gives x = (y − 1)².
Rational functions | What is the slant asymptote of y = (2x² + 3x − 1)/(x − 1)? | y = 2x + 5 | y = 2x + 3 | y = 2x + 1 | y = 2x − 1 | Division gives 2x + 5 with a remainder of 4, so the graph approaches y = 2x + 5.
Rational functions | The graph of y = (x² − x − 6)/(x² − 9) has a hole. What is the y-coordinate of the hole? | 5/6 | 1 | 0 | 2/3 | The expression simplifies to (x + 2)/(x + 3) for x ≠ 3. At x = 3 that is 5/6. | =5/6
Inverse trigonometric functions | What is the exact value of cos(arcsin(5/13))? | 12/13 | 5/12 | 13/12 | 8/13 | An angle whose sine is 5/13 is in a 5-12-13 triangle, so its cosine is 12/13. | =Math.cos(Math.asin(5/13))
Trigonometric identities | What is the exact value of cos 75°? | (√6 − √2)/4 | (√6 + √2)/4 | √3/4 | (√2 − √6)/4 | cos(45° + 30°) = (√2/2)(√3/2) − (√2/2)(1/2) = (√6 − √2)/4.
Sequences and series | A sequence has a₁ = 3, and each later term is 1 less than twice the term before it. What is a₅? | 33 | 17 | 65 | 31 | The terms are 3, 5, 9, 17, 33. | =2*17-1
Sequences and series | What is the sum of 3k − 2 for all integers k from 1 to 20? | 590 | 610 | 630 | 570 | The terms run from 1 to 58, so the sum is 20/2 × 59 = 590. | =10*(1+58)
Binomial theorem | What is the coefficient of x³ in the expansion of (2x − 1)⁵? | 80 | −80 | 40 | 10 | The term is 10 × (2x)³ × (−1)² = 80x³. | =10*8
Complex numbers | What is (1 + i)⁸? | 16 | 8 | −16 | 256 | (1 + i)² = 2i, so (1 + i)⁸ = (2i)⁴ = 16. | =2**4
Radian measure and sectors | A wheel of radius 0.3 m turns at 10 radians per second without slipping. How many meters does it roll in 1 minute? | 180 | 3 | 18 | 1,800 | The speed is 0.3 × 10 = 3 m/s, and 3 × 60 = 180 m. | =0.3*10*60
Limits | @n4 By how much is the limit of f(x) as x approaches 1 from the left greater than the limit from the right? | 4 | 2 | 0 | 3 | From the left the graph approaches 3. From the right it approaches −1. The difference is 4. | =3+1
Exponential functions | Half of a drug leaves the body every 6 hours. What fraction of a dose remains after 15 hours? | √2/8 | 1/8 | √2/4 | 2/5 | 15 hours is 2.5 half-lives. (1/2)^2.5 = 1/(4√2) = √2/8. | =2**-2.5
Conic sections | What are the asymptotes of the hyperbola x²/16 − y²/9 = 1? | y = ±(3/4)x | y = ±(4/3)x | y = ±(9/16)x | y = ±3x | The asymptotes are y = ±(b/a)x with a = 4 and b = 3.
Trigonometric identities | Which expression is equal to (1 − cos²x)/(sin x cos x) wherever both are defined? | tan x | cot x | sec x | sin x | 1 − cos²x = sin²x, and sin²x/(sin x cos x) = sin x/cos x = tan x.
Rates of change | What is the average rate of change of f(x) = 2ˣ from x = 1 to x = 4? | 14/3 | 14 | 7/2 | 4 | (16 − 2)/(4 − 1) = 14/3. | =14/3
Domain and range | What is the domain of f(x) = ln(x² − 4)? | x < −2 or x > 2 | −2 < x < 2 | x > 2 only | x ≤ −2 or x ≥ 2 | The input of a logarithm must be positive: x² > 4, so x < −2 or x > 2.
# 4 algebra
Complex numbers | Which expression is equal to (3 − 2i)/(1 + i)? | (1 − 5i)/2 | (5 − 5i)/2 | (1 + 5i)/2 | (5 − i)/2 | Multiply top and bottom by 1 − i: (3 − 3i − 2i + 2i²)/2 = (1 − 5i)/2.
Quadratic equations | One solution of x² − 12x + k = 0 is three times the other. What is k? | 27 | 36 | 9 | 12 | The solutions add to 12, so they are 3 and 9. Their product is k = 27. | =3*9
Logarithms | What is the solution of log₃(x + 6) − log₃(x − 2) = 2? | 3 | 4 | 12 | 6 | (x + 6)/(x − 2) = 9 gives x + 6 = 9x − 18, so x = 3. | =24/8
Exponential equations | What is the sum of the solutions of 2²ˣ − 6 · 2ˣ + 8 = 0? | 3 | 6 | 8 | 2 | With u = 2ˣ, u² − 6u + 8 = 0 gives u = 2 or u = 4. So x = 1 or x = 2. | =1+2
Quadratic inequalities | @o1 For which values of x is f(x) < g(x)? | −1 < x < 4 | x < −1 or x > 4 | −1 < x < 3 | 0 < x < 5 | The parabola is below the line between the points where they meet, (−1, 0) and (4, 5).
Composition of functions | If f(x) = x² + 2x and g(x) = x − 3, what is the least value of f(g(x))? | −1 | −4 | 3 | −3 | g(x) can be any real number, so the least value is the least value of f, which is f(−1) = −1. | =1-2
Sequences and series | A theater has 15 rows. The first row has 20 seats, and each row has 3 more seats than the row in front of it. How many seats are there? | 615 | 62 | 930 | 630 | The last row has 20 + 14 × 3 = 62 seats. The total is 15/2 × (20 + 62) = 615. | =15*(20+62)/2
Sequences and series | In a geometric sequence, the 2nd term is 6 and the 5th term is 162. What is the sum of the first 5 terms? | 242 | 240 | 162 | 80 | r³ = 27, so r = 3 and the first term is 2. The sum is 2 + 6 + 18 + 54 + 162 = 242. | =2+6+18+54+162
Exponential functions | An investment of $1,000 grows by the same percent every year and doubles in 8 years. What is it worth after 24 years? | $8,000 | $3,000 | $4,000 | $6,000 | There are three doublings in 24 years: 1,000 × 2³ = $8,000. | =1000*8
Polynomial equations | One zero of x³ − 4x² + x + 6 is 2. What is the greatest zero? | 3 | 2 | 6 | 4 | Dividing by x − 2 gives x² − 2x − 3 = (x − 3)(x + 1). The zeros are −1, 2 and 3. | =3
Rational expressions | Which expression is equal to (x² − 4)/(x² + 5x + 6) ÷ (x − 2)/(x + 3) wherever it is defined? | 1 | x + 2 | (x − 2)/(x + 2) | x − 2 | The first fraction simplifies to (x − 2)/(x + 3). Dividing it by itself gives 1. | =1
Rational equations | Pump A fills a tank in 6 hours. Pumps A and B together fill it in 4 hours. How many hours does pump B take alone? | 12 | 10 | 2 | 5 | 1/6 + 1/b = 1/4 gives 1/b = 1/12. | =1/(1/4-1/6)
Systems of equations | If x + y = 7 and x² + y² = 29, what is the value of xy? | 10 | 20 | 12 | 22 | (x + y)² = x² + 2xy + y², so 49 = 29 + 2xy and xy = 10. | =(49-29)/2
Matrices | A 2 × 2 matrix A has determinant 5. What is the determinant of 3A? | 45 | 15 | 125 | 30 | Each of the two rows is multiplied by 3, so the determinant is multiplied by 3² = 9. | =5*9
Matrices | Matrix A has rows (1, 2) and (0, 1). What is the top-right entry of A⁵? | 10 | 32 | 5 | 16 | Each multiplication by A adds 2 to the top-right entry, so after five factors it is 5 × 2 = 10. | =5*2
Counting | Five friends sit in a row of five seats. Two of them must sit next to each other. How many arrangements are possible? | 48 | 24 | 120 | 60 | Treat the pair as one block: 4! = 24 orders, and the pair can sit in 2 ways. | =24*2
Probability | Of 70 students, 40 study Spanish, 30 study French and 15 study both. A student who studies at least one of the languages is chosen. What is the probability that the student studies Spanish? | 8/11 | 4/7 | 3/11 | 6/11 | At least one language is studied by 40 + 30 − 15 = 55 students, so the probability is 40/55 = 8/11. | =40/55
Expected value | A game costs $4. A fair die is rolled: a 6 pays $12, a 5 pays $6 and anything else pays nothing. On average, how much does a player lose per game? | $1 | $3 | $2 | $4 | The average payout is (12 + 6)/6 = $3, which is $1 less than the cost. | =4-18/6
Absolute value functions | @o2 Which equation describes the graph? | y = 2|x − 1| − 2 | y = |x − 1| − 2 | y = 2|x + 1| − 2 | y = 2|x − 2| − 1 | The vertex is (1, −2), and the sides rise 2 units for each unit across.
Quadratic equations | What is the greatest integer k for which kx² − 6x + 3 = 0 has two different real solutions? | 2 | 3 | 1 | 4 | The discriminant 36 − 12k must be positive, so k < 3. | =2
Radical equations | What is the solution of ∛(x − 4) + 5 = 2? | −23 | 31 | −5 | 23 | ∛(x − 4) = −3, so x − 4 = −27 and x = −23. | =4-27
Variation | At a constant temperature, the pressure of a gas varies inversely with its volume. The pressure is 3 atm when the volume is 8 L. What is the pressure, in atm, when the volume is 5 L? | 4.8 | 1.875 | 6 | 7.5 | The product of pressure and volume is 24, so the pressure is 24/5 = 4.8. | =24/5
Polynomial equations | How many solutions of x⁴ − 5x² − 36 = 0 are not real? | 2 | 0 | 4 | 1 | (x² − 9)(x² + 4) = 0. The solutions are ±3, which are real, and ±2i, which are not. | =2
Transformations of functions | The point (4, −3) is on the graph of y = f(x). Which point must be on the graph of y = −2f(x + 1)? | (3, 6) | (5, 6) | (3, −6) | (3, 3/2) | Replacing x with x + 1 moves the point 1 left. Multiplying by −2 changes −3 to 6.
Normal distribution | A score of 85 comes from a test with mean 70 and standard deviation 10. Which score on a test with mean 66 and standard deviation 8 is the same number of standard deviations above the mean? | 78 | 81 | 74 | 90 | 85 is 1.5 standard deviations above 70. On the other test that is 66 + 1.5 × 8 = 78. | =66+1.5*8
# 4 precalculus
Trigonometric equations | How many solutions does tan²x = 3 have for 0 ≤ x < 2π? | 4 | 2 | 1 | 8 | tan x is √3 or −√3, and each value occurs twice in one full turn. | =2*2
Trigonometric identities | If sin θ = 1/3, what is cos 2θ? | 7/9 | 8/9 | 1/9 | −7/9 | cos 2θ = 1 − 2sin²θ = 1 − 2/9 = 7/9. | =1-2/9
Graphs of sine and cosine | @o3 If the pattern continues, what is the water depth, in meters, at t = 26 hours? | 8 | 4 | 6 | 10 | The pattern repeats every 12 hours, so t = 26 matches t = 2. The depth is 6 + 4 cos 60° = 8. | =6+4*0.5
Area of a triangle | @o5 What is the area of triangle ABC? | 35 | 70 | 35√3 | 140 | The area is ½ × 10 × 14 × sin 150° = 70 × ½ = 35. | =70*0.5
Law of cosines | The sides of a triangle are 3, 5 and 7. What is the measure of its largest angle? | 120° | 60° | 90° | 150° | The largest angle is opposite 7: cos C = (9 + 25 − 49)/30 = −1/2, so C is 120°. | =Math.round(Math.acos(-0.5)*180/Math.PI)
Conic sections | What is the focus of the parabola y² = 12x? | (3, 0) | (12, 0) | (0, 3) | (6, 0) | y² = 4px has its focus at (p, 0). Here 4p = 12, so p = 3.
Conic sections | What is the radius of the circle x² + y² − 6x + 8y = 0? | 5 | 25 | 7 | 10 | Completing the squares gives (x − 3)² + (y + 4)² = 9 + 16 = 25. | =Math.sqrt(9+16)
Limits | What is the limit of (3x² − x)/(5x² + 2) as x increases without bound? | 3/5 | 0 | 3/2 | −1/2 | For large x the terms with x² control the value, so the limit is 3/5. | =3/5
Vectors | If u = (2, 1) and v = (1, −2), what is the magnitude of 2u − v? | 5 | 7 | 1 | √13 | 2u − v = (4 − 1, 2 + 2) = (3, 4), which has magnitude 5. | =Math.hypot(3,4)
Polar coordinates | Which describes the graph of the polar equation r = 6 cos θ? | A circle with center (3, 0) and radius 3 | A circle with center (0, 3) and radius 3 | A circle with center (6, 0) and radius 6 | A circle with center (3, 0) and radius 6 | Multiply by r: x² + y² = 6x, which is (x − 3)² + y² = 9.
Parametric equations | A curve is given by x = 3 cos t and y = 2 sin t. Which equation describes it? | x²/9 + y²/4 = 1 | x²/3 + y²/2 = 1 | x²/4 + y²/9 = 1 | x² + y² = 6 | cos t = x/3 and sin t = y/2. Since cos²t + sin²t = 1, x²/9 + y²/4 = 1.
Rational functions | @o4 Which equation could describe the graph? | y = (x + 1)/(x − 2) | y = (x − 1)/(x + 2) | y = (x − 2)/(x + 1) | y = (x + 1)/(x − 2)² | The graph has a vertical asymptote at x = 2, a horizontal asymptote at y = 1 and an x-intercept at −1.
Inverse trigonometric functions | What is the exact value of tan(arccos(3/5))? | 4/3 | 3/4 | 4/5 | 5/3 | An angle whose cosine is 3/5 is in a 3-4-5 triangle, so its tangent is 4/3. | =Math.tan(Math.acos(0.6))
Trigonometric identities | What is the exact value of sin 75° cos 75°? | 1/4 | 1/2 | √3/4 | 1 | sin x cos x = ½ sin 2x, and ½ sin 150° = 1/4. | =0.5*0.5
Graphs of sine and cosine | What is the period of y = tan(3x)? | π/3 | 2π/3 | 3π | π | The period of tan x is π. Multiplying x by 3 divides the period by 3. | =Math.PI/3
Radian measure and sectors | Which angle between 0 and 2π ends in the same position as −17π/6? | 7π/6 | 5π/6 | π/6 | 11π/6 | Add 2π = 12π/6 twice: −17π/6 + 24π/6 = 7π/6.
Binomial theorem | What is the coefficient of x⁴ in the expansion of (x + 2)⁶? | 60 | 15 | 30 | 240 | The term is 15 × x⁴ × 2² = 60x⁴. | =15*4
Complex numbers | If z = 1 + √3i, what is z⁶? | 64 | −64 | 32 | 12 | z has modulus 2 and angle 60°. So z⁶ has modulus 64 and angle 360°, which is 64. | =2**6
Sequences and series | What is the sum of the infinite series 5 + 10/3 + 20/9 + …? | 15 | 10 | 7.5 | 25/3 | The ratio is 2/3, so the sum is 5/(1 − 2/3) = 15. | =5/(1-2/3)
Logarithmic models | Earthquake magnitude is M = log₁₀(A/A₀), where A is the wave amplitude. How many times as great is the amplitude at magnitude 7.3 as at magnitude 5.3? | 100 | 2 | 20 | 1,000 | A difference of 2 in a base-10 logarithm means a ratio of 10² = 100. | =10**2
Rates of change | If f(x) = x² + 3x, which expression is equal to (f(x + h) − f(x))/h for h ≠ 0? | 2x + 3 + h | 2x + 3 | 2x + h | 2x + 3h | f(x + h) − f(x) = 2xh + h² + 3h. Dividing by h gives 2x + h + 3.
Even and odd functions | Which of these functions is odd? | f(x) = x³ − 4x | f(x) = x³ + 1 | f(x) = x⁴ − x² | f(x) = |x| + x | For an odd function f(−x) = −f(x). Here (−x)³ − 4(−x) = −(x³ − 4x).
Continuity | f(x) = x² + 1 for x < 2 and f(x) = kx − 3 for x ≥ 2. For what value of k is f continuous? | 4 | 1 | 5 | 8 | The two rules must agree at x = 2: 5 = 2k − 3, so k = 4. | =(5+3)/2
Trigonometric identities | What is the value of sec²x − tan²x + sin²x + cos²x wherever it is defined? | 2 | 0 | 1 | 4 | sec²x − tan²x = 1 and sin²x + cos²x = 1. | =1+1
Trigonometric models | @o6 The wheel turns once every 8 minutes. How high, in meters, is a rider 3 minutes after leaving the lowest point? | 22 + 10√2 | 22 − 10√2 | 32 | 42 | The height is 22 − 20 cos(2πt/8). At t = 3 the angle is 135°, so the height is 22 + 20(√2/2) = 22 + 10√2. | =22+20*Math.SQRT1_2
`;

/** Points on a curve, close enough together to look smooth. */
const plot = (f: (x: number) => number, from: number, to: number, steps = 48) =>
  Array.from({ length: steps + 1 }, (_, i): [number, number] => {
    const x = from + ((to - from) * i) / steps;
    return [Number(x.toFixed(3)), Number(f(x).toFixed(3))];
  });
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const SHOWN = "The graph of the function f is shown.";

export const MATH2_FIGURES = {
  m1: graph(
    "The graph of the quadratic function f is shown. Its zeros and vertex have integer coordinates.",
    [-2, 6, 1],
    [-10, 8, 2],
    [["f", [5.45, 5.4], plot((x) => (x + 1) * (x - 5), -2, 6)]],
  ),
  m2: graph(
    "A chemical breaks down over time. The graph shows how many grams remain.",
    [0, 5, 1],
    [0, 80, 10],
    [["Amount", [1.2, 44], plot((x) => 80 * 0.5 ** x, 0, 5)]],
    { xLabel: "Time (hours)", yLabel: "Amount (g)" },
  ),
  m3: graph(
    "The graph starts at the point (−4, −1).",
    [-5, 6, 1],
    [-2, 4, 1],
    [
      [
        "y",
        [4.4, 2.3],
        Array.from({ length: 81 }, (_, i): [number, number] => {
          const r = (i / 80) * Math.sqrt(10);
          return [Number((r * r - 4).toFixed(3)), Number((r - 1).toFixed(3))];
        }),
      ],
    ],
  ),
  m4: graph(
    "The graph shows y as a function of an angle x, measured in degrees.",
    [0, 360, 90],
    [-2, 8, 1],
    [["y", [120, 7.2], plot((x) => 4 * Math.sin(rad(x)) + 3, 0, 360)]],
    { xLabel: "x (degrees)" },
  ),
  m5: shape(
    { C: [0, 0], A: [8, 0], B: [1.5, 2.598] },
    "C-A A-B B-C",
    "Triangle ABC with CB = 3, CA = 8 and angle C = 60°.",
    {
      labels: [
        [4, -0.4, "8"],
        [0.4, 1.6, "3"],
        [0.95, 0.42, "60°"],
      ],
    },
  ),
  m6: graph(
    SHOWN + " It has a vertical asymptote at x = 1 and a horizontal asymptote at y = 2.",
    [-6, 8, 1],
    [-4, 8, 1],
    [
      ["f", [2.6, 4.6], plot((x) => 2 / (x - 1) + 2, 1.35, 8, 90)],
      ["", [0, 0], plot((x) => 2 / (x - 1) + 2, -6, 0.65, 90)],
    ],
  ),
  m7: graph(
    "The graph of the polynomial function f is shown.",
    [-2, 4, 1],
    [-4, 8, 1],
    [["f", [2.8, 5.4], plot((x) => (x + 1) * (x - 2) ** 2, -1.33, 3.35)]],
  ),
  m8: graph(
    "A ball is kicked from the ground. The graph is part of a parabola.",
    [0, 4, 1],
    [0, 25, 5],
    [["Height", [3, 17], plot((x) => 20 - 5 * (x - 2) ** 2, 0, 4)]],
    { xLabel: "Time (s)", yLabel: "Height (m)", caption: "Height of a ball" },
  ),
  m9: graph(
    SHOWN,
    [-6, 5, 1],
    [-4, 3, 1],
    [
      [
        "f",
        [2.5, 1.5],
        [
          [-6, 2],
          [-1, -3],
          [5, 3],
        ],
      ],
    ],
  ),
  m10: shape(
    { O: [0, 0], A: [10, 0], B: [3.09, 9.51] },
    "O-A O-B",
    "A circle with center O and radius 10. Angle AOB is 72°.",
    {
      circles: [["O", 10]],
      labels: [
        [2.6, 1.7, "72°"],
        [5.5, -1.3, "10"],
      ],
    },
    "The figure shows a circle with center O.",
  ),
  m11: graph(
    "The graph shows y as a function of x, where x is in radians.",
    [0, 8, 1],
    [-4, 4, 1],
    [["y", [4.4, 3.2], plot((x) => 3 * Math.cos((Math.PI * x) / 2), 0, 8, 64)]],
  ),
  m12: graph(
    "The complete graph of the function f is shown. It is made of three line segments.",
    [-4, 5, 1],
    [-5, 5, 1],
    [
      [
        "f",
        [2.3, 2.3],
        [
          [-3, -4],
          [0, -1],
          [2, 3],
          [4, 4],
        ],
      ],
    ],
  ),
  n1: graph(
    SHOWN,
    [-3, 4, 1],
    [-8, 10, 2],
    [["f", [0.3, 7], plot((x) => (x + 2) * (x - 1) * (x - 3), -2.4, 3.6)]],
  ),
  n2: graph(SHOWN, [0, 4, 1], [0, 27, 3], [["f", [2.2, 18], plot((x) => 3 * 2 ** x, 0, 3.1)]]),
  n3: graph(
    "The graph shows y as a function of an angle x, measured in degrees.",
    [0, 360, 45],
    [0, 6, 1],
    [["y", [62, 5.2], plot((x) => 2 * Math.sin(rad(2 * x)) + 3, 0, 360, 72)]],
    { xLabel: "x (degrees)" },
  ),
  n4: graph(
    "The graph of the function f is shown. It is made of two line segments with a break at x = 1, where f(1) = 3.",
    [-4, 5, 1],
    [-3, 4, 1],
    [
      [
        "f",
        [-2, 2.4],
        [
          [-3, 1],
          [1, 3],
        ],
      ],
      [
        "",
        [0, 0],
        [
          [1, -1],
          [4, 2],
        ],
      ],
    ],
  ),
  n5: shape(
    { A: [0, 0], B: [11.59, 0], C: [7.348, 4.243] },
    "A-B B-C A-C",
    "Triangle ABC with angle A = 30°, angle B = 45° and BC = 6.",
    {
      labels: [
        [2.1, 0.5, "30°"],
        [10.2, 0.55, "45°"],
        [10.1, 2.5, "6"],
      ],
    },
  ),
  n6: graph(
    "The graph shows an ellipse with its center at the origin.",
    [-6, 6, 1],
    [-4, 4, 1],
    [
      [
        "",
        [0, 0],
        Array.from({ length: 73 }, (_, i): [number, number] => [
          Number((5 * Math.cos(rad(5 * i))).toFixed(3)),
          Number((3 * Math.sin(rad(5 * i))).toFixed(3)),
        ]),
      ],
    ],
  ),
  o5: shape(
    { C: [0, 0], A: [14, 0], B: [-8.66, 5] },
    "C-A C-B A-B",
    "Triangle ABC with CA = 14, CB = 10 and angle C = 150°.",
    {
      labels: [
        [7, -1, "14"],
        [-5.2, 1.7, "10"],
        [0.9, 0.9, "150°"],
      ],
    },
  ),
  o6: shape(
    { C: [0, 22], _l: [0, 2], _g: [0, 0], _a: [-24, 0], _b: [24, 0], _r: [20, 22] },
    "_a-_b C-_r C~_g",
    "A Ferris wheel with center C and radius 20 m. C is 22 m above the ground, and L is the lowest point of the wheel.",
    {
      circles: [["C", 20]],
      labels: [
        [10, 24, "20 m"],
        [-4, 11, "22 m"],
        [2, 4.4, "L"],
      ],
    },
    "The figure shows a Ferris wheel with center C and lowest point L. The horizontal line is the ground.",
  ),
  o1: graph(
    "The graphs of the quadratic function f and the linear function g are shown.",
    [-3, 6, 1],
    [-5, 7, 1],
    [
      ["f", [-2.6, 5], plot((x) => x * x - 2 * x - 3, -2.2, 4.3)],
      [
        "g",
        [5.1, 5.4],
        [
          [-3, -2],
          [6, 7],
        ],
      ],
    ],
  ),
  o2: graph(
    "A graph is shown.",
    [-3, 5, 1],
    [-3, 5, 1],
    [
      [
        "y",
        [3, 3],
        [
          [-2, 4],
          [1, -2],
          [4, 4],
        ],
      ],
    ],
  ),
  o3: graph(
    "The graph shows the depth of water in a harbor for the first 12 hours. The depth follows a cosine curve.",
    [0, 12, 2],
    [0, 12, 2],
    [["Depth", [2.6, 8.8], plot((x) => 6 + 4 * Math.cos((Math.PI * x) / 6), 0, 12)]],
    { xLabel: "Time (hours)", yLabel: "Depth (m)", caption: "Water depth" },
  ),
  o4: graph(
    "The graph of a rational function is shown.",
    [-6, 8, 1],
    [-5, 7, 1],
    [
      ["y", [3.6, 3.8], plot((x) => 1 + 3 / (x - 2), 2.5, 8, 90)],
      ["", [0, 0], plot((x) => 1 + 3 / (x - 2), -6, 1.5, 90)],
    ],
  ),
};
