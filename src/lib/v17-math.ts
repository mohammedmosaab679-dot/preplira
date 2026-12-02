import { F, Q, type CheckedDraft } from "./v11-kit";
import type { FamilyRandom, ShapeFamily } from "./sat-style-math-families";
import { v13Wrong } from "./v13-math-context";

/**
 * Realism v17: longer Math problems that combine two or three facts, as the harder SAT questions do.
 * A version that fails its own check is thrown out.
 */
const G = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({
  ...F(id, domain, level, (r) => {
    const draft = make(r);
    if (!draft.ok) throw new Error(`v17-${id} failed its check`);
    return draft;
  }),
  id: `v17-${id}`,
});
const W = v13Wrong;
const grouped = (n: number) => n.toLocaleString("en-US");

export const V17_MATH: ShapeFamily[] = [
  // ---------- Algebra ----------
  G("phone-plans", 0, "a", (r) => {
    const x = r.int(3, 6),
      y = x + r.int(3, 6),
      p = r.int(6, 10),
      q = p - r.int(2, 4),
      a = 5 * r.int(5, 8),
      g = y + r.int(2, 8);
    const b = a + p * (g - x) - q * (g - y);
    return Q(
      `Plan A for a phone costs $${a} per month, includes ${x} gigabytes of data, and charges $${p} for each additional gigabyte. Plan B costs $${b} per month, includes ${y} gigabytes, and charges $${q} for each additional gigabyte. For a month in which more than ${y} gigabytes are used, for what number of gigabytes do the two plans cost the same?`,
      g,
      W(g, [g - x, y + 1, g + 2]),
      `For g > ${y}, plan A costs ${a} + ${p}(g − ${x}) = ${p}g − ${p * x - a} and plan B costs ${b} + ${q}(g − ${y}) = ${q}g + ${b - q * y}. Setting these equal gives ${p - q}g = ${b - a + p * x - q * y}, so g = ${g}.`,
      b > a && (b - a + p * x - q * y) / (p - q) === g,
    );
  }),
  G("tank-two-stages", 0, "a", (r) => {
    const inflow = 5 * r.int(4, 8),
      outflow = 5 * r.int(1, inflow / 5 - 1),
      first = r.int(6, 12),
      start = 50 * r.int(1, 6),
      more = r.int(5, 15);
    const full = start + inflow * first + (inflow - outflow) * more;
    return Q(
      `A water tank holds ${start} liters when a pump begins adding ${inflow} liters per minute. After ${first} minutes, a drain is also opened, and it removes ${outflow} liters per minute while the pump keeps running. The tank is full when it holds ${grouped(full)} liters. How many minutes after the pump begins does the tank become full?`,
      first + more,
      W(first + more, [more, Math.round((full - start) / inflow), first + more + 2]),
      `After ${first} minutes the tank holds ${start} + ${inflow}(${first}) = ${start + inflow * first} liters. Then it gains ${inflow} − ${outflow} = ${inflow - outflow} liters per minute. It still needs ${full} − ${start + inflow * first} = ${full - start - inflow * first} liters, which takes ${full - start - inflow * first}/${inflow - outflow} = ${more} minutes. The total is ${first} + ${more} = ${first + more} minutes.`,
      outflow < inflow && Math.round((full - start) / inflow) !== first + more,
    );
  }),
  G("tiered-commission", 0, "a", (r) => {
    const base = 100 * r.int(4, 9),
      cut = 1000 * r.int(5, 10),
      low = r.pick([4, 5, 6] as const),
      high = low + r.pick([2, 4] as const),
      over = 500 * r.int(2, 12);
    const sales = cut + over,
      pay = base + (low * cut) / 100 + (high * over) / 100;
    return Q(
      `A salesperson earns $${base} each week plus a commission of ${low}% on the first $${grouped(cut)} of weekly sales and ${high}% on any sales above $${grouped(cut)}. In one week, the salesperson earned $${grouped(pay)} in total. What were the salesperson's sales, in dollars, that week?`,
      sales,
      W(sales, [over, sales - 500, sales + 500]),
      `The commission was ${pay} − ${base} = ${pay - base}. The first $${cut} earned 0.0${low}(${cut}) = ${(low * cut) / 100}, so ${pay - base} − ${(low * cut) / 100} = ${pay - base - (low * cut) / 100} came from sales above $${cut}. Then ${high / 100}s = ${pay - base - (low * cut) / 100} gives s = ${over}, so total sales were ${cut} + ${over} = ${sales}.`,
      Number.isInteger(pay),
    );
  }),
  G("three-ticket-types", 0, "a", (r) => {
    const c = r.int(10, 30),
      s = c + r.int(4, 12),
      a = r.int(40, 80),
      pa = r.int(14, 20),
      pc = r.int(6, 9),
      ps = pc + r.int(2, 4);
    const total = a + c + s,
      revenue = a * pa + c * pc + s * ps;
    return Q(
      `A museum sold ${total} tickets in one day: adult tickets for $${pa} each, child tickets for $${pc} each, and senior tickets for $${ps} each. It sold ${s - c} more senior tickets than child tickets, and the tickets brought in $${grouped(revenue)} in all. How many adult tickets did the museum sell?`,
      a,
      W(a, [c, s, total - s]),
      `With c child tickets, there were c + ${s - c} senior tickets and ${total} − c − (c + ${s - c}) = ${total - (s - c)} − 2c adult tickets. Then ${pa}(${total - (s - c)} − 2c) + ${pc}c + ${ps}(c + ${s - c}) = ${revenue}, so ${2 * pa - pc - ps}c = ${pa * (total - (s - c)) + ps * (s - c) - revenue}, which gives c = ${c}. The number of adult tickets is ${total} − ${c} − ${s} = ${a}.`,
      2 * pa - pc - ps > 0 &&
        (pa * (total - (s - c)) + ps * (s - c) - revenue) / (2 * pa - pc - ps) === c,
    );
  }),
  // ---------- Advanced Math ----------
  G("linear-versus-doubling", 1, "a", (r) => {
    const start = 100 * r.int(20, 60),
      add = 50 * r.int(4, 16),
      seed = 25 * r.int(2, 8);
    let n = 1;
    while (seed * 2 ** n <= start + add * n) n++;
    return Q(
      `A website had ${grouped(start)} members when it began adding ${add} members each month. On the same day, a second website launched with ${seed} members, and its membership doubles each month. After how many whole months will the second website first have more members than the first?`,
      n,
      W(n, [n - 1, n + 1, n + 2]),
      `After m months the first site has ${start} + ${add}m members and the second has ${seed}(2)^m. At m = ${n - 1}, ${seed}(2)^${n - 1} = ${seed * 2 ** (n - 1)}, which is not more than ${start} + ${add}(${n - 1}) = ${start + add * (n - 1)}. At m = ${n}, ${seed}(2)^${n} = ${seed * 2 ** n} > ${start + add * n}, so ${n} months is the first time.`,
      n >= 4 && n <= 9 && seed * 2 ** (n - 1) <= start + add * (n - 1),
    );
  }),
  G("fixed-fence", 1, "a", (r) => {
    const w = r.int(6, 15),
      l = w + r.int(3, 12);
    return Q(
      `A rectangular garden is enclosed by ${2 * (l + w)} feet of fencing, and the area of the garden is ${l * w} square feet. A path is then built along the full length of each of the two longer sides. What is the total length of the path, in feet?`,
      2 * l,
      W(2 * l, [2 * w, l + w, l]),
      `2(l + w) = ${2 * (l + w)} gives l + w = ${l + w}, and lw = ${l * w}. Then l(${l + w} − l) = ${l * w}, so l² − ${l + w}l + ${l * w} = 0 and (l − ${w})(l − ${l}) = 0. The longer side is ${l} feet, so the path is 2(${l}) = ${2 * l} feet.`,
      l !== w,
    );
  }),
  G("launch-height", 1, "a", (r) => {
    const c = r.int(2, 4),
      H = 16 * c * c + 4 * r.int(2, 12),
      h0 = H - 16 * c * c;
    return Q(
      `A ball is thrown upward from the roof of a building. Its height, in feet, t seconds after it is thrown is modeled by a quadratic function h. The ball reaches its greatest height, ${H} feet, ${c} seconds after it is thrown, and the coefficient of t² in h(t) is −16. From what height, in feet, was the ball thrown?`,
      h0,
      W(h0, [H, 16 * c * c, H - 16 * c]),
      `The vertex is (${c}, ${H}), so in vertex form h(t) = −16(t − ${c})² + ${H}. Then h(0) = −16(0 − ${c})² + ${H} = −${16 * c * c} + ${H} = ${h0}.`,
      h0 > 0,
    );
  }),
  // ---------- Problem-Solving and Data Analysis ----------
  G("two-groups-percent", 2, "a", (r) => {
    const [a, b] = r.pick([
      [200, 300],
      [300, 200],
      [400, 100],
      [150, 350],
      [250, 250],
    ] as const);
    const pa = 5 * r.int(10, 18),
      pb = 5 * r.int(3, 9),
      total = (a * pa + b * pb) / (a + b);
    return Q(
      `In a survey, ${a} students and ${b} teachers were asked whether the school day should start later. Of the students, ${pa}% said yes, and of the teachers, ${pb}% said yes. What percent of all the people surveyed said yes?`,
      total,
      W(total, [(pa + pb) / 2 === total ? total + 5 : (pa + pb) / 2, pa, total + 3]),
      `Students: 0.${pa}(${a}) = ${(a * pa) / 100}. Teachers: 0.${pb < 10 ? `0${pb}` : pb}(${b}) = ${(b * pb) / 100}. Together ${(a * pa) / 100} + ${(b * pb) / 100} = ${(a * pa + b * pb) / 100} of ${a + b} people said yes, so the percent is ${(a * pa + b * pb) / 100}/${a + b} = ${total}%.`,
      Number.isInteger(total) && a !== b,
    );
  }),
  G("removed-value", 2, "a", (r) => {
    const n = r.int(8, 14),
      m = r.int(60, 85),
      d = r.int(2, 4),
      m2 = m + d,
      removed = m - (n - 1) * d;
    const total = n * m;
    return Q(
      `A teacher recorded the scores of the ${n} students in a seminar. The mean of the ${n} scores is ${m}. One student, who had the lowest score, later moved to another seminar, and the mean of the remaining scores is ${m2}. What is the score of the student who moved?`,
      removed,
      W(removed, [m, removed + 5, removed - 5]),
      `The ${n} scores total ${n}(${m}) = ${total}. The other ${n - 1} total ${n - 1}(${m2}) = ${total - removed}. So the score that was removed is ${total} − ${total - removed} = ${removed}.`,
      removed >= 15 && removed < m2 && (total - removed) / (n - 1) === m2,
    );
  }),
  // ---------- Geometry and Trigonometry ----------
  G("cups-into-tank", 3, "a", (r) => {
    const rc = r.pick([2, 3, 4] as const),
      hc = 3 * r.int(2, 4),
      k = r.int(2, 4),
      R = rc * k,
      H = r.int(4, 10);
    const cups = (3 * R * R * H) / (rc * rc * hc);
    return Q(
      `A cup shaped like a right circular cone has a radius of ${rc} inches and a height of ${hc} inches. It is used to fill a container shaped like a right circular cylinder with a radius of ${R} inches and a height of ${H} inches. How many full cups of water are needed to fill the container completely?`,
      cups,
      W(cups, [cups / 3, k * H, cups * 3]),
      `The cup holds (1/3)π(${rc})²(${hc}) = ${(rc * rc * hc) / 3}π cubic inches. The container holds π(${R})²(${H}) = ${R * R * H}π cubic inches. So the number of cups is ${R * R * H}π/${(rc * rc * hc) / 3}π = ${cups}.`,
      Number.isInteger(cups),
    );
  }),
  G("chord-sixty", 3, "a", (r) => {
    const c = r.int(4, 15);
    return Q(
      `In a circle, a chord of length ${c} centimeters is drawn so that the central angle it subtends measures 60°. The circumference of the circle is kπ centimeters. What is the value of k?`,
      2 * c,
      W(2 * c, [c, c * c, 4 * c]),
      `The two radii to the ends of the chord are equal, so the base angles of that triangle are (180° − 60°)/2 = 60°. Then the triangle is equilateral, so the radius = ${c}. The circumference = 2π(${c}) = ${2 * c}π, so k = ${2 * c}.`,
      c !== 2 && c !== 4,
    );
  }),
];
