// Original Math 1 items, Algebra I half. "# topic" starts a group of four; each full test takes one row of every group.
// Row: prompt | key | three wrong choices | explanation | = formula that recomputes the key (checked in act2.test.ts).
export const MATH1_ALGEBRA = `
# Linear equations
If 3(2x − 1) − 4(x + 2) = 7, what is the value of x/3 + 1? | 4 | 9 | 3 | 10 | The equation becomes 2x − 11 = 7, so x = 9. Then 9/3 + 1 = 4. | =9/3+1
For what value of a does the equation (a − 2)x + 5 = 3x + 9 have no solution? | 5 | 2 | 3 | 1 | There is no solution when the coefficients of x match and the constants differ: a − 2 = 3, so a = 5. | =3+2
What is the solution of (x + 4)/3 − (x − 2)/5 = 4? | 17 | 7 | 15 | 23 | Multiply by 15: 5x + 20 − 3x + 6 = 60. Then 2x = 34 and x = 17. | =(60-26)/2
If 4a + 3b = 26 and b = 2a − 3, what is the value of a + b? | 7.5 | 3.5 | 4 | 6.5 | Substitute: 4a + 6a − 9 = 26, so a = 3.5 and b = 4. The sum is 7.5. | =3.5+4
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
Three pens and two notebooks cost $13. Five pens and four notebooks cost $24. What is the cost of one pen and one notebook together? | $5.50 | $2.00 | $3.50 | $6.50 | Doubling the first gives 6p + 4n = 26. Subtracting the second gives p = 2, so n = 3.50. Together they cost $5.50. | =2+3.5
A boat travels 48 km downstream in 3 hours and returns upstream in 4 hours. What is the speed of the current, in km per hour? | 2 | 4 | 14 | 1 | The speeds are 16 and 12 km per hour. The current is half of the difference: (16 − 12)/2 = 2. | =(48/3-48/4)/2
A chemist mixes a 20% salt solution with a 45% salt solution to make 20 liters of a 30% solution. How many liters of the 45% solution are needed? | 8 | 12 | 10 | 6 | 0.45x + 0.20(20 − x) = 6 gives 0.25x = 2, so x = 8. | =(0.3*20-0.2*20)/0.25
The digits of a two-digit number add to 11. Reversing the digits increases the number by 27. What is the original number? | 47 | 74 | 38 | 56 | The ones digit is 27/9 = 3 more than the tens digit, and the digits add to 11, so they are 4 and 7. | =47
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
@p1 What is f(5)? | 12 | 10 | 16 | 8 | The vertex is (1, −4) and the zeros are −1 and 3, so f(x) = (x + 1)(x − 3). Then f(5) = 6 × 2 = 12. | =(5+1)*(5-3)
The minimum value of f(x) = x² − 6x + c is 4. What is the value of c? | 13 | 4 | 9 | −5 | Completing the square gives (x − 3)² + c − 9. The minimum is c − 9 = 4, so c = 13. | =4+9
@p2 For how many integers x is f(x) > 5? | 3 | 5 | 4 | 2 | The graph passes through (−1, 5) and (3, 5) and is above 5 only between them, so x can be 0, 1 or 2. | =3
For which value of k does 2x² − 12x + 7 = k have exactly one solution? | −11 | 7 | 3 | −18 | There is one solution when k is the minimum. At x = 3 the value is 18 − 36 + 7 = −11. | =2*9-36+7
# Quadratics in context
A ball's height in meters after t seconds is h = −5t² + 20t. After how many seconds does it hit the ground? | 4 | 2 | 20 | 5 | Set −5t(t − 4) = 0. The ball leaves the ground at t = 0 and lands at t = 4. | =20/5
A rectangle's length is 5 cm more than its width, and its area is 84 cm². What is its width, in cm? | 7 | 12 | 6 | 9 | w(w + 5) = 84 gives (w − 7)(w + 12) = 0, so the width is 7. | =(-5+Math.sqrt(25+336))/2
The profit from selling an item at p dollars is P = −2p² + 80p. Which price gives the greatest profit? | $20 | $40 | $80 | $10 | The maximum is at p = −80/(2 · −2) = 20. | =80/4
The product of two consecutive positive integers is 132. What is their sum? | 23 | 22 | 25 | 11 | n(n + 1) = 132 gives n = 11, so the integers are 11 and 12. Their sum is 23. | =11+12
# Function notation
@h1 What is f(f(−1))? | 0 | 4 | −2 | 1 | From the graph, f(−1) = 4. The last segment rises from (2, −2) to (5, 1) with slope 1, so f(4) = 0. | =0
If f(x) = x² − 3x, which expression is equal to f(a + 1) − f(a)? | 2a − 2 | 2a + 1 | 1 | 2a − 3 | f(a + 1) = a² + 2a + 1 − 3a − 3 = a² − a − 2. Subtracting a² − 3a leaves 2a − 2.
@h2 For how many values of x is f(x) = 3? | 3 | 1 | 2 | 4 | The horizontal line y = 3 crosses the graph once on each of the three segments. | =3
If f(x) = 2x + k and f(f(1)) = 13, what is the value of k? | 3 | 9 | 5 | 4 | f(1) = 2 + k, so f(f(1)) = 2(2 + k) + k = 4 + 3k = 13 and k = 3. | =(13-4)/3
# Domain, range and graphs
How many positive integers are in the domain of f(x) = √(12 − 3x)? | 4 | 3 | 5 | 12 | The domain needs 12 − 3x ≥ 0, so x ≤ 4. The positive integers are 1, 2, 3 and 4. | =12/3
@j1 What is the range of f? | −1 ≤ y ≤ 5 | −3 ≤ y ≤ 4 | −1 ≤ y ≤ 1 | 1 ≤ y ≤ 5 | The lowest point is (−3, −1) and the highest is (0, 5), so the outputs go from −1 to 5.
What is the sum of the two numbers that are not in the domain of f(x) = (x + 1)/(x² − x − 12)? | 1 | −12 | 7 | −1 | The denominator is (x − 4)(x + 3), which is 0 at 4 and −3. Their sum is 1. | =4-3
@j2 On which interval is f decreasing? | −2 < x < 3 | −4 < x < −2 | 3 < x < 5 | −2 < x < 5 | The graph falls from the point (−2, 3) to the point (3, −2), so f decreases for −2 < x < 3.
# Exponential change
A car worth $20,000 loses 10% of its value each year. After 2 years, the owner sells it for $1,000 less than its value. What is the selling price? | $15,200 | $16,200 | $15,000 | $17,000 | The value after 2 years is 20,000 × 0.9² = $16,200. Subtract $1,000 to get $15,200. | =20000*0.81-1000
A colony of bacteria doubles every 3 hours. There are 640 bacteria at noon. How many were there at 3 a.m. the same day? | 80 | 160 | 213 | 40 | From 3 a.m. to noon is 9 hours, or 3 doublings. Then 640 ÷ 2³ = 80. | =640/8
If 5(2ᵗ) = 160, what is the value of 5(2ᵗ⁻²)? | 40 | 158 | 80 | 20 | Lowering the exponent by 2 divides the value by 2² = 4, and 160 ÷ 4 = 40. | =160/4
One account pays 5% simple interest per year. Another pays 5% compounded once a year. Each starts with $1,000. How much more is in the second account after 2 years? | $2.50 | $5.00 | $25.00 | $102.50 | Simple interest gives $1,100. Compounding gives 1,000 × 1.05² = $1,102.50. The difference is $2.50. | =1000*1.05**2-1100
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
A shop raises a price by 25% and later takes 20% off the new price. The final price is $80. What was the original price? | $80 | $76 | $84 | $100 | The price is multiplied by 1.25 × 0.80 = 1, so it ends where it started. | =80/(1.25*0.8)
In a class, 60% of the students play a sport, and one third of those play soccer. What percent of the class plays soccer? | 20% | 27% | 33% | 40% | One third of 60% is 20%. | =60/3
If a is 150% of b and b is 40% of c, then a is what percent of c? | 60% | 190% | 110% | 37.5% | a = 1.5 × 0.4c = 0.6c, which is 60% of c. | =1.5*0.4*100
A club has 200 members, and 45% are girls. Then 20 more girls join and nobody leaves. What percent of the members are now girls? | 50% | 55% | 65% | 47.5% | There were 90 girls. Now there are 110 girls among 220 members, which is 50%. | =110/220*100
# Mean, median and spread
The mean of six numbers is 14. When one number is removed, the mean of the other five is 12. What number was removed? | 24 | 2 | 12 | 26 | The sums are 84 and 60, so the removed number is 24. | =6*14-5*12
The numbers 3, 7, x, 12 and 16 are in increasing order, and their mean equals their median. What is x? | 9.5 | 10 | 9 | 7.6 | The median is x, so (38 + x)/5 = x. Then 38 = 4x and x = 9.5. | =38/4
A class of 20 students has a mean score of 75. A class of 30 students has a mean score of 85. What is the mean score of all 50 students? | 81 | 80 | 82 | 83 | The total is 20 × 75 + 30 × 85 = 4,050, and 4,050 ÷ 50 = 81. | =(1500+2550)/50
A data set has mean 12 and range 8. Every value is multiplied by 2, and then 5 is added. What are the new mean and range? | Mean 29, range 16 | Mean 29, range 21 | Mean 34, range 16 | Mean 24, range 8 | The mean becomes 2 × 12 + 5 = 29. Adding 5 does not affect the spread, so the range becomes 2 × 8 = 16.
# Probability and counting
A bag has 5 red and 3 blue marbles. Two marbles are drawn without putting the first one back. What is the probability that they have different colors? | 15/28 | 15/64 | 15/56 | 15/32 | Red then blue has probability 5/8 × 3/7 = 15/56, and blue then red is the same. The total is 30/56 = 15/28. | =2*15/56
How many even four-digit codes can be made from the digits 1 to 6 if no digit is repeated? | 180 | 360 | 648 | 60 | The last digit can be 2, 4 or 6. The other three places can be filled in 5 × 4 × 3 = 60 ways. The total is 180. | =3*5*4*3
The chance of rain is 0.3 on Saturday and 0.3 on Sunday, and the days are independent. What is the probability that it rains on at least one of the days? | 0.51 | 0.6 | 0.09 | 0.49 | The probability of no rain on both days is 0.7² = 0.49, so the answer is 1 − 0.49 = 0.51. | =1-0.49
A team of 2 girls and 1 boy is chosen from 6 girls and 4 boys. How many teams are possible? | 60 | 120 | 24 | 19 | There are 15 ways to choose 2 of 6 girls and 4 ways to choose the boy: 15 × 4 = 60. | =15*4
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
@l1 If the tank keeps draining at the same rate, how many minutes after the start will it be empty? | 15 | 12 | 20 | 7 | The volume falls from 60 to 28 liters in 8 minutes, which is 4 liters per minute. Then 60 ÷ 4 = 15 minutes. | =60/((60-28)/8)
The cost of an order is a fixed fee plus a price per item. Five items cost $47 and nine items cost $75. What is the cost of 15 items? | $117 | $105 | $141 | $125 | Each item costs (75 − 47)/4 = $7, so the fee is $12. Then 12 + 15 × 7 = $117. | =12+15*7
@l2 How much more does Plan B cost than Plan A when 9 GB of data are used? | $25 | $20 | $45 | $5 | Plan A costs 20 + 5x and Plan B costs 10x. At 9 GB they cost $65 and $90. | =10*9-(20+5*9)
Air temperature drops 6.5°C for each kilometer gained in height. It is 22°C at a height of 400 m. What is the temperature, in °C, at a height of 2.4 km? | 9 | 6.4 | 13 | 15.5 | The height gained is 2 km, so the temperature drops 13°C, from 22°C to 9°C. | =22-6.5*2
`;
