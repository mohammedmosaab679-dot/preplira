import type { ExamQuestion } from "./exam-bank";

/**
 * Math wording for realism v14. Each rule restates one problem the way the SAT would, with the same
 * values, steps and answer. Earlier versions are not affected.
 */
type Rule = [RegExp, string | ((...match: string[]) => string)];
const grouped = (n: string) => Number(n).toLocaleString("en-US");
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

export const REWORDED_V14: Rule[] = [
  // Algebra and functions
  [
    /^A function is defined by f\(x\) = (\S+) when x ≤ (\d+) and f\(x\) = (.+?) when x > \d+, where c is a constant\. The graph of f has no breaks\. For what value of x is f\(x\) = (\d+)\?$/,
    "In the xy-plane, the lines y = $1 and y = $3, where c is a constant, intersect at the point with x-coordinate $2. What is the x-coordinate of the point on the line y = $3 that has a y-coordinate of $4?",
  ],
  [/Revenue was (\$[\d,]+)\. How many/, "Altogether, the tickets sold for $1. How many"],
  [
    /^For t ≥ 0, the costs in dollars per unit of two plans are modeled by (.+)\. At what value of t do the costs match\? Round to the nearest tenth\.$/,
    "For t ≥ 0, the costs, in dollars per unit, of two plans are modeled by $1. For what value of t, to the nearest tenth, are the two costs equal?",
  ],
  [
    /^For ([a-zA-Z])\(([a-z])\) = (.+), the domain is (.+)\. What is the difference between the maximum and minimum values of \1 on this interval\?$/,
    "The function $1 is defined by $1($2) = $3 for $4. What is the difference between the maximum and minimum values of $1($2)?",
  ],
  [
    /^For values of x where ([a-zA-Z]) is defined, \1\(x\) = (.+)\. How many real solutions does (.+) have\?$/,
    "The function $1 is defined by $1(x) = $2 for all values of x for which the denominator is not 0. How many distinct real solutions does the equation $3 have?",
  ],
  [
    /What is the value of \(1\/r \+ 1\/s\) multiplied by (\d+)\?/,
    "What is the value of $1(1/r + 1/s)?",
  ],
  [
    / In an equation for circle B, (.+)\. What is k\?$/,
    " An equation of circle B is $1. What is the value of k?",
  ],
  [
    /^The equation C = (.+) gives the cost C in dollars of delivering a package weighing m kilograms\. A second equation expresses the same cost in cents and uses grams for the weight\. What number multiplies the weight in the second equation\?$/,
    "The equation C = $1 gives the cost C, in dollars, of delivering a package that weighs m kilograms. A second equation gives the same cost, in cents, in terms of the package's weight in grams. What is the coefficient of the weight in the second equation?",
  ],
  [
    /^The graph y = (.+) intersects y = (\S+) three times\. What is the distance from the leftmost intersection x-coordinate to the middle one\?$/,
    "In the xy-plane, the graph of y = $1 intersects the line y = $2 at three points. What is the positive difference between the x-coordinates of the leftmost point and the middle point?",
  ],
  [
    /^The lines (.+) and (.+) share no points\./,
    "In the xy-plane, the lines $1 and $2 do not intersect.",
  ],
  [/The two lines have no point in common\./, "The two lines do not intersect."],
  [
    /^A model predicts a signal level of (.+)\. A second sensor reports a level of (.+)\. The models agree at four real values of t\. What is the sum of the distances from the smallest and largest of these values to t = \d+\?$/,
    "At time t, the strength of a signal predicted by one model is $1, and the strength predicted by a second model is $2. The two models predict the same strength at four values of t. What is the positive difference between the greatest and the least of these values?",
  ],
  [
    /^A machine adds (\d+) to a number and then triples the result\. Its output is (\d+)\. What number went into the machine\?$/,
    "When $1 is added to a number and the result is tripled, the final result is $2. What is the number?",
  ],
  [
    /What is the least positive integer number of visits for which the first service costs strictly less\?/,
    "What is the least number of visits for which the first service costs less than the second?",
  ],
  [
    /^A ticket model gives revenue R\(n\) = (.+) dollars when n tickets are sold\. According to the model, for how many positive integer values of n is revenue strictly greater than/,
    "The revenue, in dollars, from selling n tickets is modeled by R(n) = $1. According to the model, for how many positive integer values of n is the revenue greater than",
  ],
  [
    /What is the y-intercept's y-coordinate for line (\w)\?/,
    "What is the y-coordinate of the y-intercept of line $1?",
  ],
  [
    /^The line with equation (.+), where k is a constant, has an x-intercept and a y-intercept whose coordinates have a sum of (\S+); that is, if the intercepts are \(a, 0\) and \(0, b\), then a \+ b = \S+\. What is k\?$/,
    "In the xy-plane, the line with equation $1, where k is a constant, crosses the axes at (a, 0) and (0, b). If a + b = $2, what is the value of k?",
  ],
  [
    /^An exponential curve crosses the y-axis at (\(.+?\)) and contains the point (\(.+?\))\. Its equation can be written as y = p\(q\^x\)\. What is the y-coordinate of the point on the curve where x = (\d+)\?$/,
    "In the xy-plane, the graph of y = p(q^x), where p and q are positive constants, passes through the points $1 and $2. What is the y-coordinate of the point on the graph where x = $3?",
  ],
  [/For what input does (\w) have an output of (\S+)\?/, "For what value of t is $1(t) = $2?"],
  [
    /^A line with x-intercept (\(.+?\)) passes through the midpoint/,
    "A line in the xy-plane passes through $1 and through the midpoint",
  ],
  [
    /^A café bought tables for (\$\d+) each and four chairs for every table at (\$\d+) per chair, spending (\$[\d,]+)\./,
    "A café bought tables that cost $1 each and chairs that cost $2 each, spending $3 in all. It bought four chairs for each table.",
  ],
  [
    /^For some values of the constant k, the graph of (.+) in the xy-plane lies entirely above the x-axis\. For how many integer values of k is this true\?$/,
    "In the xy-plane, the graph of $1, where k is a constant, lies entirely above the x-axis. How many integer values of k are possible?",
  ],
  [
    /^The values of two exponential expressions differ as shown: (.+)\. For the value of x that satisfies this equation, what is the value of (.+)\?$/,
    "If $1, what is the value of $2?",
  ],
  [
    /^An increasing linear function f is applied twice, so that the output of f becomes its next input\. If (.+), what is the value of (.+)\?$/,
    "An increasing linear function f satisfies $1. What is the value of $2?",
  ],
  [
    /^In the xy-plane, the graph of (.+) is a closed figure with four straight sides and corners on the axes\. What is the area of the region enclosed by the figure\?$/,
    "In the xy-plane, what is the area of the region enclosed by the graph of $1?",
  ],
  [
    /There are two values of x for which the output of f is equal to its input\./,
    "There are two values of x for which f(x) = x.",
  ],
  [
    /^A pattern of numbers begins with a first number and increases by the same amount from each number to the next\. (.+) in the pattern\?$/,
    "In a list of numbers, each number after the first is greater than the number before it by the same amount. $1 in the list?",
  ],
  [
    /^Each row of a theater after the first has the same number of seats more than the row in front of it\. (.+) How many more seats does each row have than the row in front of it\?$/,
    "Each row of a theater after the first has k more seats than the row in front of it, where k is a constant. $1 What is the value of k?",
  ],
  [
    /At what x-coordinate does the final line cross the x-axis\?/,
    "What is the x-coordinate of the x-intercept of the resulting line?",
  ],
  // Word problems
  [
    /The quotes match for (\d+) participants\. For how many participants will the second workshop cost exactly/,
    "The two workshops charge the same total for $1 participants. For how many participants will the second workshop charge exactly",
  ],
  [
    /A fixed booking fee of (\$\d+) is included in the budget of (\$[\d,]+)\./,
    "The school has a budget of $2, which must also cover a booking fee of $1.",
  ],
  [
    /At that unit price, how many dollars does a (\d+)-liter container cost\?/,
    "At the same price per liter, what is the cost, in dollars, of a $1-liter container?",
  ],
  [
    /^A town increased its daily shuttle capacity by (\d+%)\. Capacity then rose by (\d+%) of the new amount\. Before both increases the capacity was (\d+) seats per hour\. After both increases, how many seats per hour can the shuttle system carry, rounded to the nearest whole number\?$/,
    "A town's shuttle system could carry $3 passengers per hour. Its capacity was increased by $1, and the new capacity was later increased by $2. After both increases, how many passengers per hour could the system carry, to the nearest whole number?",
  ],
  [
    /The final ratio of concentrate to total volume is (\d+):(\d+)\./,
    (_, a, b) => {
      const k = gcd(Number(a), Number(b));
      return `The final ratio of concentrate to total volume is ${Number(a) / k} to ${Number(b) / k}.`;
    },
  ],
  [
    /after its bounce number ([1-6])[?]/,
    (_, n) =>
      `after its ${["", "first", "second", "third", "fourth", "fifth", "sixth"][Number(n)]} bounce?`,
  ],
  [
    /Next month only the per-sample fee rises (\d+%)\./,
    "Next month, the fee per sample will increase by $1, and the fixed charge will not change.",
  ],
  [/Some well-mixed paint is poured away\./, "Some of this paint is poured away."],
  [
    /The statue is moved to a platform half as tall as the statue itself\. With the sun unchanged, how long is the new shadow, in meters\?/,
    "If the statue stood instead on a platform half as tall as the statue, how long, in meters, would its shadow and the platform's shadow be together at that time?",
  ],
  [
    /A sheet (\d) tenths of a millimeter thick is folded (\d+) times\. How many tenths of a millimeter thick is the folded sheet\?/,
    "A sheet 0.$1 millimeter thick is folded $2 times. What is the thickness, in tenths of a millimeter, of the folded sheet?",
  ],
  [/at 1 kilometers per hour/, "at 1 kilometer per hour"],
  [
    /What is the least whole number of attendees needed for revenue minus these costs to exceed (\$[\d,]+)\?/,
    "What is the least number of attendees for which the profit, which is the revenue minus these costs, is greater than $1?",
  ],
  // Data
  [
    /^In year 0, (the (?:number|value|population|amount|price).*?) was (\$?)([\d,]+)\. It (increases|decreases) by (\d+%) each year\. Which function gives the value t years after year 0\?$/,
    (_, what, sign, n, way, rate) =>
      `In year 0, ${what} was ${sign}${grouped(n.replace(/,/g, ""))}. This quantity ${way} by ${rate} each year. Which function gives the quantity t years after year 0?`,
  ],
  [
    /For the data point whose (hours of practice|age|daily high temperature|distance) is (\d+), the actual/,
    (_, x, n) =>
      `For the data point that represents ${
        x === "hours of practice"
          ? `${n} hours of practice`
          : x === "age"
            ? `an age of ${n} years`
            : x === "distance"
              ? `a distance of ${n} miles`
              : `a daily high temperature of ${n}°F`
      }, the actual`,
  ],
  [
    /what is the predicted (height|delivery time|score|number of drinks sold) when the (age|distance) is (\d+)\?/,
    (_, y, x, n) =>
      `what is the predicted ${y} when the ${x} is ${n} ${x === "age" ? "years" : "miles"}?`,
  ],
  [
    /What fraction of all the (\w+)s in the study are in the (.+) row and the (.+) column\?/,
    (_, who, row, column) => {
      const did = column[0]!.toLowerCase() + column.slice(1);
      const plural = did
        .replace(/^walks/, "walk")
        .replace(/^does not walk$/, "do not walk to school");
      return /Fertilizer/.test(row)
        ? `What fraction of all the ${who}s in the study were given ${row[0]!.toLowerCase()}${row.slice(1)} and ${plural}?`
        : /grade/.test(row)
          ? `What fraction of all the ${who}s in the study are in ${row} and ${plural}?`
          : `What fraction of all the ${who}s in the study are ${row[0]!.toLowerCase()}${row.slice(1)} who ${plural}?`;
    },
  ],
  [
    /^A data set contains (\d+) copies of (\S+), (\d+) copies of (\S+), and (\d+) copies of (\S+)\. The greatest (\d+) values are replaced by copies of (\S+)\. How much does the median decrease\?$/,
    "In a data set, the value $2 appears $1 times, the value $4 appears $3 times, and the value $6 appears $5 times. Each of the $7 greatest values is then replaced by $8. By how much does the median decrease?",
  ],
  [
    /^A box has (\d+) red and (\d+) green tiles\. After (\d+) red tiles are added, the probability of drawing green is p\. If all those extra red tiles are replaced with green ones, the probability becomes q\. What is the value of \(q − p\)\(.+\)\?$/,
    (_, red, green, more) =>
      `A box contains ${red} red tiles and ${green} green tiles. If ${more} red tiles are added, the probability that a tile chosen at random is green is p. If ${more} green tiles are added instead, this probability is q. If q − p = n/${Number(red) + Number(green) + Number(more)}, what is the value of n?`,
  ],
  [
    /The line is shifted vertically, keeping its slope, until the two signed prediction errors have sum zero\. What is its new y-intercept\?/,
    "The line is translated vertically so that the sum of the two differences between actual mass and predicted mass is 0. What is the y-coordinate of the y-intercept of the resulting line?",
  ],
  [
    /To restore the original combined sales total, by what percent would second-year South sales need to change if second-year North sales stayed fixed\?/,
    "If North's sales stay at their second-year amount, by what percent must South's second-year sales change for the combined sales to equal the original total?",
  ],
  [
    /By what percent has food's share of the total budget increased relative to its original share\?/,
    "The percent of the total budget spent on food is what percent greater than it was originally?",
  ],
  // Geometry
  [
    /the right angle is at C\. The hypotenuse AB is (\d+) units\. The sine of angle A is (\S+)\. A rectangle has the same area as the triangle and has width (\d+)\. What is its length to the nearest tenth\?/,
    "angle C is a right angle, the length of hypotenuse AB is $1 units, and sin A = $2. A rectangle with a width of $3 units has the same area as the triangle. What is the length of the rectangle, to the nearest tenth of a unit?",
  ],
  [
    /The smaller radius is (\d+) units less than the larger radius\. Two rays from the center form a (\S+) angle\. Between the circles and inside that angle, the shaded region has area A\. What is 2A\/π, rounded to the nearest tenth\?/,
    "The radius of the smaller circle is $1 units less than the radius of the larger circle. Two rays from the center form a $2 angle, and the region between the circles that lies inside this angle has area A. What is the value of 2A/π, to the nearest tenth?",
  ],
  [
    /^Two solid models are geometrically similar\. The smaller (.+) What is its surface area\?$/,
    "Two solid models are similar. The smaller $1 What is the surface area, in square centimeters, of the larger model?",
  ],
  [
    /^Two spheres touch externally at P\. A and B are the endpoints of the two diameters that go through P, with P between A and B\./,
    "Two spheres, neither inside the other, touch at point P. One diameter of each sphere has P as an endpoint, and the other endpoints of these diameters are A and B.",
  ],
  [
    /A second line is parallel to the chord and twice as far from the center\. How many points does the line share with the circle\?/,
    "A line parallel to the chord is twice as far from the center as the chord is. At how many points does this line intersect the circle?",
  ],
  [
    /^A circle is given by (.+)\. The tangent at (\(.+?\)) meets the x-axis at \(p, 0\)\./,
    "A circle in the xy-plane has equation $1. The line tangent to the circle at $2 crosses the x-axis at (p, 0).",
  ],
  [
    /The sides from the right-angle vertex meet the circle (\d+) units from that vertex\. On the hypotenuse, the two lengths from the point of tangency to the endpoints are (\d+) and (\d+)\. What is the triangle’s perimeter\?/,
    "Each leg touches the circle $1 units from the vertex of the right angle. The point where the hypotenuse touches the circle divides the hypotenuse into segments of lengths $2 and $3. What is the perimeter of the triangle?",
  ],
  [
    /Its width increases by (\d+) and its length decreases by (\d+)\. How many square centimeters greater is the new area\?/,
    "Its width is increased by $1 centimeters, and its length is decreased by $2 centimeters. By how many square centimeters does its area increase?",
  ],
  [
    /^A right circular cone is cut by a plane parallel to its base\. The remaining solid is (\d+) inches high, with a top radius of (\d+) inches and a base radius of (\d+) inches\. If the remaining solid has volume V cubic inches, what is 3V\/π\?/,
    "The top of a right circular cone is cut off by a plane parallel to its base. The solid that remains has a height of $1 inches, and the radii of its top and its base are $2 inches and $3 inches. If the volume of this solid is V cubic inches, what is the value of 3V/π?",
  ],
  [
    /What is the difference between their hypotenuse lengths, taking the absolute value\?/,
    "What is the positive difference between the lengths of the two hypotenuses?",
  ],
];

