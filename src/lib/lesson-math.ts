import { q, w, type LessonContent } from "./lesson-types";

export const MATH_LESSONS: Record<string, LessonContent> = {
  "linear-systems": {
    target:
      "Solve systems of two linear equations quickly, and tell when a system has one, no, or infinitely many solutions.",
    recognize:
      "Two equations share the same two variables, or a word problem describes two totals (items and cost, people and tickets).",
    sections: [
      {
        heading: "Choose elimination or substitution on purpose",
        body: "If one variable already has opposite or equal coefficients, add or subtract the equations and that variable disappears. If one equation already gives a variable by itself (y = 3x − 1), substitute it into the other equation. If neither is true, multiply one equation so a pair of coefficients match, then eliminate. Before solving fully, read what the question asks for: the SAT often asks for x + y, 2x, or another expression that you can sometimes get directly by adding or subtracting the equations.",
        example:
          "x + y = 10 and x − y = 4. Adding gives 2x = 14, so x = 7 and y = 3. If the question asked only for 2x, you would stop at 14.",
      },
      {
        heading: "Count the solutions from the coefficients",
        body: "Each linear equation is a line. Lines with different slopes cross once: one solution. Lines with the same slope and different intercepts are parallel: no solution. Equations that are multiples of each other are the same line: infinitely many solutions. To test, scale one equation so the x-coefficients match, then compare the y-coefficients and the constants. Matching y-coefficients with different constants means no solution; everything matching means infinitely many.",
        example:
          "2x + 3y = 5 and 4x + 6y = 12: doubling the first gives 4x + 6y = 10, which differs from 12, so the lines are parallel and there is no solution.",
      },
      {
        heading: "Turn a word problem into two totals",
        body: "Most system word problems give two kinds of totals about the same two unknowns: how many in all, and how much in all (cost, weight, points). Define each variable in words before writing anything, write one equation per total, and check your answer against both facts in the problem. A common trap is solving correctly for the wrong variable, so reread the question before choosing.",
        example:
          "Pens cost $2 and notebooks $5; 9 items cost $30. p + n = 9 and 2p + 5n = 30, so 3n = 12, n = 4 notebooks and p = 5 pens.",
      },
    ],
    method: [
      [
        "Read the target first",
        "Note exactly what the question asks for: x, y, a sum, or a constant.",
      ],
      [
        "Line up the equations",
        "Write both in the form ax + by = c so matching coefficients are easy to see.",
      ],
      [
        "Eliminate or substitute",
        "Add, subtract or substitute to remove one variable, then solve for the other.",
      ],
      [
        "Answer the question asked",
        "Find the requested quantity and check it in both original equations.",
      ],
    ],
    reference: [
      [
        "One solution",
        "Different slopes (coefficients not in proportion).",
        "x + y = 4, x − y = 2",
      ],
      [
        "No solution",
        "Same x- and y-coefficients after scaling, different constants.",
        "x + 2y = 3, 2x + 4y = 7",
      ],
      [
        "Infinitely many",
        "One equation is an exact multiple of the other.",
        "x + 2y = 3, 3x + 6y = 9",
      ],
      ["Elimination", "Add or subtract to cancel a variable.", "(x + y) + (x − y) = 2x"],
    ],
    traps: [
      [
        "Stopping at the first variable you find",
        "The question may ask for the other variable or a combination. Reread it before choosing.",
      ],
      [
        "Checking only the y-coefficient for 'no solution'",
        "Scale first so the x-coefficients match; then compare y-coefficients and constants.",
      ],
    ],
    worked: [
      w(
        "Eliminate, then answer the real question",
        q(
          "3x + 2y = 16\nx − 2y = 0",
          "If (x, y) is the solution to the system above, what is the value of x + y?",
          [
            [
              "4",
              "This is the value of x alone. The question asks for x + y, so y = 2 still has to be added.",
            ],
            ["2", "This is the value of y alone. The question asks for the sum x + y, which is 6."],
            [
              "6",
              "Adding the equations gives 4x = 16, so x = 4. Then 4 − 2y = 0 gives y = 2, and x + y = 6.",
            ],
            ["8", "This doubles x instead of adding y. With x = 4 and y = 2 the sum is 6, not 8."],
          ],
          2,
          "The y-terms are +2y and −2y. What happens when you add the equations?",
        ),
        [
          ["Spot the opposite coefficients", "+2y and −2y cancel when the equations are added."],
          ["Solve", "4x = 16 gives x = 4; substituting into x − 2y = 0 gives y = 2."],
          ["Answer the question asked", "x + y = 4 + 2 = 6."],
        ],
        "Find both values, then build exactly what the question asks for.",
      ),
      w(
        "A system with no solution",
        q(
          "4x − 6y = 10\n2x + ky = 7\nIn the system above, k is a constant.",
          "For what value of k does the system have no solution?",
          [
            [
              "3",
              "With k = 3 the second line is 2x + 3y = 7, which has a different slope, so the lines cross once.",
            ],
            [
              "−3",
              "Doubling the second equation gives 4x − 6y = 14. Same coefficients as 4x − 6y = 10 but a different constant, so the lines are parallel.",
            ],
            [
              "−6",
              "Doubling would give 4x − 12y = 14. The y-coefficients −6 and −12 differ, so the lines intersect at one point.",
            ],
            [
              "2/3",
              "This is the slope of the first line, not the coefficient k. It gives a different slope, so there is one solution.",
            ],
          ],
          1,
          "Scale the second equation so its x-coefficient matches the first.",
        ),
        [
          ["Match the x-coefficients", "Multiply 2x + ky = 7 by 2: 4x + 2ky = 14."],
          ["Make the lines parallel", "No solution needs 2k = −6, so k = −3."],
          [
            "Check the constants",
            "10 ≠ 14, so the lines are parallel and distinct, not the same line.",
          ],
        ],
        "No solution means equal coefficients after scaling but different constants.",
      ),
    ],
    checks: [
      q(
        "A theater sold 120 tickets. Adult tickets cost $12 and student tickets cost $8. Ticket sales totaled $1,160.",
        "How many adult tickets were sold?",
        [
          [
            "70",
            "This is the number of student tickets. With a = 50 adults, 120 − 50 = 70 tickets were for students.",
          ],
          [
            "60",
            "This splits the 120 tickets evenly, but 60 adults and 60 students would bring in $1,200, not $1,160.",
          ],
          [
            "145",
            "This divides $1,160 by $8 as if every ticket were a student ticket, ignoring the 120-ticket total.",
          ],
          [
            "50",
            "From a + s = 120 and 12a + 8s = 1,160: 12a + 8(120 − a) = 1,160, so 4a = 200 and a = 50.",
          ],
        ],
        3,
        "Write one equation for the number of tickets and one for the money.",
      ),
      q(
        "2x + 5y = 9\n6x + by = c\nIn the system above, b and c are constants, and the system has infinitely many solutions.",
        "What is the value of b + c?",
        [
          [
            "42",
            "The second equation must be 3 times the first: 6x + 15y = 27. So b = 15, c = 27 and b + c = 42.",
          ],
          [
            "24",
            "This scales the y-coefficient to 15 but keeps the constant 9. Every term must be multiplied by 3.",
          ],
          ["27", "This is c alone. The question asks for b + c, and b = 15, so the sum is 42."],
          [
            "56",
            "This multiplies by 4, but 6x ÷ 2x shows the scale factor is 3, giving b = 15 and c = 27.",
          ],
        ],
        0,
        "Infinitely many solutions means the second equation is a multiple of the first. Which multiple turns 2x into 6x?",
      ),
    ],
    checklist: [
      "Read what the question asks for before solving.",
      "Use elimination when coefficients already match or are opposites.",
      "For no or infinitely many solutions, scale and compare all three numbers.",
    ],
  },
  "nonlinear-functions": {
    target:
      "Read quadratic and exponential functions in their different forms and pull out the feature a question asks for.",
    recognize:
      "A function has a squared term, a growth or decay factor raised to a variable, or a graph that curves.",
    sections: [
      {
        heading: "Each quadratic form shows a different feature",
        body: "Standard form y = ax² + bx + c shows the y-intercept, c. Factored form y = a(x − p)(x − q) shows the x-intercepts, p and q. Vertex form y = a(x − h)² + k shows the vertex (h, k), which is the minimum when a > 0 and the maximum when a < 0. The vertex's x-value is halfway between the x-intercepts, and in standard form it is −b/(2a). Pick the form that shows what the question wants, or convert to it.",
        example:
          "y = (x − 2)(x − 8) has x-intercepts 2 and 8, so its vertex is at x = 5, and y = (5 − 2)(5 − 8) = −9.",
      },
      {
        heading: "Complete the square to find the vertex",
        body: "To turn x² + bx + c into vertex form, take half of b, square it, and add and subtract that number: x² − 6x + 2 = (x² − 6x + 9) − 9 + 2 = (x − 3)² − 7. The vertex is (3, −7). Check by substituting x = 3 into the original: 9 − 18 + 2 = −7. The same move turns circle equations into center-radius form.",
        example: "x² + 10x + 4 = (x + 5)² − 25 + 4 = (x + 5)² − 21, so the vertex is (−5, −21).",
      },
      {
        heading: "Exponential models multiply by the same factor",
        body: "A model f(t) = a · bᵗ starts at a and multiplies by b each time t goes up by 1. If b > 1, the quantity grows by (b − 1) × 100 percent per step; if 0 < b < 1, it decays by (1 − b) × 100 percent. So 1.15 means a 15% increase and 0.8 means a 20% decrease. Linear models add the same amount each step; exponential models multiply by the same factor.",
        example:
          "A $500 balance growing 4% a year is 500(1.04)ᵗ. A machine losing 10% of its value a year keeps 90%: V(t) = V₀(0.9)ᵗ.",
      },
    ],
    method: [
      [
        "Name the feature",
        "Is the question about a vertex, intercept, maximum, growth rate or value?",
      ],
      [
        "Find the form that shows it",
        "Vertex form for the vertex, factored form for x-intercepts, a · bᵗ for growth.",
      ],
      [
        "Convert if needed",
        "Complete the square, factor, or rewrite the percent as a factor (1 + r or 1 − r).",
      ],
      [
        "Read the value and check",
        "Substitute the x-value back into the original function to confirm.",
      ],
    ],
    reference: [
      ["Vertex form", "y = a(x − h)² + k has vertex (h, k).", "(x − 3)² − 16 → vertex (3, −16)"],
      [
        "Factored form",
        "y = a(x − p)(x − q) has x-intercepts p and q.",
        "(x + 1)(x − 5) → −1 and 5",
      ],
      ["Axis of symmetry", "x = −b/(2a), halfway between the x-intercepts.", "x² − 6x → x = 3"],
      ["Growth", "a(1 + r)ᵗ grows by r per step.", "2000(1.15)ᵗ: +15% each step"],
      ["Decay", "a(1 − r)ᵗ shrinks by r per step.", "24000(0.8)ᵗ: −20% each step"],
    ],
    traps: [
      [
        "Reading the sign of h backwards",
        "(x − 3)² puts the vertex at x = 3; (x + 3)² puts it at x = −3.",
      ],
      [
        "Treating the factor as the rate",
        "In 0.8ᵗ the value keeps 80% each step; it loses 20%, not 80%.",
      ],
    ],
    worked: [
      w(
        "Complete the square for the vertex",
        q(
          "f(x) = x² − 6x − 7\nThe graph of y = f(x) in the xy-plane has its vertex at (h, k).",
          "What is the value of k?",
          [
            [
              "−7",
              "This is the y-intercept, f(0). The vertex is where the graph turns, at x = 3, not x = 0.",
            ],
            [
              "3",
              "This is h, the x-coordinate of the vertex. The question asks for k, the y-coordinate.",
            ],
            [
              "−9",
              "This is only the −9 from completing the square; the original −7 must also be included.",
            ],
            [
              "−16",
              "x² − 6x − 7 = (x − 3)² − 9 − 7 = (x − 3)² − 16, so the vertex is (3, −16) and k = −16.",
            ],
          ],
          3,
          "Half of −6 is −3. Add and subtract (−3)² = 9.",
        ),
        [
          ["Complete the square", "x² − 6x + 9 − 9 − 7 = (x − 3)² − 16."],
          ["Read the vertex", "Vertex form a(x − h)² + k gives h = 3 and k = −16."],
          ["Check", "f(3) = 9 − 18 − 7 = −16."],
        ],
        "Complete the square, then read k directly; check by substituting h.",
      ),
      w(
        "Write the growth model",
        q(
          "A colony of 2,000 bacteria grows by 15% every hour.",
          "Which expression gives the number of bacteria after t hours?",
          [
            [
              "2,000(1.15)ᵗ",
              "Growing by 15% means keeping 100% and adding 15%, so each hour multiplies the count by 1.15.",
            ],
            [
              "2,000(0.15)ᵗ",
              "Multiplying by 0.15 keeps only 15% each hour, which would shrink the colony sharply.",
            ],
            [
              "2,000(0.85)ᵗ",
              "Multiplying by 0.85 is a 15% decrease each hour, but the colony is growing.",
            ],
            [
              "2,000 + 1.15t",
              "This adds a fixed amount each hour, a linear model. Percent growth multiplies instead.",
            ],
          ],
          0,
          "What do you multiply by to increase a number by 15%?",
        ),
        [
          ["Identify the starting value", "a = 2,000 when t = 0."],
          ["Turn the percent into a factor", "+15% → 1 + 0.15 = 1.15."],
          ["Write the model", "2,000(1.15)ᵗ multiplies by 1.15 once per hour."],
        ],
        "Percent change each step means an exponential model with factor 1 ± r.",
      ),
    ],
    checks: [
      q(
        "g(x) = −2(x + 1)(x − 5)",
        "For what value of x does g(x) reach its maximum?",
        [
          [
            "−1",
            "This is one of the x-intercepts. The maximum is halfway between the two intercepts.",
          ],
          ["18", "This is the maximum value g(2), not the x-value where the maximum occurs."],
          [
            "2",
            "The x-intercepts are −1 and 5, so the vertex is at x = (−1 + 5)/2 = 2; a < 0 makes it a maximum.",
          ],
          [
            "5",
            "This is the other x-intercept, where g(x) = 0, not where the function is largest.",
          ],
        ],
        2,
        "The vertex sits midway between the zeros.",
      ),
      q(
        "The value of a car, in dollars, t years after it was bought is modeled by V(t) = 24,000(0.8)ᵗ.",
        "By what percent does the car's value decrease each year?",
        [
          ["80%", "The car keeps 80% of its value each year. The decrease is 100% − 80% = 20%."],
          [
            "20%",
            "A factor of 0.8 keeps 80% each year, so the value drops by 20% of the previous year's value.",
          ],
          ["8%", "This misreads 0.8 as 0.08. A factor of 0.8 means 80% is kept and 20% is lost."],
          [
            "0.8%",
            "This treats the factor itself as a percent. The yearly change is 1 − 0.8 = 0.2, or 20%.",
          ],
        ],
        1,
        "If the factor is 0.8, what share is kept, and what share is lost?",
      ),
    ],
    checklist: [
      "Match the form to the feature: vertex, intercepts or growth.",
      "Complete the square when you need the vertex from standard form.",
      "Read a · bᵗ as a percent change of (b − 1) × 100%.",
    ],
  },
  "percent-statistics": {
    target:
      "Handle percent change, chained percents and reverse percents, and judge how changes in data affect mean and median.",
    recognize:
      "A price, population or survey changes by a percent, or a question compares the mean, median or range of a data set.",
    sections: [
      {
        heading: "Percent change uses the original as the base",
        body: "Percent change = (new − original) ÷ original × 100. To increase by r%, multiply by (1 + r/100); to decrease, multiply by (1 − r/100). Chained changes multiply: up 20% then down 20% is 1.2 × 0.8 = 0.96, a 4% overall loss, not zero. To undo a change, divide by the factor instead of reversing the percent: if a sale price after a 25% discount is $54, the original is 54 ÷ 0.75.",
        example:
          "A $40 item rises to $50: (50 − 40) ÷ 40 = 0.25, a 25% increase. Falling back to $40 is (40 − 50) ÷ 50, a 20% decrease.",
      },
      {
        heading: "Percent of what? Track the base",
        body: "Many questions take a percent of a part, not of the whole: 45% of the students who did not choose art. Write each step as a number before going on, and label it. When a table is given, check whether the question means a row total, a column total, or the grand total, because the same count gives different percents with different bases.",
        example:
          "Of 400 students, 30% chose art (120). 45% of the other 280 chose music: 0.45 × 280 = 126.",
      },
      {
        heading: "Mean moves with every value; median resists outliers",
        body: "The mean is the sum divided by the count, so changing any one value by d changes the mean by d ÷ n. The median is the middle value when the data are in order, so changing the largest or smallest value usually leaves it the same. An outlier pulls the mean toward it and barely affects the median. The range (largest − smallest) depends only on the two extremes. Standard deviation measures spread: data bunched near the mean have a smaller one.",
        example:
          "4, 7, 7, 9, 13: mean 8, median 7. Replace 13 with 38: mean (40 + 25) ÷ 5 = 13, median still 7.",
      },
    ],
    method: [
      ["Identify the base", "Find the original amount or the group the percent is taken of."],
      ["Turn percents into factors", "Increase r% → × (1 + r/100); decrease → × (1 − r/100)."],
      ["Multiply or divide", "Chain the factors forward; divide by them to work backward."],
      ["Check the size", "Does the answer make sense compared with the original?"],
    ],
    reference: [
      ["Percent change", "(new − old) ÷ old × 100.", "40 → 50 is +25%"],
      ["Chained change", "Multiply the factors.", "+20% then −20%: 1.2 × 0.8 = 0.96"],
      ["Reverse percent", "Divide by the factor.", "$54 after 25% off: 54 ÷ 0.75 = $72"],
      ["Mean", "Changes by d ÷ n when one value changes by d.", "+25 in 5 values: mean +5"],
      ["Median", "Middle ordered value; resists outliers.", "4, 7, 7, 9, 38 → 7"],
    ],
    traps: [
      [
        "Adding or cancelling percents",
        "+20% then −20% is not 0%. Multiply the factors: 1.2 × 0.8 = 0.96.",
      ],
      [
        "Undoing a discount by adding the percent back",
        "$54 × 1.25 is not the original price. Divide by 0.75 instead.",
      ],
    ],
    worked: [
      w(
        "Chained percents multiply",
        q(
          "The price of a jacket is increased by 20%. Later, the new price is decreased by 20%.",
          "The final price is what percent of the original price?",
          [
            [
              "100%",
              "The two changes do not cancel: the 20% decrease is taken of a larger price than the increase was.",
            ],
            [
              "96%",
              "The factors multiply: 1.20 × 0.80 = 0.96, so the final price is 96% of the original.",
            ],
            [
              "104%",
              "This adds the 4% instead of subtracting it. The final factor 0.96 is below 1, a net loss.",
            ],
            ["80%", "This applies only the decrease and ignores the earlier 20% increase."],
          ],
          1,
          "Write each change as a factor and multiply.",
        ),
        [
          ["Write the factors", "+20% → 1.20; −20% → 0.80."],
          ["Multiply", "1.20 × 0.80 = 0.96."],
          ["Read as a percent", "0.96 = 96% of the original price."],
        ],
        "Successive percent changes multiply; they never simply add.",
      ),
      w(
        "How an outlier moves mean and median",
        q(
          "A data set consists of the values 4, 7, 7, 9 and 13. The value 13 is replaced with 38.",
          "Which statement about the new data set is true?",
          [
            [
              "Both the mean and the median increase by 5.",
              "The median is the middle value, 7, which does not change when the largest value grows.",
            ],
            [
              "The median increases, and the mean is unchanged.",
              "This is backward: the sum grows by 25, so the mean rises, while the middle value stays 7.",
            ],
            [
              "The mean increases by 25, and the median is unchanged.",
              "The sum increases by 25, but the mean spreads that over 5 values: 25 ÷ 5 = 5.",
            ],
            [
              "The mean increases by 5, and the median is unchanged.",
              "The sum rises by 25, so the mean rises by 25 ÷ 5 = 5; the ordered middle value is still 7.",
            ],
          ],
          3,
          "How much does the sum change, and which value is in the middle?",
        ),
        [
          ["Find the change in sum", "38 − 13 = 25."],
          ["Spread it over the count", "The mean rises by 25 ÷ 5 = 5, from 8 to 13."],
          ["Recheck the middle", "4, 7, 7, 9, 38: the median is still 7."],
        ],
        "A change of d in one value moves the mean by d ÷ n; the median depends only on order.",
      ),
    ],
    checks: [
      q(
        "After a 25% discount, a lamp costs $54.",
        "What was the original price of the lamp, in dollars?",
        [
          [
            "67.50",
            "This adds 25% of the sale price. The discount was 25% of the original price, so divide by 0.75.",
          ],
          [
            "40.50",
            "This takes another 25% off the sale price. The original must be larger than $54.",
          ],
          ["72", "The sale price is 75% of the original: 0.75p = 54, so p = 54 ÷ 0.75 = 72."],
          [
            "79",
            "This adds 25 dollars instead of reversing a 25 percent discount on the original price.",
          ],
        ],
        2,
        "The sale price is what percent of the original?",
      ),
      q(
        "In a survey of 400 students, 30% chose art as their favorite class. Of the remaining students, 45% chose music.",
        "How many students chose music?",
        [
          [
            "180",
            "This takes 45% of all 400 students, but the 45% applies only to those who did not choose art.",
          ],
          ["126", "120 chose art, leaving 280. Then 45% of 280 is 0.45 × 280 = 126."],
          ["54", "This takes 45% of the 120 art students instead of the 280 remaining students."],
          [
            "154",
            "This is the number of remaining students who did not choose music: 280 − 126 = 154.",
          ],
        ],
        1,
        "First find how many students did not choose art.",
      ),
    ],
    checklist: [
      "Name the base of every percent before calculating.",
      "Multiply factors for chained changes; divide to work backward.",
      "Outliers move the mean, not usually the median.",
    ],
  },
  circles: {
    target:
      "Find a circle's center and radius from its equation, and use arc, sector and tangent facts with confidence.",
    recognize:
      "An equation has both x² and y² with equal coefficients, or a figure shows a circle with angles, arcs or tangent lines.",
    sections: [
      {
        heading: "The circle equation is the distance formula",
        body: "A circle with center (h, k) and radius r is (x − h)² + (y − k)² = r². Watch the signs: (x + 2)² means h = −2. The right side is r², so take its square root for the radius. If the equation is expanded (x² + y² − 6x + 8y = 11), complete the square in x and in y separately, adding the same numbers to both sides.",
        example:
          "x² + y² + 4x − 2y = 20 → (x + 2)² − 4 + (y − 1)² − 1 = 20 → (x + 2)² + (y − 1)² = 25: center (−2, 1), radius 5.",
      },
      {
        heading: "Arcs and sectors are fractions of the whole circle",
        body: "A central angle of θ degrees cuts off θ/360 of the circle. Arc length = (θ/360) × 2πr, and sector area = (θ/360) × πr². In radians, arc length is simply rθ. Keep circumference (2πr) and area (πr²) separate: they use the radius differently, and mixing them is the most common wrong answer.",
        example:
          "Radius 6, central angle 60°: arc = (1/6)(12π) = 2π; sector area = (1/6)(36π) = 6π.",
      },
      {
        heading: "Tangents and inscribed angles",
        body: "A tangent line touches the circle at one point and is perpendicular to the radius drawn to that point, so a right triangle often appears: radius, tangent segment and the line to the center. An inscribed angle is half the central angle that cuts off the same arc, and an angle inscribed in a semicircle is a right angle.",
        example:
          "Radius 5 and a tangent segment of 12 from the point of tangency: the distance from the center is √(25 + 144) = 13.",
      },
    ],
    method: [
      ["Find center and radius", "Rewrite the equation in (x − h)² + (y − k)² = r² form."],
      ["Mark right angles", "Radius ⟂ tangent; an angle in a semicircle is 90°."],
      ["Use the fraction of the circle", "θ/360 of the circumference or the area."],
      ["Check the units", "Arc length is a length (πr); sector area is an area (π r²)."],
    ],
    reference: [
      ["Equation", "(x − h)² + (y − k)² = r²", "(x + 2)² + (y − 5)² = 100: center (−2, 5), r = 10"],
      ["Arc length", "(θ/360) × 2πr, or rθ in radians", "r = 9, 120° → 6π"],
      ["Sector area", "(θ/360) × πr²", "r = 9, 120° → 27π"],
      ["Tangent", "Tangent ⟂ radius at the point of tangency.", "r = 5, tangent 12 → 13 to center"],
      ["Inscribed angle", "Half the central angle on the same arc.", "Central 80° → inscribed 40°"],
    ],
    traps: [
      ["Using r² as the radius", "In (x − 3)² + (y + 4)² = 36 the radius is 6, not 36."],
      [
        "Flipping the center's signs",
        "(x + 2)² means h = −2. The center coordinates have the opposite signs of the numbers shown.",
      ],
    ],
    worked: [
      w(
        "Complete the square twice",
        q(
          "x² + y² − 6x + 8y = 11\nThe equation above defines a circle in the xy-plane.",
          "What is the radius of the circle?",
          [
            [
              "√11",
              "11 is not r² until the completed squares are balanced: 9 and 16 must be added to both sides.",
            ],
            [
              "36",
              "This is r², the right side after completing the square. The radius is its square root, 6.",
            ],
            [
              "√20",
              "This adds only the 9 from the x-terms. The 16 from completing the square in y is also needed.",
            ],
            ["6", "(x − 3)² + (y + 4)² = 11 + 9 + 16 = 36, so r² = 36 and the radius is 6."],
          ],
          3,
          "Half of −6 is −3; half of 8 is 4. Add 9 and 16 to both sides.",
        ),
        [
          ["Group the terms", "(x² − 6x) + (y² + 8y) = 11."],
          ["Complete both squares", "(x − 3)² + (y + 4)² = 11 + 9 + 16 = 36."],
          ["Take the square root", "r² = 36, so r = 6; the center is (3, −4)."],
        ],
        "Whatever you add inside the squares, add to the right side too.",
      ),
      w(
        "Arc length is a fraction of the circumference",
        q(
          "A circle has a radius of 9. A central angle of the circle measures 120°.",
          "What is the length of the arc cut off by the angle?",
          [
            [
              "6π",
              "120° is 1/3 of 360°, and the circumference is 2π(9) = 18π, so the arc is 18π ÷ 3 = 6π.",
            ],
            [
              "27π",
              "This is the sector's area, (1/3)(81π). The question asks for a length along the circle.",
            ],
            [
              "18π",
              "This is the whole circumference. The 120° angle cuts off only one third of it.",
            ],
            [
              "3π",
              "This uses 9 as the diameter. With radius 9 the circumference is 18π, and one third is 6π.",
            ],
          ],
          0,
          "What fraction of 360° is 120°?",
        ),
        [
          ["Find the fraction", "120/360 = 1/3."],
          ["Find the circumference", "2π × 9 = 18π."],
          ["Take the fraction", "(1/3)(18π) = 6π."],
        ],
        "Arc uses 2πr; sector area uses πr². Choose by what is asked.",
      ),
    ],
    checks: [
      q(
        "A circle in the xy-plane has its center at (−2, 5) and passes through the point (4, −3).",
        "Which equation defines the circle?",
        [
          [
            "(x − 2)² + (y + 5)² = 100",
            "The signs are flipped: this circle's center is (2, −5), not (−2, 5).",
          ],
          [
            "(x + 2)² + (y − 5)² = 10",
            "10 is the radius, but the right side of the equation must be r² = 100.",
          ],
          [
            "(x + 2)² + (y − 5)² = 100",
            "r² = (4 + 2)² + (−3 − 5)² = 36 + 64 = 100, with center (−2, 5) written as (x + 2) and (y − 5).",
          ],
          [
            "(x − 4)² + (y + 3)² = 100",
            "This uses the point on the circle as the center. The center is (−2, 5).",
          ],
        ],
        2,
        "r² is the squared distance from the center to the given point.",
      ),
      q(
        "Point A lies on a circle with center O and radius 5. A line tangent to the circle at A passes through point P, and AP = 12.",
        "What is the length of OP?",
        [
          [
            "17",
            "This adds the two lengths, but O, A and P form a right triangle, not a straight line.",
          ],
          [
            "7",
            "This subtracts the lengths. OP is the hypotenuse of a right triangle, so it is longer than 12.",
          ],
          [
            "√119",
            "This subtracts squares, treating 12 as the hypotenuse. The hypotenuse is OP, opposite the right angle at A.",
          ],
          ["13", "OA is perpendicular to the tangent at A, so OP = √(5² + 12²) = √169 = 13."],
        ],
        3,
        "What angle does a radius make with a tangent at the point where they meet?",
      ),
    ],
    checklist: [
      "Rewrite circle equations in center-radius form before reading them.",
      "Take the square root of r²; flip the signs for the center.",
      "Use θ/360 of 2πr for arcs and of πr² for sectors.",
    ],
  },
};
