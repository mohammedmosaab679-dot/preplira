// Original Math 1 items, Algebra I half. "# topic" starts a group of four; each full test takes one row of every group.
// Row: prompt | key | three wrong choices | explanation | = formula that recomputes the key (checked in act2.test.ts).
export const MATH1_ALGEBRA = `
# Linear equations
If 5(x − 2) = 3x + 8, what is the value of x? | 9 | −1 | 5 | 18 | Expand to 5x − 10 = 3x + 8. Then 2x = 18, so x = 9. | =18/2
What value of k makes the equation 4(x + k) = 4x + 20 true for every value of x? | 5 | 20 | 16 | 4 | Expanding gives 4x + 4k = 4x + 20, so 4k = 20 and k = 5. | =20/4
If (2/3)n + 7 = 1, what is the value of 2n? | −18 | −9 | −8 | 12 | Subtract 7: (2/3)n = −6, so n = −9. The question asks for 2n, which is −18. | =2*(1-7)*3/2
The solution of ax − 6 = 2x + 9 is x = 3. What is the value of a? | 7 | 3 | 5 | 15 | Put x = 3 into the equation: 3a − 6 = 15, so 3a = 21 and a = 7. | =(2*3+9+6)/3
# Linear equations in context
A taxi charges a $4 starting fee plus $1.50 per kilometer. A ride costs $19. How many kilometers was the ride? | 10 | 12.7 | 15.3 | 8 | Subtract the fee: 19 − 4 = 15. Then 15 ÷ 1.50 = 10 kilometers. | =(19-4)/1.5
Mona has 60 stickers and gives away 4 each day. Omar has 12 stickers and collects 2 each day. After how many days do they have the same number? | 8 | 6 | 24 | 12 | Solve 60 − 4d = 12 + 2d. Then 48 = 6d, so d = 8. | =(60-12)/(4+2)
Three consecutive even integers add up to 78. What is the greatest of them? | 28 | 26 | 27 | 24 | The middle integer is 78 ÷ 3 = 26, so the integers are 24, 26 and 28. | =78/3+2
A gym charges $35 to join and $20 per month. A second gym has no joining fee and charges $27 per month. In which month does the total cost become equal? | Month 5 | Month 7 | Month 4 | Month 8 | Set 35 + 20m = 27m. Then 35 = 7m, so m = 5. | =35/(27-20)
# Linear inequalities
Which inequality is equivalent to 7 − 2x > 15? | x < −4 | x > −4 | x < 4 | x > 4 | Subtract 7 to get −2x > 8. Dividing by −2 reverses the sign: x < −4.
What is the least integer n for which 3n − 5 ≥ 11? | 6 | 5 | 2 | 16 | 3n ≥ 16 gives n ≥ 5.33…, so the least integer is 6. | =Math.ceil(16/3)
Which number is a solution of both x + 4 > 1 and 2x < 6? | 2 | 3 | −3 | −4 | The first gives x > −3 and the second gives x < 3. Of the choices, only 2 lies strictly between them.
A lift can carry at most 600 kg. A worker of 82 kg rides with boxes of 24 kg each. What is the greatest number of boxes allowed? | 21 | 22 | 25 | 28 | 82 + 24b ≤ 600 gives b ≤ 21.58…, so 21 boxes is the most. | =Math.floor((600-82)/24)
# Absolute value
What is the sum of the solutions of |2x − 6| = 10? | 6 | 8 | −2 | 16 | 2x − 6 = 10 gives x = 8 and 2x − 6 = −10 gives x = −2. Their sum is 6. | =8-2
Which inequality describes every number less than 3 units from 7 on a number line? | |x − 7| < 3 | |x − 3| < 7 | |x + 7| < 3 | |x − 7| > 3 | The distance from x to 7 is |x − 7|, and it must be less than 3.
How many integers satisfy |x + 1| ≤ 4? | 9 | 8 | 4 | 5 | The inequality means −5 ≤ x ≤ 3, which contains 9 integers. | =3-(-5)+1
What is the minimum value of f(x) = |x − 5| − 2? | −2 | 5 | 3 | −7 | The absolute value is never below 0, and it is 0 when x = 5, so the minimum is −2. | =-2
# Slope
A line passes through (−2, 5) and (4, −7). What is its slope? | −2 | 2 | −1/2 | −6 | The slope is (−7 − 5)/(4 − (−2)) = −12/6 = −2. | =(-7-5)/(4+2)
What is the slope of a line perpendicular to 3x + 4y = 12? | 4/3 | −3/4 | 3/4 | −4/3 | The line has slope −3/4. A perpendicular line has the negative reciprocal, 4/3. | =-1/(-3/4)
The points (1, 2), (3, 8) and (6, k) lie on one line. What is k? | 17 | 14 | 20 | 11 | The slope is (8 − 2)/(3 − 1) = 3. From x = 3 to x = 6 the height rises by 9, so k = 17. | =8+3*3
A wheelchair ramp must rise 1 cm for every 12 cm of horizontal run. How many meters of run are needed to rise 45 cm? | 5.4 | 3.75 | 540 | 4.5 | The run is 45 × 12 = 540 cm, which is 5.4 meters. | =45*12/100
# Equations of lines
Which equation describes the line with slope 3 through (2, −1)? | y = 3x − 7 | y = 3x − 1 | y = 3x + 5 | y = 3x + 7 | Use y + 1 = 3(x − 2). This simplifies to y = 3x − 7.
What is the x-intercept of the line 5x − 2y = 30? | 6 | −15 | 5 | 15 | Put y = 0: 5x = 30, so x = 6. | =30/5
Line m is parallel to y = −2x + 9 and passes through (3, 1). What is the y-intercept of m? | 7 | 9 | −5 | 1 | m has slope −2, so 1 = −2(3) + b and b = 7. | =1+6
A line crosses the axes at (4, 0) and (0, 10). Which equation describes it? | 5x + 2y = 20 | 2x + 5y = 20 | 5x − 2y = 20 | 4x + 10y = 1 | Putting y = 0 gives x = 4 and putting x = 0 gives y = 10, so both intercepts match.
# Systems of equations
If 2x + y = 13 and x − y = 2, what is the value of y? | 3 | 5 | 8 | 4 | Adding the equations gives 3x = 15, so x = 5 and y = 3. | =5-2
If 3x + 5y = 41 and 5x + 3y = 39, what is the value of x + y? | 10 | 80 | 8 | 20 | Add the equations: 8x + 8y = 80. Dividing by 8 gives x + y = 10. | =(41+39)/8
For which value of c does the system 2x − 3y = 4 and 6x − 9y = c have infinitely many solutions? | 12 | 4 | −12 | 0 | The second left side is 3 times the first, so c must be 3 × 4 = 12. | =3*4
The lines y = 2x + 1 and y = −x + 10 meet at (a, b). What is ab? | 21 | 10 | 3 | 7 | 2x + 1 = −x + 10 gives x = 3 and y = 7. The product is 21. | =3*7
# Systems in context
Tickets cost $8 for adults and $5 for children. A group of 20 people pays $124. How many adults are in the group? | 8 | 12 | 10 | 6 | If all 20 were children the cost would be $100. The extra $24 comes from adults at $3 more each, so there are 8 adults. | =(124-100)/3
Two pens and three notebooks cost $19. Two pens and five notebooks cost $29. What does one pen cost? | $2 | $5 | $4 | $7 | The two extra notebooks cost $10, so a notebook is $5. Then 2 pens cost 19 − 15 = $4, so one pen is $2. | =(19-15)/2
A boat travels 24 km downstream in 2 hours and returns upstream in 3 hours. What is the speed of the current, in km per hour? | 2 | 10 | 4 | 1 | The speeds are 12 and 8 km per hour. The current is half the difference: (12 − 8)/2 = 2. | =(24/2-24/3)/2
How many liters of a 40% juice drink must be mixed with 10 liters of a 10% juice drink to make a 20% drink? | 5 | 10 | 3 | 20 | 0.40x + 1 = 0.20(x + 10) gives 0.20x = 1, so x = 5. | =(2-1)/0.2
# Exponents
Which expression is equal to (3x²y)³? | 27x⁶y³ | 9x⁶y³ | 27x⁵y³ | 3x⁶y³ | Cube every factor: 3³ = 27, (x²)³ = x⁶ and y³.
If 2ᵃ · 8 = 2¹¹, what is the value of a? | 8 | 3 | 14 | 10 | Since 8 = 2³, a + 3 = 11 and a = 8. | =11-3
What is the value of 4⁻² · 2⁵? | 2 | −512 | 1/2 | 8 | 4⁻² = 1/16 and 2⁵ = 32, so the product is 2. | =32/16
For nonzero x, which expression equals (x⁷ · x⁻³)/x⁶? | 1/x² | x² | x⁴ | 1/x¹⁰ | The exponent is 7 − 3 − 6 = −2, and x⁻² = 1/x².
# Scientific notation and units
What is (6 × 10⁷)(3 × 10⁻⁴) in scientific notation? | 1.8 × 10⁴ | 18 × 10³ | 1.8 × 10³ | 9 × 10³ | The product is 18 × 10³. Written with one digit before the decimal point, that is 1.8 × 10⁴.
A printer makes 45 pages per minute. At that rate, how many pages does it make in 2 hours 20 minutes? | 6,300 | 5,400 | 9,900 | 6,000 | 2 hours 20 minutes is 140 minutes, and 140 × 45 = 6,300. | =140*45
A cell is 8 × 10⁻⁶ meters wide. How many of these cells, side by side, span 2 centimeters? | 2,500 | 250 | 25,000 | 1,600 | 2 cm = 2 × 10⁻² m. Dividing by 8 × 10⁻⁶ m gives 0.25 × 10⁴ = 2,500. | =0.02/8e-6
A car travels at 90 kilometers per hour. How many meters does it travel each second? | 25 | 324 | 15 | 1,500 | 90 km is 90,000 m and one hour is 3,600 s. 90,000 ÷ 3,600 = 25. | =90000/3600
# Radicals
Which expression is equal to √72 − √8? | 4√2 | 8 | 2√2 | 6√2 | √72 = 6√2 and √8 = 2√2. The difference is 4√2. | =Math.sqrt(72)-Math.sqrt(8)
If √(x + 5) = 6, what is the value of x? | 31 | 1 | 41 | 7 | Square both sides: x + 5 = 36, so x = 31. | =36-5
What is the value of (√7 + √3)(√7 − √3)? | 4 | 10 | 2√21 | √40 | This is a difference of squares: 7 − 3 = 4. | =7-3
Which expression is equal to 6/√3? | 2√3 | 2 | 3√2 | √18 | Multiply top and bottom by √3: 6√3/3 = 2√3. | =6/Math.sqrt(3)
# Polynomial operations
Which expression is equal to (4x² − 3x + 1) − (x² − 5x − 6)? | 3x² + 2x + 7 | 3x² − 8x − 5 | 3x² + 2x − 5 | 5x² + 2x + 7 | Change every sign in the second group, then combine: 3x² + 2x + 7.
What is the coefficient of x in the expansion of (2x − 5)(3x + 4)? | −7 | 23 | 7 | −20 | The x terms are 8x and −15x, which add to −7x. | =8-15
If (x + a)² = x² + 14x + b for every x, what is the value of b? | 49 | 14 | 28 | 196 | (x + a)² = x² + 2ax + a². So 2a = 14, a = 7 and b = 49. | =49
A rectangle has length 3x + 2 and width x + 4. Which expression gives its perimeter? | 8x + 12 | 4x + 6 | 3x² + 14x + 8 | 8x + 6 | The perimeter is 2(3x + 2 + x + 4) = 2(4x + 6) = 8x + 12.
# Factoring
Which expression is a factor of x² − 3x − 28? | x − 7 | x − 4 | x + 7 | x − 14 | Two numbers with product −28 and sum −3 are −7 and 4, so the factors are (x − 7)(x + 4).
Which expression is equal to 9x² − 25? | (3x − 5)(3x + 5) | (3x − 5)² | (9x − 5)(x + 5) | (9x − 25)(x + 1) | It is a difference of squares, (3x)² − 5².
What is the greatest common factor of 12x³y², 18x²y and 30x⁴y³? | 6x²y | 6x⁴y³ | 3x²y | 180x⁴y³ | The GCF of 12, 18 and 30 is 6. The lowest powers are x² and y.
If 2x² + 7x + 3 = (2x + p)(x + q) with integers p and q, what is p + q? | 4 | 7 | 3 | 10 | (2x + 1)(x + 3) gives 2x² + 7x + 3, so p + q = 4. | =1+3
# Quadratic equations
What are the solutions of x² + 2x − 35 = 0? | −7 and 5 | 7 and −5 | −7 and −5 | 7 and 5 | Factor as (x + 7)(x − 5) = 0, so x = −7 or x = 5.
What is the positive solution of 3x² − 48 = 0? | 4 | 16 | 8 | √48 | x² = 16, so the positive solution is 4. | =Math.sqrt(48/3)
What is the product of the solutions of 2x² − 9x + 4 = 0? | 2 | 9/2 | 4 | −2 | The product of the solutions is c/a = 4/2 = 2. | =4/2
For what value of k does x² − 10x + k = 0 have exactly one real solution? | 25 | 100 | 10 | 5 | The discriminant 100 − 4k must equal 0, so k = 25. | =100/4
# Quadratic functions and graphs
What is the vertex of the graph of y = (x − 3)² + 4? | (3, 4) | (−3, 4) | (3, −4) | (4, 3) | In y = (x − h)² + k the vertex is (h, k), here (3, 4).
The graph of y = x² − 8x + 7 crosses the x-axis at two points. How far apart are they? | 6 | 8 | 7 | 4 | The zeros are 1 and 7, which are 6 units apart. | =7-1
What is the x-coordinate of the lowest point of y = 2x² − 12x + 5? | 3 | 6 | −3 | −13 | The axis of symmetry is x = −b/(2a) = 12/4 = 3. | =12/4
A parabola passes through (−1, 0) and (5, 0). What is the equation of its axis of symmetry? | x = 2 | x = 3 | x = −2 | x = 4 | The axis is halfway between the zeros: (−1 + 5)/2 = 2. | =(-1+5)/2
# Quadratics in context
A ball's height in meters after t seconds is h = −5t² + 20t. After how many seconds does it hit the ground? | 4 | 2 | 20 | 5 | Set −5t(t − 4) = 0. The ball leaves the ground at t = 0 and lands at t = 4. | =20/5
A rectangle's length is 5 cm more than its width, and its area is 84 cm². What is its width, in cm? | 7 | 12 | 6 | 9 | w(w + 5) = 84 gives (w − 7)(w + 12) = 0, so the width is 7. | =(-5+Math.sqrt(25+336))/2
The profit from selling an item at p dollars is P = −2p² + 80p. Which price gives the greatest profit? | $20 | $40 | $80 | $10 | The maximum is at p = −80/(2 · −2) = 20. | =80/4
The product of two consecutive positive integers is 132. What is their sum? | 23 | 22 | 25 | 11 | n(n + 1) = 132 gives n = 11, so the integers are 11 and 12. Their sum is 23. | =11+12
# Function notation
If f(x) = 3x² − x, what is f(−2)? | 14 | 10 | −10 | −14 | 3(4) − (−2) = 12 + 2 = 14. | =3*4+2
If g(x) = 4x − 9 and g(a) = 15, what is a? | 6 | 51 | 1.5 | 24 | 4a − 9 = 15 gives 4a = 24 and a = 6. | =24/4
If f(x) = 2x + 1 and h(x) = x² − 3, what is f(h(4))? | 27 | 78 | 13 | 117 | h(4) = 13, and f(13) = 27. | =2*(16-3)+1
If f(x) = x² + 5x, which expression is equal to f(x + 1)? | x² + 7x + 6 | x² + 5x + 1 | x² + 6x + 6 | x² + 5x + 6 | (x + 1)² + 5(x + 1) = x² + 2x + 1 + 5x + 5 = x² + 7x + 6.
# Domain, range and graphs
What is the domain of f(x) = √(2x − 10)? | x ≥ 5 | x ≥ 10 | x > 0 | x ≤ 5 | The expression under the root must be at least 0: 2x − 10 ≥ 0, so x ≥ 5.
Which set of points is NOT the graph of a function? | (1, 2), (3, 4), (1, 5) | (1, 2), (2, 2), (3, 2) | (0, 1), (1, 0), (2, 5) | (−1, 1), (1, 1), (4, 0) | In a function each x has only one y. Here x = 1 is paired with both 2 and 5.
What is the range of y = −x² + 6? | y ≤ 6 | y ≥ 6 | y ≤ −6 | all real numbers | −x² is at most 0, so y is at most 6 and takes every smaller value.
The graph of y = f(x) is moved 4 units left and 1 unit up. Which equation gives the new graph? | y = f(x + 4) + 1 | y = f(x − 4) + 1 | y = f(x + 1) + 4 | y = f(x + 4) − 1 | Moving left 4 replaces x with x + 4. Moving up 1 adds 1 to the output.
# Exponential change
A town of 8,000 people grows 5% each year. Which expression gives its population after t years? | 8,000(1.05)ᵗ | 8,000 + 0.05t | 8,000(0.05)ᵗ | 8,000(1.5)ᵗ | Growing by 5% multiplies the population by 1.05 every year.
A sample of 640 bacteria halves every 3 hours. How many remain after 12 hours? | 40 | 160 | 80 | 53 | There are 12 ÷ 3 = 4 halvings: 640 ÷ 16 = 40. | =640/16
A laptop bought for $1,200 loses 25% of its value each year. What is it worth after 2 years? | $675 | $600 | $900 | $750 | Multiply by 0.75 twice: 1,200 × 0.5625 = 675. | =1200*0.75*0.75
In the table of an exponential function, y is 6 when x = 0 and 54 when x = 2. What is y when x = 3? | 162 | 78 | 108 | 81 | The y-values multiply by 9 over two steps, so by 3 each step. 54 × 3 = 162. | =54*3
# Sequences
The first three terms of an arithmetic sequence are 7, 11 and 15. What is the 20th term? | 83 | 87 | 80 | 79 | The 20th term is 7 + 19 × 4 = 83. | =7+19*4
A geometric sequence starts 3, 6, 12. What is the 7th term? | 192 | 96 | 384 | 36 | The 7th term is 3 × 2⁶ = 192. | =3*64
In an arithmetic sequence the 3rd term is 10 and the 8th term is 35. What is the 1st term? | 0 | 5 | −5 | 2 | Five steps add 25, so each step is 5. The 1st term is 10 − 2 × 5 = 0. | =10-10
A theater has 18 seats in row 1, and each row has 2 more seats than the row before it. How many seats are in the first 10 rows together? | 270 | 180 | 360 | 290 | Row 10 has 36 seats. The total is 10 × (18 + 36)/2 = 270. | =10*(18+36)/2
# Ratio and proportion
The ratio of cats to dogs in a shelter is 3 : 5. There are 40 animals in all. How many are dogs? | 25 | 15 | 24 | 8 | The 8 parts make 40 animals, so each part is 5. Dogs are 5 × 5 = 25. | =40/8*5
On a map, 4 cm represents 25 km. Two towns are 14 cm apart on the map. How far apart are they, in km? | 87.5 | 100 | 56 | 350 | 14 ÷ 4 = 3.5, and 3.5 × 25 = 87.5. | =14/4*25
y varies inversely with x, and y = 12 when x = 5. What is y when x = 15? | 4 | 36 | 60 | 2 | The product xy is always 60, so y = 60 ÷ 15 = 4. | =60/15
If a : b = 2 : 3 and b : c = 6 : 7, what is a : c? | 4 : 7 | 2 : 7 | 1 : 2 | 6 : 7 | Write a : b as 4 : 6. Then a : b : c = 4 : 6 : 7, so a : c = 4 : 7.
# Percent
A jacket costs $80 after a 20% discount. What was the original price? | $100 | $96 | $64 | $120 | $80 is 80% of the original price, so the original is 80 ÷ 0.8 = $100. | =80/0.8
A price rises 10% and then falls 10%. What is the overall change? | 1% decrease | No change | 1% increase | 2% decrease | 1.10 × 0.90 = 0.99, so the final price is 1% below the original.
45 is what percent of 36? | 125% | 80% | 109% | 81% | 45 ÷ 36 = 1.25, which is 125%. | =45/36*100
A student answered 34 of 40 questions correctly. By how many percentage points is that score above 70%? | 15 | 85 | 6 | 21 | 34 ÷ 40 = 85%, which is 15 points above 70%. | =34/40*100-70
# Mean, median and spread
The mean of five numbers is 14. Four of them are 10, 12, 15 and 18. What is the fifth? | 15 | 14 | 13 | 11 | The total is 5 × 14 = 70. The four known numbers add to 55, so the fifth is 15. | =70-55
What is the median of 8, 3, 11, 6, 9 and 2? | 7 | 6 | 8 | 6.5 | In order: 2, 3, 6, 8, 9, 11. The median is (6 + 8)/2 = 7. | =(6+8)/2
Every score in a class is raised by 5 points. What happens to the mean and the range? | The mean rises by 5 and the range is unchanged. | Both rise by 5. | The mean is unchanged and the range rises by 5. | Neither one changes. | Adding 5 to every score shifts the center by 5. The highest and lowest scores move together, so the range stays the same.
A class of 10 has a mean score of 70 and a class of 30 has a mean score of 78. What is the mean of all 40 scores? | 76 | 74 | 75 | 77 | The total is 700 + 2,340 = 3,040. Dividing by 40 gives 76. | =(700+2340)/40
# Probability and counting
A bag has 4 red, 6 blue and 5 green marbles. One marble is drawn. What is the probability that it is not blue? | 3/5 | 2/5 | 9/10 | 1/3 | 9 of the 15 marbles are not blue, and 9/15 = 3/5. | =9/15
Two fair coins and one fair six-sided die are thrown. What is the probability of two heads and a 6? | 1/24 | 1/12 | 5/12 | 1/8 | Multiply the independent probabilities: 1/2 · 1/2 · 1/6 = 1/24. | =1/24
A menu has 3 starters, 5 mains and 2 desserts. How many different three-course meals are possible? | 30 | 10 | 25 | 60 | Multiply the choices: 3 × 5 × 2 = 30. | =30
Two cards are drawn without replacement from cards numbered 1 to 5. What is the probability that both numbers are odd? | 3/10 | 9/25 | 6/25 | 3/5 | The probability is 3/5 · 2/4 = 3/10. | =3/5*2/4
# Data and lines of fit
A line of best fit for plant height h (cm) after d days is h = 1.8d + 4. What does 1.8 represent? | The predicted growth in cm per day | The height at the start | The number of days to grow 1 cm | The final height in cm | The slope of the line is the predicted change in height for each extra day.
A line of fit is y = 2.5x + 10. The actual point at x = 8 is (8, 27). What is the residual, actual minus predicted? | −3 | 3 | 30 | −17 | The predicted value is 2.5(8) + 10 = 30, and 27 − 30 = −3. | =27-(2.5*8+10)
Which correlation coefficient shows the strongest linear relationship? | −0.92 | 0.85 | 0.10 | −0.40 | Strength depends on the distance from 0. The value −0.92 is farthest from 0.
In a survey of 200 students, 120 play a sport, and 45 of those also play music. What percent of the sport players also play music? | 37.5% | 22.5% | 60% | 45% | Compare with the sport players only: 45 ÷ 120 = 0.375. | =45/120*100
# Rational expressions
For x ≠ 3, which expression is equal to (x² − 9)/(x − 3)? | x + 3 | x − 3 | x² − 3 | x + 9 | x² − 9 = (x − 3)(x + 3), and the factor x − 3 cancels.
What is the solution of 6/x = 4/(x − 3)? | 9 | 3 | −9 | 6 | Cross-multiply: 6x − 18 = 4x, so 2x = 18 and x = 9. | =18/2
Which expression is equal to 2/x + 3/(2x)? | 7/(2x) | 5/(3x) | 5/(2x) | 6/(2x²) | Use the common denominator 2x: 4/(2x) + 3/(2x) = 7/(2x).
For which value of x is (x + 2)/(x² − 5x) undefined? | 5 | −2 | −5 | 2 | The denominator x(x − 5) is 0 when x = 0 or x = 5. | =5
# Rearranging formulas
Solve A = (1/2)h(a + b) for a. | a = 2A/h − b | a = A/(2h) − b | a = 2A − hb | a = (2A − b)/h | Multiply by 2 and divide by h to get 2A/h = a + b. Then subtract b.
The formula F = (9/5)C + 32 converts Celsius to Fahrenheit. Which formula converts Fahrenheit to Celsius? | C = (5/9)(F − 32) | C = (5/9)F − 32 | C = (9/5)(F − 32) | C = (5/9)F + 32 | Subtract 32 first, then multiply by 5/9.
If V = πr²h, what happens to V when r is doubled and h is halved? | V doubles. | V stays the same. | V is multiplied by 4. | V is halved. | r² becomes 4 times as large and h becomes half as large, so V is multiplied by 4 × 1/2 = 2.
If 1/R = 1/a + 1/b, what is R when a = 6 and b = 3? | 2 | 9 | 1/2 | 4.5 | 1/6 + 1/3 = 1/2, so R = 2. | =1/(1/6+1/3)
# Rate and work
Ali paints a fence in 6 hours and Sara paints it in 3 hours. How long do they take working together, in hours? | 2 | 4.5 | 9 | 3 | Their rates add: 1/6 + 1/3 = 1/2 of the fence per hour, so 2 hours. | =1/(1/6+1/3)
A cyclist rides 30 km at 15 km per hour and then 30 km at 10 km per hour. What is the average speed for the whole trip, in km per hour? | 12 | 12.5 | 25 | 11 | The times are 2 and 3 hours. The average speed is 60 km ÷ 5 h = 12. | =60/5
Two trains start 330 km apart and travel toward each other at 60 and 50 km per hour. After how many hours do they meet? | 3 | 5.5 | 6.6 | 33 | They close the gap at 110 km per hour, and 330 ÷ 110 = 3. | =330/110
Eight workers finish a job in 15 days. At the same rate, how many days do 12 workers need? | 10 | 22.5 | 11 | 12 | The job takes 8 × 15 = 120 worker-days, and 120 ÷ 12 = 10. | =120/12
# Real numbers and operations
Which number is irrational? | √50 | √49 | 0.333… | 22/7 | √50 = 5√2 cannot be written as a fraction of integers. The others can.
Which property says that 3(x + 7) = 3x + 21? | Distributive property | Associative property | Commutative property | Identity property | Multiplying a sum by multiplying each term is the distributive property.
If n is an odd integer, which expression is always even? | n² + n | n² + 2 | 2n + 1 | n² | n² + n = n(n + 1) is the product of an odd and an even integer, so it is even.
A new operation is defined by a ★ b = a² − 2b. What is 5 ★ (3 ★ 1)? | 11 | 23 | 7 | 39 | 3 ★ 1 = 9 − 2 = 7. Then 5 ★ 7 = 25 − 14 = 11. | =25-2*7
# Linear models
A candle is 30 cm tall and burns down 2.5 cm each hour. Which equation gives its height h after t hours? | h = 30 − 2.5t | h = 30t − 2.5 | h = 2.5t − 30 | h = 27.5t | The height starts at 30 and falls by 2.5 for each hour, so h = 30 − 2.5t.
Water in a tank is 40 liters at minute 0 and 76 liters at minute 9. If it fills at a steady rate, how many liters are in the tank at minute 15? | 100 | 112 | 96 | 124 | The rate is 36 ÷ 9 = 4 liters per minute. After 15 minutes there are 40 + 60 = 100 liters. | =40+15*(76-40)/9
A phone plan costs C = 12 + 0.05m dollars for m minutes. By how much does the cost rise when m increases by 60? | $3.00 | $15.00 | $0.05 | $12.05 | Only the change matters: 0.05 × 60 = 3. | =0.05*60
In a linear function, f(2) = 9 and f(6) = 1. What is f(0)? | 13 | 11 | 5 | 17 | The slope is (1 − 9)/(6 − 2) = −2. Going back 2 units adds 4, so f(0) = 13. | =9+4
`;