/** Asked as "What is k?" in the older problems; the SAT asks for a value. */
const EXPRESSION = String.raw`(?=[^?]*[a-zθ(|])(?:[a-z]|[a-z]?[a-z]\([^?]*\)|[\d(|√]?[^?]*[+−/^²³|(][^?]*|\d+[a-z])`;
const ASK = new RegExp(String.raw`\b([Ww]hat is) (${EXPRESSION})\?(?=$| [(])`);

function tidy(text: string) {
  return (
    text
      .replace(/√\(x \+ 0\)/g, "√x")
      .replace(/\(([xy]) [−-] 0\)²/g, "$1²")
      .replace(
        /\b1 (liter|meter|centimeter|kilometer|inche|hour|day|week|month|year|minute)s\b/g,
        (_, unit) => `1 ${unit === "inche" ? "inch" : unit}`,
      )
      .replace(/(\d{4,6})(?=π)/g, (n) => grouped(n))
      // Lists of values end in "and".
      .replace(
        /((?:(?<![\d(.])[−-]?\d+(?:\.\d+)?, ){2,})([−-]?\d+(?:\.\d+)?)(?=[.?](?!\d)|$)/g,
        "$1and $2",
      )
      .replace(/\$(\d{4,6})(?![\d,])/g, (_, n) => `$${grouped(n)}`)
      .replace(
        /\b(product|sum|Of) (of [^.?]* is |the )(\d{4,6})(?=[ .?])/g,
        (_, a, b, n) => `${a} ${b}${grouped(n)}`,
      )
  );
}

export function mathWordingV14(q: ExamQuestion): ExamQuestion {
  let prompt = q.prompt;
  for (const [from, to] of REWORDED_V14)
    prompt =
      typeof to === "string" ? prompt.replace(from, to) : prompt.replace(from, (...m) => to(...m));
  prompt = prompt.replace(ASK, (all, ask: string, what: string) =>
    /[A-Za-z]{3,}/.test(what) || /^[a-z]{2,}$/.test(what) ? all : `${ask} the value of ${what}?`,
  );
  return { ...q, prompt: tidy(prompt) };
}

/** True when the correct choice is the only fraction, or the only whole number, among the choices. */
export function answerStandsOut(q: ExamQuestion) {
  if (q.input !== "choice" || q.choiceFigures || q.choices.length !== 4) return false;
  if (!q.choices.every((c) => /^[−-]?\d+(?:[/.]\d+)?$/.test(c.trim()))) return false;
  const whole = (c: string) => !/[/.]/.test(c);
  const answer = whole(q.choices[Number(q.answer)]!);
  return q.choices.filter((c) => whole(c) === answer).length === 1;
}
