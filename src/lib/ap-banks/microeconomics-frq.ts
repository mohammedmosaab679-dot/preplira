import type { ApBank, ApFrqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Microeconomics free response: five long questions (10 points) and ten short questions
 * (5 points), all seeded so the numbers, firms and goods change from test to test. Command verbs
 * follow the CED ("Identify", "Calculate", "Explain", "Draw a correctly labeled graph ..."). Graphs
 * are described in words and each scoring point names the labeled elements the grader looks for.
 */

const group = (s: string) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
function num(x: number, d = 2): string {
  const v = Number(x.toFixed(d));
  const [i, f] = String(Math.abs(v)).split(".");
  return (v < 0 ? "−" : "") + group(i!) + (f ? "." + f : "");
}
function usd(x: number): string {
  const v = Math.round(x * 100) / 100;
  const a = Math.abs(v);
  const s = Number.isInteger(a) ? String(a) : a.toFixed(2);
  const [i, f] = s.split(".");
  return (v < 0 ? "−" : "") + "$" + group(i!) + (f ? "." + f : "");
}
const co = (k: number) => (k === 1 ? "" : String(k));

const SK_MODEL = "Graph and model analysis";
const SK_CALC = "Quantitative analysis";
const SK_CONCEPT = "Concept application";
const ORD = ["first", "second", "third", "fourth", "fifth", "sixth"];

const GOODS = [
  "wool scarves", "ceramic mugs", "bicycle helmets", "spiral notebooks", "scented candles",
  "phone chargers", "garden hoses", "skateboards", "umbrellas", "desk lamps", "backpacks",
  "bookshelves", "yoga mats", "picture frames", "soccer balls", "kitchen timers",
];
const FIRM_A = ["Harbor", "Summit", "Willow", "Cobalt", "Juniper", "Meridian", "Granite", "Lantern"];
const FIRM_B = ["Bakery", "Cycles", "Printing", "Candle Works", "Textiles", "Pottery", "Brewing", "Tools"];
const firmName = (r: ApRandom) => `${r.pick(FIRM_A)} ${r.pick(FIRM_B)}`;

function market(r: ApRandom) {
  const b = r.pick([1, 2, 3]);
  const d = r.pick([1, 2, 3]);
  const Q = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
  const c = r.pick([2, 4, 6, 8, 10]);
  return { a: c + (b + d) * Q, b, c, d, Q, P: c + d * Q };
}
const demandText = (m: { a: number; b: number }) => `P = ${m.a} − ${co(m.b)}Q`;
const supplyText = (m: { c: number; d: number }) => `P = ${m.c} + ${co(m.d)}Q`;

const stim = (id: string, title: string, paragraphs: string[], table?: TrackPassage["table"]): TrackPassage => ({
  id,
  title,
  paragraphs,
  ...(table ? { table } : {}),
});

// ======================================================================= LONG QUESTIONS

// ---------------------------------------------------------------- perfectly competitive firm
const competitiveFirm: ApFrqTemplate = {
  id: "micf-competitive-firm",
  skill: SK_MODEL,
  make: (r) => {
    const name = firmName(r);
    const good = r.pick(GOODS);
    const P = r.pick([12, 15, 18, 20, 24, 30]);
    const q = r.pick([40, 50, 60, 80, 100]);
    const u = q / 5;
    const profitable = r.int(0, 1) === 0;
    const d = r.pick([2, 3, 4]);
    const afc = r.pick([3, 4, 5]);
    const A = profitable ? P - d : P + d;
    const V = A - afc;
    if (V >= P) throw new Error("range");
    const F = afc * q;
    const delta = r.pick([200, 300, 400, 600]);
    const amount = Math.abs(P - A) * q;
    const word = profitable ? "economic profit" : "economic loss";
    const rows = [-2, -1, 0, 1, 2].map((k, i) => [String(q + k * u), usd([P - 6, P - 3, P, P + 3, P + 7][i]!)]);
    const newProfit = (P - A) * q - delta;
    return {
      skill: SK_MODEL,
      title: `${name}, a price-taking producer of ${good}`,
      stimulus: stim(
        `micf-comp-${P}-${q}-${A}`,
        `${name}'s costs`,
        [
          `${name} is one of many identical firms in the perfectly competitive market for ${good}. The market price is ${usd(P)} per unit. At the output where the firm is maximizing profit, its average total cost is ${usd(A)} and its average variable cost is ${usd(V)}.`,
        ],
        { caption: "Marginal cost at selected outputs", headers: ["Output (units)", "Marginal cost"], rows },
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Using the table, identify ${name}'s profit-maximizing quantity and explain your answer.`,
          guide: [`1 point: identifies ${q} units AND explains that a price taker maximizes profit where marginal revenue (equal to the price ${usd(P)}) equals marginal cost.`],
          sample: `${name} should produce ${q} units. Because it is a price taker, its marginal revenue equals the price of ${usd(P)}, and marginal cost equals ${usd(P)} at ${q} units, which is where profit is greatest.`,
        },
        {
          label: "(b)",
          prompt: `Calculate ${name}'s total revenue, its total cost, and its economic ${profitable ? "profit" : "profit or loss"} at the output from part (a). Show your work.`,
          guide: [
            `1 point: total revenue = ${usd(P)} × ${q} = ${usd(P * q)} AND total cost = ${usd(A)} × ${q} = ${usd(A * q)}.`,
            `1 point: economic ${profitable ? "profit" : "loss"} = ${usd(P * q)} − ${usd(A * q)} = ${usd(amount)}${profitable ? "" : " (a loss)"}.`,
          ],
          sample: `Total revenue is ${usd(P)} × ${q} = ${usd(P * q)}. Total cost is ${usd(A)} × ${q} = ${usd(A * q)}. Economic ${profitable ? "profit" : "loss"} is the difference, ${usd(amount)}.`,
        },
        {
          label: "(c)",
          prompt: `Draw a correctly labeled graph of ${name} showing its average total cost curve, marginal cost curve, and the market price. On the graph, show the profit-maximizing quantity and shade the area that represents the ${word}.`,
          guide: [
            "1 point: axes labeled (price or cost in dollars on the vertical axis, quantity on the horizontal axis) with an upward-sloping marginal cost curve that crosses the U-shaped average total cost curve at its minimum.",
            `1 point: a horizontal line at ${usd(P)} labeled as price, marginal revenue, and demand for the firm, with the profit-maximizing quantity ${q} marked where it meets the marginal cost curve.`,
            `1 point: a rectangle with height equal to the gap between ${usd(P)} and the average total cost of ${usd(A)} at ${q} units, shaded and labeled as ${profitable ? "economic profit" : "economic loss"}.`,
          ],
          sample: `The graph has dollars on the vertical axis and quantity on the horizontal axis, with an upward-sloping MC curve cutting a U-shaped ATC curve at its lowest point. A horizontal line at ${usd(P)} is labeled P = MR = d, and it meets MC at ${q} units. At ${q} units ATC is ${usd(A)}, so I shade the rectangle between ${usd(P)} and ${usd(A)} out to ${q} units and label it ${word}.`,
        },
        {
          label: "(d)",
          prompt: `Assume that all firms in the market have the same costs as ${name} and the market is in the situation described above. Explain what will happen to the number of firms and to the market price in the long run.`,
          guide: [
            `1 point: ${profitable ? "firms enter" : "firms exit"} the market because firms are earning an ${word}.`,
            `1 point: market supply ${profitable ? "increases, so the price falls" : "decreases, so the price rises"} until price equals the minimum average total cost and firms earn zero economic profit.`,
          ],
          sample: `Because firms ${profitable ? "earn an economic profit" : "suffer an economic loss"}, new firms ${profitable ? "enter" : "leave"}. Market supply ${profitable ? "increases and the price falls" : "decreases and the price rises"} until the price equals minimum average total cost, where economic profit is zero.`,
        },
        {
          label: "(e)",
          prompt: `Suppose ${name}'s fixed cost rises by ${usd(delta)} while its marginal cost and the price stay the same. Explain how its profit-maximizing output changes, and calculate its new economic ${profitable ? "profit" : "result"}.`,
          guide: [
            `1 point: the output stays at ${q} units because fixed cost does not change marginal cost.`,
            `1 point: new economic ${newProfit >= 0 ? "profit" : "loss"} = ${usd(Math.abs((P - A) * q))} ${profitable ? "−" : "+"} ${usd(delta)} = ${usd(Math.abs(newProfit))}${newProfit < 0 ? " (a loss)" : ""}.`,
          ],
          sample: `Output does not change, because marginal cost is the same and the firm still equates it to ${usd(P)}. The higher fixed cost lowers profit by ${usd(delta)}, so the firm's ${newProfit >= 0 ? "profit" : "loss"} is ${usd(Math.abs(newProfit))}.`,
        },
      ],
    };
  },
};

// ---------------------------------------------------------------- monopoly
const monopoly: ApFrqTemplate = {
  id: "micf-monopoly",
  skill: SK_MODEL,
  make: (r) => {
    const b = r.pick([1, 2, 3, 4]);
    const q = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
    const c = r.pick([4, 6, 8, 10, 12, 16]);
    const a = c + 2 * b * q;
    const price = c + b * q;
    const F = r.pick([20, 40, 60, 100, 150]);
    const profit = b * q * q - F;
    if (profit <= 0) throw new Error("loss");
    const dwl = (b * q * q) / 2;
    if (!Number.isInteger(dwl)) throw new Error("clean");
    const name = firmName(r);
    const product = r.pick(["a patented water filter", "the only ferry service on an island", "a licensed regional rail line", "a specialty software package", "a lone local cement plant"]);
    return {
      skill: SK_MODEL,
      title: `${name}: a single-price monopolist`,
      stimulus: stim(
        `micf-mono-${a}-${b}-${c}-${F}`,
        `Demand and cost for ${name}`,
        [
          `${name} is the only seller of ${product}. Market demand is P = ${a} − ${co(b)}Q, where P is the price in dollars and Q is the quantity per day. The firm has a constant marginal cost of ${usd(c)} per unit and a fixed cost of ${usd(F)} per day, and it charges every buyer the same price.`,
        ],
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Write the equation for ${name}'s marginal revenue and use it to calculate the profit-maximizing quantity.`,
          guide: [
            `1 point: MR = ${a} − ${2 * b}Q (the marginal revenue curve has the same intercept and twice the slope).`,
            `1 point: sets MR equal to MC: ${a} − ${2 * b}Q = ${c}, so Q = ${q}.`,
          ],
          sample: `With demand P = ${a} − ${co(b)}Q, total revenue is ${a}Q − ${co(b)}Q², so marginal revenue is ${a} − ${2 * b}Q. Setting ${a} − ${2 * b}Q equal to marginal cost ${c} gives Q = ${q} units per day.`,
        },
        {
          label: "(b)",
          prompt: `Calculate the price ${name} charges.`,
          guide: [`1 point: substitutes Q = ${q} into the demand equation: P = ${a} − ${b} × ${q} = ${usd(price)}.`],
          sample: `The firm charges the price on the demand curve at ${q} units, ${a} − ${b} × ${q} = ${usd(price)}.`,
        },
        {
          label: "(c)",
          prompt: `Calculate ${name}'s economic profit per day.`,
          guide: [
            `1 point: total revenue = ${usd(price)} × ${q} = ${usd(price * q)} AND total cost = ${usd(c)} × ${q} + ${usd(F)} = ${usd(c * q + F)}.`,
            `1 point: economic profit = ${usd(price * q)} − ${usd(c * q + F)} = ${usd(profit)}.`,
          ],
          sample: `Revenue is ${usd(price)} × ${q} = ${usd(price * q)}, and total cost is ${c} × ${q} + ${F} = ${usd(c * q + F)}. Profit is ${usd(price * q)} − ${usd(c * q + F)} = ${usd(profit)} per day.`,
        },
        {
          label: "(d)",
          prompt: `Draw a correctly labeled graph of ${name}'s market showing the demand curve, marginal revenue curve, and marginal cost curve. On the graph, show the profit-maximizing quantity and price, and shade the area of deadweight loss.`,
          guide: [
            `1 point: axes labeled with price in dollars and quantity, a downward-sloping demand curve, and a marginal revenue curve below it with twice the slope, plus a horizontal marginal cost curve at ${usd(c)}.`,
            `1 point: the quantity ${q} marked where MR crosses MC and the price ${usd(price)} read up to the demand curve.`,
            `1 point: the triangle bounded by the demand curve, the marginal cost curve, and the quantity ${q} shaded and labeled as deadweight loss.`,
          ],
          sample: `I draw price against quantity with a downward-sloping demand curve, an MR curve below it that falls twice as fast, and a flat MC line at ${usd(c)}. MR meets MC at ${q}, and I go up to demand to mark ${usd(price)}. The deadweight loss triangle lies between ${q} and ${2 * q} units, under demand and above MC.`,
        },
        {
          label: "(e)",
          prompt: `Compare the monopoly outcome with the outcome if the market were perfectly competitive with the same demand and the same marginal cost. State the quantity and price in perfect competition, and calculate the deadweight loss from monopoly.`,
          guide: [
            `1 point: perfect competition output is ${2 * q} units at a price of ${usd(c)}, where P = MC.`,
            `1 point: deadweight loss = ½ × (${usd(price)} − ${usd(c)}) × (${2 * q} − ${q}) = ${usd(dwl)}.`,
          ],
          sample: `With perfect competition the price equals marginal cost, so P = ${usd(c)} and Q = ${2 * q}. The monopoly restricts output by ${q} units, and the deadweight loss is ½ × ${usd(price - c)} × ${q} = ${usd(dwl)}.`,
        },
      ],
    };
  },
};

// ---------------------------------------------------------------- labor market
const laborDemand: ApFrqTemplate = {
  id: "micf-labor-demand",
  skill: SK_CALC,
  make: (r) => {
    const name = firmName(r);
    const good = r.pick(GOODS);
    const m1 = r.pick([14, 16, 18, 20]);
    const step = r.pick([2, 3]);
    const mp = Array.from({ length: 6 }, (_, i) => m1 - step * i);
    if (mp[5]! <= 0) throw new Error("range");
    const hire = (p: number, w: number) => {
      if (mp.some((v) => v * p === w)) return -1;
      return mp.filter((v) => v * p > w).length;
    };
    const P = r.pick([2, 3, 4, 5]);
    const W = r.pick([10, 12, 14, 15, 16, 18, 20, 24, 30]);
    const n = hire(P, W);
    if (n < 3 || n > 5) throw new Error("range");
    const W2 = W + r.pick([4, 5, 6, 8, 10]);
    const n2 = hire(P, W2);
    if (n2 < 1 || n2 >= n) throw new Error("wage");
    const P2 = r.pick([P - 1, P + 1]);
    const n3 = hire(P2, W);
    if (P2 < 1 || n3 < 1 || n3 === n) throw new Error("price");
    const rows = mp.map((v, i) => [String(i + 1), String(v)]);
    const mrp = (i: number) => P * mp[i - 1]!;
    return {
      skill: SK_CALC,
      title: `${name} hires workers to make ${good}`,
      stimulus: stim(
        `micf-labor-${m1}-${step}-${P}-${W}`,
        `${name}'s labor market`,
        [
          `${name} sells ${good} in a perfectly competitive product market at ${usd(P)} per unit and hires workers in a perfectly competitive labor market at ${usd(W)} per hour. The table gives the marginal product of each additional worker per hour.`,
        ],
        { caption: "Marginal product of labor", headers: ["Worker", "Marginal product (units per hour)"], rows },
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the marginal revenue product of the second worker and of the fourth worker.`,
          guide: [
            `1 point: second worker: ${usd(P)} × ${mp[1]} = ${usd(mrp(2))}.`,
            `1 point: fourth worker: ${usd(P)} × ${mp[3]} = ${usd(mrp(4))}.`,
          ],
          sample: `For a price taker, marginal revenue product is the price times marginal product. The second worker gives ${usd(P)} × ${mp[1]} = ${usd(mrp(2))}, and the fourth worker gives ${usd(P)} × ${mp[3]} = ${usd(mrp(4))}.`,
        },
        {
          label: "(b)",
          prompt: `How many workers should ${name} hire at a wage of ${usd(W)} per hour? Explain.`,
          guide: [
            `1 point: ${n} workers.`,
            `1 point: explains that the firm hires as long as the marginal revenue product exceeds the wage; worker ${n} adds ${usd(mrp(n))} but worker ${n + 1} would add only ${usd(mrp(n + 1))}, less than ${usd(W)}.`,
          ],
          sample: `${name} should hire ${n} workers. It hires until the marginal revenue product of the last worker is no longer above the wage; worker ${n} adds ${usd(mrp(n))}, above ${usd(W)}, while worker ${n + 1} adds only ${usd(mrp(n + 1))}, which is less than the wage.`,
        },
        {
          label: "(c)",
          prompt: `Suppose the wage rises to ${usd(W2)} per hour. How many workers does ${name} hire now, and is this a movement along the labor demand curve or a shift of it? Explain.`,
          guide: [
            `1 point: ${n2} ${n2 === 1 ? "worker" : "workers"}, because the marginal revenue product of worker ${n2 + 1} (${usd(mrp(n2 + 1))}) is below ${usd(W2)}.`,
            "1 point: a movement along the labor demand curve, because a change in the wage does not change the marginal revenue product schedule.",
          ],
          sample: `At ${usd(W2)} the firm hires ${n2} ${n2 === 1 ? "worker" : "workers"}, since worker ${n2 + 1} adds only ${usd(mrp(n2 + 1))}. This is a movement along the labor demand curve, because the wage is not one of the things that shifts the marginal revenue product curve.`,
        },
        {
          label: "(d)",
          prompt: `Return to the original wage of ${usd(W)}. Suppose the price of ${good} ${P2 > P ? "rises" : "falls"} to ${usd(P2)}. How many workers does ${name} hire, and what happens to the labor demand curve? Explain.`,
          guide: [
            `1 point: ${n3} workers (marginal revenue product is now ${usd(P2)} times marginal product).`,
            `1 point: the labor demand curve shifts to the ${P2 > P ? "right" : "left"} because a ${P2 > P ? "higher" : "lower"} product price ${P2 > P ? "raises" : "lowers"} marginal revenue product at every number of workers.`,
          ],
          sample: `With a price of ${usd(P2)}, the marginal revenue product of worker ${n3} is ${usd(P2 * mp[n3 - 1]!)}, which is above ${usd(W)}, while worker ${n3 + 1} is not worth hiring, so the firm hires ${n3}. Labor demand shifts ${P2 > P ? "right" : "left"} because the product price changes MRP at every employment level.`,
        },
        {
          label: "(e)",
          prompt: `Explain why the marginal revenue product of labor falls as ${name} hires more workers.`,
          guide: [
            "1 point: with other inputs such as capital fixed, each added worker has a smaller marginal product, which is diminishing marginal returns.",
            "1 point: because the price is constant for a price taker, a falling marginal product makes the marginal revenue product fall, which gives the labor demand curve its downward slope.",
          ],
          sample: `Because the firm's capital is fixed in the short run, each additional worker adds less output than the one before, so marginal product falls. Since the price stays the same, marginal revenue product falls too, and that is why the labor demand curve slopes downward.`,
        },
      ],
    };
  },
};

// ---------------------------------------------------------------- negative externality
const externality: ApFrqTemplate = {
  id: "micf-externality",
  skill: SK_MODEL,
  make: (r) => {
    const b = r.pick([1, 2, 3]);
    const d = r.pick([1, 2, 3]);
    const qm = r.pick([8, 10, 12, 15, 20]);
    const k = r.pick([2, 3, 4]);
    const c = r.pick([4, 6, 8]);
    const e = (b + d) * k;
    const a = c + (b + d) * qm;
    const pm = c + d * qm;
    const qs = qm - k;
    const ps = a - b * qs;
    const dwl = (e * k) / 2;
    if (!Number.isInteger(dwl) || qs <= 0) throw new Error("clean");
    const source = r.pick([
      ["a coal-fired power plant", "electricity", "megawatt-hours"],
      ["a pulp mill", "paper", "tons of paper"],
      ["a leather tannery", "leather", "tons of leather"],
      ["a gravel quarry", "gravel", "tons of gravel"],
    ]);
    return {
      skill: SK_MODEL,
      title: `The market for ${source[1]} and its pollution`,
      stimulus: stim(
        `micf-ext-${a}-${c}-${b}-${d}-${e}`,
        `A market with a negative externality`,
        [
          `Producers of ${source[1]} such as ${source[0]} impose pollution costs on nearby residents. Market demand is P = ${a} − ${co(b)}Q and the marginal private cost of producers is P = ${c} + ${co(d)}Q, where P is in dollars per ${source[2]} and Q is in thousands of ${source[2]}. The marginal external cost of pollution is a constant ${usd(e)} for each unit produced.`,
        ],
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the equilibrium price and quantity in the unregulated market.`,
          guide: [
            `1 point: sets ${a} − ${co(b)}Q = ${c} + ${co(d)}Q and finds Q = ${qm} thousand.`,
            `1 point: P = ${c} + ${d} × ${qm} = ${usd(pm)}.`,
          ],
          sample: `Equating demand and marginal private cost gives ${b + d}Q = ${a - c}, so Q = ${qm} thousand. Substituting into supply gives a price of ${c} + ${d} × ${qm} = ${usd(pm)}.`,
        },
        {
          label: "(b)",
          prompt: `Write the equation for the marginal social cost curve and calculate the socially optimal quantity.`,
          guide: [
            `1 point: marginal social cost = private cost plus external cost: P = ${c + e} + ${co(d)}Q.`,
            `1 point: sets demand equal to marginal social cost: ${a} − ${co(b)}Q = ${c + e} + ${co(d)}Q, so Q = ${qs} thousand.`,
          ],
          sample: `Marginal social cost adds the ${usd(e)} external cost to the private cost, giving P = ${c + e} + ${co(d)}Q. Setting that equal to demand gives ${b + d}Q = ${a - c - e}, so the socially optimal quantity is ${qs} thousand.`,
        },
        {
          label: "(c)",
          prompt: `Draw a correctly labeled graph showing the demand curve, the marginal private cost curve, and the marginal social cost curve. On the graph, show the market quantity and the socially optimal quantity, and shade the deadweight loss.`,
          guide: [
            "1 point: axes labeled with price in dollars and quantity; a downward-sloping demand curve, an upward-sloping marginal private cost (supply) curve, and a marginal social cost curve that lies above it by the external cost at every quantity.",
            `1 point: the market quantity ${qm} thousand marked where demand meets marginal private cost and the optimal quantity ${qs} thousand marked where demand meets marginal social cost.`,
            "1 point: the triangle between the marginal social cost curve and the demand curve, from the optimal quantity to the market quantity, shaded and labeled deadweight loss.",
          ],
          sample: `I draw demand sloping down, marginal private cost sloping up, and marginal social cost parallel above it. Demand crosses private cost at ${qm} and social cost at ${qs}. The triangle between the social cost curve and demand from ${qs} to ${qm} is shaded as the deadweight loss.`,
        },
        {
          label: "(d)",
          prompt: `Calculate the value of the deadweight loss in the unregulated market.`,
          guide: [`1 point: deadweight loss = ½ × ${usd(e)} × (${qm} − ${qs}) = ${usd(dwl)} thousand.`],
          sample: `The triangle has a height equal to the ${usd(e)} external cost and a base of ${qm} − ${qs} = ${k} thousand units, so its area is ½ × ${e} × ${k} = ${num(dwl)} thousand dollars.`,
        },
        {
          label: "(e)",
          prompt: `The government considers a per-unit tax on producers to move the market to the socially optimal quantity. State the size of the tax and explain how it corrects the market failure.`,
          guide: [
            `1 point: a tax of ${usd(e)} per unit, equal to the marginal external cost.`,
            `1 point: the tax raises producers' marginal cost to equal marginal social cost, so producers pay for the external cost (internalize the externality), the price rises to ${usd(ps)}, and quantity falls to ${qs} thousand.`,
          ],
          sample: `The tax should be ${usd(e)} per unit, the same as the external cost. It shifts the supply curve up to the marginal social cost curve, so producers bear the pollution cost. The price rises to ${usd(ps)} and the quantity falls to the efficient ${qs} thousand.`,
        },
      ],
    };
  },
};

// ---------------------------------------------------------------- tax and price ceiling
const taxAndCeiling: ApFrqTemplate = {
  id: "micf-tax-ceiling",
  skill: SK_CALC,
  make: (r) => {
    const m = market(r);
    const k = r.pick([1, 2]);
    const j = r.pick([1, 2]);
    if (m.Q <= Math.max(k, m.b * j) + 1) throw new Error("range");
    const t = k * (m.b + m.d);
    const qt = m.Q - k;
    const pb = m.a - m.b * qt;
    const ps = pb - t;
    const dwl = (t * k) / 2;
    if (!Number.isInteger(dwl)) throw new Error("clean");
    const pc = m.c + m.d * (m.Q - m.b * j);
    const qd = m.Q + m.d * j;
    const qs = m.Q - m.b * j;
    const good = r.pick(GOODS);
    return {
      skill: SK_CALC,
      title: `A tax and a price ceiling in the market for ${good}`,
      stimulus: stim(
        `micf-tax-${m.a}-${m.c}-${m.b}-${m.d}-${k}-${j}`,
        `Market for ${good}`,
        [
          `The market for ${good} is perfectly competitive. Market demand is ${demandText(m)} and market supply is ${supplyText(m)}, where P is the price in dollars and Q is the quantity in thousands of units.`,
        ],
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the equilibrium price and quantity.`,
          guide: [`1 point: Q = ${m.Q} thousand.`, `1 point: P = ${usd(m.P)}.`],
          sample: `Setting demand equal to supply gives ${m.b + m.d}Q = ${m.a - m.c}, so Q = ${m.Q} thousand. The equilibrium price is ${m.c} + ${m.d} × ${m.Q} = ${usd(m.P)}.`,
        },
        {
          label: "(b)",
          prompt: `The government now places a tax of ${usd(t)} per unit on sellers. Calculate the new quantity traded, the price buyers pay, and the price sellers keep after paying the tax.`,
          guide: [
            `1 point: the new quantity is ${qt} thousand, found where demand equals supply plus the ${usd(t)} tax.`,
            `1 point: buyers pay ${usd(pb)} and sellers keep ${usd(ps)}, which is ${usd(pb)} − ${usd(t)}.`,
          ],
          sample: `The tax shifts supply up by ${usd(t)}, so ${m.a} − ${co(m.b)}Q = ${m.c + t} + ${co(m.d)}Q, which gives Q = ${qt} thousand. Buyers pay ${m.a} − ${m.b} × ${qt} = ${usd(pb)}, and sellers keep ${usd(pb)} − ${usd(t)} = ${usd(ps)}.`,
        },
        {
          label: "(c)",
          prompt: `Calculate the tax revenue and the amount of the tax per unit paid by consumers.`,
          guide: [
            `1 point: tax revenue = ${usd(t)} × ${qt} = ${usd(t * qt)} thousand.`,
            `1 point: consumers pay ${usd(pb)} − ${usd(m.P)} = ${usd(pb - m.P)} of the tax per unit (the rest, ${usd(m.P - ps)}, falls on sellers).`,
          ],
          sample: `Revenue is ${usd(t)} × ${qt} thousand = ${usd(t * qt)} thousand. Buyers' price rose from ${usd(m.P)} to ${usd(pb)}, so consumers bear ${usd(pb - m.P)} per unit and sellers bear the other ${usd(m.P - ps)}.`,
        },
        {
          label: "(d)",
          prompt: `Calculate the deadweight loss of the tax and explain why it occurs.`,
          guide: [
            `1 point: deadweight loss = ½ × ${usd(t)} × (${m.Q} − ${qt}) = ${usd(dwl)} thousand.`,
            "1 point: some mutually beneficial transactions, where the buyer's value exceeds the seller's cost, no longer occur because of the tax wedge.",
          ],
          sample: `The deadweight loss is ½ × ${usd(t)} × ${k} thousand = ${usd(dwl)} thousand. It exists because the tax stops some trades in which buyers value the good by more than it costs to produce, so those gains from trade are lost.`,
        },
        {
          label: "(e)",
          prompt: `Ignore the tax. Suppose the government instead sets a price ceiling of ${usd(pc)}. Calculate the quantity demanded, the quantity supplied, and the size of the shortage.`,
          guide: [
            `1 point: quantity demanded = ${qd} thousand and quantity supplied = ${qs} thousand.`,
            `1 point: shortage = ${qd} − ${qs} = ${qd - qs} thousand units.`,
          ],
          sample: `At ${usd(pc)}, demand gives Q = (${m.a} − ${pc}) ÷ ${m.b} = ${qd} thousand, and supply gives Q = (${pc} − ${m.c}) ÷ ${m.d} = ${qs} thousand. The shortage is ${qd} − ${qs} = ${qd - qs} thousand units.`,
        },
      ],
    };
  },
};

// ======================================================================= SHORT QUESTIONS

// ---------------------------------------------------------------- comparative advantage
const comparativeAdvantage: ApFrqTemplate = {
  id: "micf-comparative-advantage",
  skill: SK_CALC,
  make: (r) => {
    const goods = r.pick([
      ["chairs", "tables"],
      ["bushels of corn", "bushels of wheat"],
      ["jackets", "sweaters"],
      ["pottery bowls", "pottery vases"],
      ["websites", "mobile apps"],
    ]);
    const [x, y] = goods as [string, string];
    const [n1, n2] = r.pick([["Ardesh", "Belmoor"], ["Calvo", "Dunmere"], ["Estria", "Fenwick"], ["Garrow", "Holtby"]]);
    const x1 = r.pick([6, 8, 9, 12]);
    const y1 = r.pick([6, 8, 9, 12]);
    const x2 = r.pick([2, 3, 4]);
    const y2 = r.pick([4, 6, 8]);
    if (x1 * y2 === x2 * y1) throw new Error("tie");
    // oc of X in Y = y/x
    const oc1 = y1 / x1;
    const oc2 = y2 / x2;
    const lowIsN1 = oc1 < oc2;
    const [lo, hi] = lowIsN1 ? [n1, n2] : [n2, n1];
    const [ocLo, ocHi] = lowIsN1 ? [oc1, oc2] : [oc2, oc1];
    const mid = (ocLo + ocHi) / 2;
    return {
      skill: SK_CALC,
      title: `Specialization and trade between ${n1} and ${n2}`,
      stimulus: stim(
        `micf-ca-${x1}-${y1}-${x2}-${y2}`,
        "Output per day of labor",
        [`${n1} and ${n2} each use one day of labor to produce ${x} or ${y}. The table shows the most each can produce in a day.`],
        { caption: "Maximum output per day", headers: ["Country", x, y], rows: [[n1, String(x1), String(y1)], [n2, String(x2), String(y2)]] },
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the opportunity cost of producing one unit of ${x} for each country, in units of ${y}.`,
          guide: [
            `1 point: ${n1}: ${y1} ÷ ${x1} = ${num(oc1)} ${y}.`,
            `1 point: ${n2}: ${y2} ÷ ${x2} = ${num(oc2)} ${y}.`,
          ],
          sample: `For ${n1}, giving up ${y1} ${y} to make ${x1} ${x} means each unit of ${x} costs ${num(oc1)} ${y}. For ${n2}, ${y2} ÷ ${x2} = ${num(oc2)} ${y}.`,
        },
        {
          label: "(b)",
          prompt: `Which country has the comparative advantage in producing ${x}? Justify your answer.`,
          guide: [`1 point: ${lo}, because its opportunity cost of ${x} (${num(ocLo)} ${y}) is lower than ${hi}'s (${num(ocHi)} ${y}).`],
          sample: `${lo} has the comparative advantage in ${x}, because it gives up only ${num(ocLo)} ${y} per unit of ${x}, while ${hi} gives up ${num(ocHi)}.`,
        },
        {
          label: "(c)",
          prompt: `Identify one price of ${x}, in units of ${y}, at which both countries would gain from trading, and explain why.`,
          guide: [`1 point: any price strictly between ${num(ocLo)} and ${num(ocHi)} ${y} per ${x.replace(/^(bushels of |pottery )/, "")} (for example ${num(mid)}), because each country then obtains the good for less than its own opportunity cost.`],
          sample: `A price of ${num(mid)} ${y} per unit of ${x} works. It is above ${lo}'s opportunity cost of ${num(ocLo)}, so ${lo} gains by selling ${x}, and below ${hi}'s ${num(ocHi)}, so ${hi} gains by buying it.`,
        },
        {
          label: "(d)",
          prompt: `Explain how trade allows ${hi} to consume more than it could produce on its own.`,
          guide: [`1 point: by specializing in ${y} and trading for ${x} at a price below its own opportunity cost, ${hi} can consume a combination outside its own production possibilities curve.`],
          sample: `${hi} can specialize in ${y} and trade for ${x} at a price lower than its own opportunity cost. That gives it a consumption bundle beyond its production possibilities curve, which it could not reach without trade.`,
        },
      ].slice(0, 4) as never,
    };
  },
};

// ---------------------------------------------------------------- game theory
const gameTheory: ApFrqTemplate = {
  id: "micf-game-theory",
  skill: SK_CONCEPT,
  make: (r) => {
    const [hi, cut] = r.pick([["Keep the price at $10", "Cut the price to $8"], ["Keep the current ad budget", "Double the ad budget"], ["Keep output at the quota", "Produce above the quota"], ["Hold the current capacity", "Build a new plant"]]) as [string, string];
    const R = r.pick([20, 24, 30, 36]);
    const T = R + r.pick([6, 8, 10]);
    const Pn = R - r.pick([8, 10, 12]);
    const S = Pn - r.pick([2, 4, 6]);
    if (S <= 0) throw new Error("range");
    const a = r.pick(["Aldoro", "Brightline", "Corvane"]);
    const b = r.pick(["Dunmark", "Eastfield", "Fairhold"]);
    const rows = [
      [hi, `${R}, ${R}`, `${S}, ${T}`],
      [cut, `${T}, ${S}`, `${Pn}, ${Pn}`],
    ];
    return {
      skill: SK_CONCEPT,
      title: `${a} and ${b} choose strategies`,
      stimulus: stim(
        `micf-game-${R}-${T}-${Pn}-${S}-${hi.length}`,
        "Payoff matrix",
        [`${a} and ${b} are the only two firms in a market and choose their strategies at the same time. Each cell lists profit in millions of dollars as (${a}, ${b}). ${a}'s strategies are the rows and ${b}'s strategies are the columns.`],
        { caption: `Profit in millions of dollars (${a}, ${b})`, headers: [`${a} \\ ${b}`, hi, cut], rows },
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Does ${a} have a dominant strategy? If so, identify it and justify your answer.`,
          guide: [`1 point: yes, "${cut}", because ${a} earns more by choosing it whatever ${b} does (${T} > ${R} when ${b} keeps, and ${Pn} > ${S} when ${b} chooses the other action).`],
          sample: `Yes. "${cut}" is dominant for ${a}, because if ${b} chooses the first option ${a} earns ${T} instead of ${R}, and if ${b} chooses the second option it earns ${Pn} instead of ${S}.`,
        },
        {
          label: "(b)",
          prompt: `Identify the Nash equilibrium of this game and the profit each firm earns in it.`,
          guide: [`1 point: both firms choose "${cut}", and each earns ${Pn} million dollars.`],
          sample: `Both firms have a dominant strategy of "${cut}", so the Nash equilibrium is that both choose it and each earns ${Pn} million dollars.`,
        },
        {
          label: "(c)",
          prompt: `Show that both firms would earn more if both chose "${hi}" than in the Nash equilibrium, and explain what the numbers say about the best joint outcome.`,
          guide: [`1 point: each would earn ${R} million instead of ${Pn} million, so the joint profit of ${2 * R} million exceeds ${2 * Pn} million.`],
          sample: `If both choose "${hi}" each earns ${R} million rather than ${Pn} million, so the total of ${2 * R} million is higher than ${2 * Pn} million in the equilibrium. Both firms would be better off cooperating.`,
        },
        {
          label: "(d)",
          prompt: `Explain why the firms might not reach the outcome in part (c) in a one-time game, and describe one change that could make it more likely they would.`,
          guide: [
            `1 point: a firm that expects the other to keep its choice gains by cheating (${T} > ${R}), and each fears being the one that earns only ${S}, so the agreement is not self-enforcing.`,
            "1 point: repeated play in which cheating can be punished in later periods (or an enforceable contract) can make cooperation profitable.",
          ],
          sample: `In a one-time game each firm gains by switching to "${cut}", earning ${T} rather than ${R} if the other keeps its promise, and neither can trust the other to stay, so they end in the equilibrium. If the game is repeated, a firm that cheats can be punished later with a price war, which makes cooperating more profitable.`,
        },
      ].concat([
        {
          label: "(e)",
          prompt: `State whether ${a}'s profit in the Nash equilibrium is higher or lower than its profit if it were the only firm to choose "${hi}", and give the amount of the difference.`,
          guide: [`1 point: higher, by ${Pn - S} million dollars (${Pn} compared with ${S}).`],
          sample: `It is higher. In the equilibrium ${a} earns ${Pn} million, while it would earn only ${S} million if it alone kept "${hi}", so the difference is ${Pn - S} million.`,
        },
      ]),
    };
  },
};

// ---------------------------------------------------------------- elasticity
const elasticity: ApFrqTemplate = {
  id: "micf-elasticity",
  skill: SK_CALC,
  make: (r) => {
    const avgP = r.pick([8, 10, 12, 16, 20, 24]);
    const pct = r.pick([0.1, 0.2, 0.25, 0.4]);
    const e = r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3]);
    const avgQ = r.pick([100, 200, 300, 400, 500]);
    const dP = avgP * pct;
    const dQ = avgQ * e * pct;
    if (!Number.isInteger(dP * 2) || !Number.isInteger(dQ) || dQ % 2) throw new Error("clean");
    const p1 = avgP - dP / 2;
    const p2 = avgP + dP / 2;
    const q1 = avgQ + dQ / 2;
    const q2 = avgQ - dQ / 2;
    const tr1 = p1 * q1;
    const tr2 = p2 * q2;
    if (tr1 === tr2) throw new Error("unit");
    const elastic = e > 1;
    const good = r.pick(GOODS);
    const shop = r.pick(["a campus store", "a street market stall", "an online shop", "a discount outlet"]);
    return {
      skill: SK_CALC,
      title: `A price increase for ${good} at ${shop}`,
      intro: `${shop[0]!.toUpperCase()}${shop.slice(1)} raised the price of ${good} from ${usd(p1)} to ${usd(p2)}. Weekly sales fell from ${q1} to ${q2} units. Assume nothing else changed.`,
      parts: [
        {
          label: "(a)",
          prompt: `Using the midpoint method, calculate the price elasticity of demand for ${good}.`,
          guide: [`1 point: %ΔQ = ${dQ} ÷ ${avgQ} = ${num((dQ / avgQ) * 100, 1)}% and %ΔP = ${num(dP)} ÷ ${avgP} = ${num(pct * 100, 1)}%, so elasticity = ${num(e)} in absolute value.`],
          sample: `The midpoint percent change in quantity is ${dQ} ÷ ${avgQ} = ${num((dQ / avgQ) * 100, 1)}%, and in price is ${num(dP)} ÷ ${avgP} = ${num(pct * 100, 1)}%. Dividing gives a price elasticity of demand of ${num(e)}.`,
        },
        {
          label: "(b)",
          prompt: `Is demand for ${good} elastic, inelastic, or unit elastic over this range? Justify your answer.`,
          guide: [`1 point: ${elastic ? "elastic" : "inelastic"}, because the elasticity of ${num(e)} is ${elastic ? "greater" : "less"} than 1 (the percent change in quantity is ${elastic ? "larger" : "smaller"} than the percent change in price).`],
          sample: `Demand is ${elastic ? "elastic" : "inelastic"} because the elasticity coefficient ${num(e)} is ${elastic ? "greater" : "less"} than 1, so quantity responds by a ${elastic ? "larger" : "smaller"} percentage than price.`,
        },
        {
          label: "(c)",
          prompt: `Calculate the store's total revenue from ${good} before and after the price increase.`,
          guide: [`1 point: before: ${usd(p1)} × ${q1} = ${usd(tr1)}; after: ${usd(p2)} × ${q2} = ${usd(tr2)}.`],
          sample: `Before the increase revenue was ${usd(p1)} × ${q1} = ${usd(tr1)}, and after it was ${usd(p2)} × ${q2} = ${usd(tr2)} per week.`,
        },
        {
          label: "(d)",
          prompt: `Explain how the change in total revenue is consistent with your answer to part (b).`,
          guide: [`1 point: revenue ${tr2 > tr1 ? "rose" : "fell"} because demand is ${elastic ? "elastic, so the fall in quantity outweighed the higher price" : "inelastic, so the higher price outweighed the fall in quantity"}.`],
          sample: `Total revenue ${tr2 > tr1 ? "rose" : "fell"}, from ${usd(tr1)} to ${usd(tr2)}. With ${elastic ? "elastic demand the percent drop in quantity is larger than the percent rise in price, so revenue falls" : "inelastic demand the percent drop in quantity is smaller than the percent rise in price, so revenue rises"}, which matches the result.`,
        },
        {
          label: "(e)",
          prompt: `Identify one factor that would make demand for ${good} more elastic and explain its effect.`,
          guide: ["1 point: names a valid determinant (more close substitutes, a longer time period, a larger share of the buyer's budget, or a good that is a luxury rather than a necessity) AND explains that buyers can then respond more strongly to a price change."],
          sample: `If more close substitutes became available, buyers could switch away when the price rises, so quantity demanded would respond more strongly and demand would become more elastic.`,
        },
      ],
    };
  },
};

// ---------------------------------------------------------------- rent control
const rentControl: ApFrqTemplate = {
  id: "micf-rent-control",
  skill: SK_CALC,
  make: (r) => {
    const m = market(r);
    const j = r.pick([1, 2]);
    if (m.Q <= m.b * j + 1) throw new Error("range");
    const pc = m.c + m.d * (m.Q - m.b * j);
    const qd = m.Q + m.d * j;
    const qs = m.Q - m.b * j;
    const dwl = ((m.b + m.d) * m.b * m.b * j * j) / 2;
    if (!Number.isInteger(dwl)) throw new Error("clean");
    const city = r.pick(["Ostrava Bay", "Linden Falls", "Marlow Heights", "Quill Harbor", "Stonebridge"]);
    const height = (m.b + m.d) * m.b * j;
    return {
      skill: SK_CALC,
      title: `Rent control in ${city}`,
      stimulus: stim(
        `micf-rent-${m.a}-${m.c}-${m.b}-${m.d}-${j}`,
        `Apartment rental market in ${city}`,
        [`The market for one-bedroom apartments in ${city} is competitive. Demand is ${demandText(m)} and supply is ${supplyText(m)}, where P is the monthly rent in hundreds of dollars and Q is the number of apartments in thousands. The city passes a law that sets the maximum rent at ${num(pc)} hundred dollars.`],
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the equilibrium rent and quantity of apartments before the law.`,
          guide: [`1 point: Q = ${m.Q} thousand and P = ${num(m.P)} hundred dollars.`],
          sample: `Setting demand equal to supply gives Q = ${m.Q} thousand apartments and a rent of ${num(m.P)} hundred dollars.`,
        },
        {
          label: "(b)",
          prompt: `Calculate the quantity of apartments demanded and supplied at the maximum rent, and the size of the shortage.`,
          guide: [`1 point: quantity demanded ${qd} thousand, quantity supplied ${qs} thousand, shortage ${qd - qs} thousand.`],
          sample: `At ${num(pc)} hundred dollars renters want ${qd} thousand apartments and landlords supply ${qs} thousand, so the shortage is ${qd - qs} thousand.`,
        },
        {
          label: "(c)",
          prompt: `Calculate the deadweight loss caused by the maximum rent.`,
          guide: [
            `1 point: the lost trade is ${m.Q} − ${qs} = ${m.b * j} thousand apartments, and the gap between what renters would pay (${num(m.a - m.b * qs)}) and landlords' cost (${num(pc)}) at ${qs} thousand is ${num(height)} hundred dollars.`,
            `1 point: deadweight loss = ½ × ${num(m.b * j)} × ${num(height)} = ${num(dwl)} (hundreds of dollars times thousands).`,
          ],
          sample: `Only ${qs} thousand apartments are supplied, ${m.b * j} thousand fewer than before. At that quantity renters would pay ${num(m.a - m.b * qs)} while landlords require ${num(pc)}, a gap of ${num(height)}. The triangle is ½ × ${num(m.b * j)} × ${num(height)} = ${num(dwl)}.`,
        },
        {
          label: "(d)",
          prompt: `Describe one likely consequence of the shortage other than the deadweight loss.`,
          guide: ["1 point: describes a valid consequence such as long waiting lists, black-market side payments, lower maintenance and quality, or discrimination among applicants, linked to the shortage."],
          sample: `Because landlords cannot raise rent to ${num(m.P)} hundred dollars, they have little reason to maintain the buildings, and renters face long waiting lists. The shortage leads to lower quality and side payments to get an apartment.`,
        },
      ].concat([
        {
          label: "(e)",
          prompt: `Which group gains and which group loses from the maximum rent? Explain briefly.`,
          guide: [`1 point: renters who find an apartment gain from the lower rent, while landlords and renters who cannot find an apartment lose.`],
          sample: `Renters who get an apartment at ${num(pc)} hundred dollars gain, but landlords lose revenue and the ${qd - qs} thousand renters who cannot find a place also lose.`,
        },
      ]),
    };
  },
};

// ---------------------------------------------------------------- public goods
const publicGood: ApFrqTemplate = {
  id: "micf-public-good",
  skill: SK_CONCEPT,
  make: (r) => {
    const n = r.pick([2, 3]);
    const qs = r.pick([4, 5, 6, 8]);
    const mc = r.pick([12, 15, 18, 20]);
    const total = mc + n * qs;
    const parts: number[] = [];
    let left = total;
    for (let i = 0; i < n - 1; i++) {
      const v = r.int(qs + 3, left - (n - 1 - i) * (qs + 3));
      parts.push(v);
      left -= v;
    }
    parts.push(left);
    if (parts.some((v) => v <= qs + 2)) throw new Error("range");
    const what = r.pick(["a community flood-warning system", "a neighborhood fireworks display", "a lighthouse on a shipping channel", "public radio coverage of a town"]);
    const mbs = parts.map((v, i) => `resident ${i + 1}: MB = ${v} − Q`).join("; ");
    const names = parts.map((_, i) => `resident ${i + 1}`);
    return {
      skill: SK_CONCEPT,
      title: `Providing ${what}`,
      stimulus: stim(
        `micf-pg-${parts.join("-")}-${mc}`,
        `Marginal benefits of ${what}`,
        [`${what[0]!.toUpperCase()}${what.slice(1)} would serve ${n} residents. Each resident's marginal benefit, in dollars, is given by ${mbs}, where Q is the number of units provided. The marginal cost of each unit is a constant ${usd(mc)}.`],
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Define a public good and explain why ${what} fits the definition.`,
          guide: ["1 point: a public good is nonrival (one person's use does not reduce another's) AND nonexcludable (nonpayers cannot be kept from using it), and the example has both features."],
          sample: `A public good is nonrival and nonexcludable. Once ${what} exists, one resident's benefit does not reduce another's, and no resident can be kept from enjoying it.`,
        },
        {
          label: "(b)",
          prompt: `Write the equation for the marginal social benefit and calculate the efficient quantity.`,
          guide: [
            `1 point: marginal social benefit is the vertical sum of the individual marginal benefits: ${total} − ${n}Q.`,
            `1 point: sets ${total} − ${n}Q = ${mc}, so the efficient quantity is ${qs} units.`,
          ],
          sample: `Because everyone consumes the same quantity, the benefits add vertically: ${total} − ${n}Q. Setting that equal to the marginal cost ${mc} gives ${n}Q = ${total - mc}, so Q = ${qs}.`,
        },
        {
          label: "(c)",
          prompt: `Explain why a private firm that sells to the residents would probably provide less than the efficient quantity.`,
          guide: [`1 point: because of the free-rider problem, residents can use ${what} without paying, so the firm cannot collect the full value of the marginal social benefit and supplies too little (or none).`],
          sample: `Since nobody can be excluded, each resident would prefer to let others pay and still use it. This free-rider problem keeps the firm's revenue below the social benefit, so it supplies less than ${qs} units.`,
        },
        {
          label: "(d)",
          prompt: `Describe one way the government could correct this problem and state how the quantity it provides should be chosen.`,
          guide: [`1 point: the government provides it, financed by taxes, at the quantity where the sum of marginal benefits equals marginal cost (${qs} units).`],
          sample: `The government can provide ${what} and finance it with taxes. It should supply ${qs} units, where the summed marginal benefit equals the marginal cost of ${usd(mc)}.`,
        },
      ].concat([
        {
          label: "(e)",
          prompt: `Calculate the marginal social benefit of the first unit provided, and explain whether providing it is efficient.`,
          guide: [`1 point: marginal social benefit at Q = 1 is ${total - n} dollars, which exceeds the marginal cost of ${usd(mc)}, so providing the first unit is efficient.`],
          sample: `At Q = 1 the summed marginal benefit is ${total} − ${n} = ${usd(total - n)}, above the marginal cost of ${usd(mc)}, so the first unit is worth providing. (${names.length} residents.)`,
        },
      ]),
    };
  },
};

// ---------------------------------------------------------------- monopolistic competition
const monopolisticCompetition: ApFrqTemplate = {
  id: "micf-monopolistic-competition",
  skill: SK_MODEL,
  make: (r) => {
    const q = r.pick([30, 40, 50, 60, 80]);
    const atc = r.pick([10, 12, 14, 16, 18]);
    const d = r.pick([2, 3, 4]);
    const price = atc + d;
    const mc = r.pick([4, 5, 6, 7]);
    const minOut = q + r.pick([10, 20, 30]);
    const profit = d * q;
    const biz = r.pick(["a pizzeria", "a hair salon", "a yoga studio", "a bike repair shop", "a bakery café"]);
    const town = r.pick(["Alderford", "Brookmere", "Castlegate", "Dovercourt"]);
    return {
      skill: SK_MODEL,
      title: `${biz[0]!.toUpperCase()}${biz.slice(1)} in ${town}`,
      stimulus: stim(
        `micf-mc-${q}-${atc}-${d}-${mc}`,
        "A monopolistically competitive firm",
        [`${biz[0]!.toUpperCase()}${biz.slice(1)} in ${town} competes with many similar firms that sell slightly different products. Currently it sells ${q} units per day at a price of ${usd(price)} per unit, where its marginal revenue equals its marginal cost of ${usd(mc)}. Its average total cost at ${q} units is ${usd(atc)}, and its average total cost is lowest, at ${usd(atc - 2)}, when it produces ${minOut} units.`],
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the firm's economic profit per day.`,
          guide: [`1 point: (${usd(price)} − ${usd(atc)}) × ${q} = ${usd(profit)}.`],
          sample: `Profit per unit is ${usd(price)} − ${usd(atc)} = ${usd(d)}, and selling ${q} units gives an economic profit of ${usd(profit)} per day.`,
        },
        {
          label: "(b)",
          prompt: `Explain what will happen to the number of firms in the market in the long run.`,
          guide: ["1 point: new firms enter because the existing firms are earning positive economic profit."],
          sample: `Positive economic profit attracts new firms offering similar products, so the number of firms in the market increases.`,
        },
        {
          label: "(c)",
          prompt: `Explain how entry affects this firm's demand curve and its economic profit.`,
          guide: [
            "1 point: its demand curve shifts to the left and becomes more elastic as customers have more close substitutes.",
            "1 point: the economic profit falls until it reaches zero in the long run, where price equals average total cost.",
          ],
          sample: `As new firms enter, this firm loses customers, so its demand shifts left and becomes more elastic. That reduces its profit until the demand curve touches average total cost, where profit is zero and price equals ATC.`,
        },
        {
          label: "(d)",
          prompt: `In long-run equilibrium, compare the firm's output with the output at which average total cost is lowest, and explain what this implies about the firm's capacity.`,
          guide: [`1 point: the firm produces less than ${minOut} units, so it has excess capacity, because price exceeds marginal cost and demand is downward sloping, which means it is not producing at minimum average total cost.`],
          sample: `In the long run the firm produces less than the ${minOut} units at the bottom of the average total cost curve. It operates with excess capacity, since its downward-sloping demand is tangent to ATC to the left of the minimum.`,
        },
      ].concat([
        {
          label: "(e)",
          prompt: `Explain why the long-run price in this market exceeds marginal cost.`,
          guide: ["1 point: the firm faces a downward-sloping demand curve, so its marginal revenue is below the price and, at the profit-maximizing output where MR = MC, price is above marginal cost."],
          sample: `Because the firm's demand curve slopes downward, marginal revenue is below price. When it sets marginal revenue equal to marginal cost, the price on the demand curve is higher than marginal cost.`,
        },
      ]),
    };
  },
};

// ---------------------------------------------------------------- cost curves
const costCurves: ApFrqTemplate = {
  id: "micf-cost-curves",
  skill: SK_CALC,
  make: (r) => {
    const f = r.pick([20, 40, 50, 60, 100]);
    const a = r.pick([4, 5, 6, 8]);
    const b = r.pick([1, 2, 3]);
    const tc = (x: number) => f + a * x + b * x * x;
    const q0 = r.pick([3, 4]);
    const price = a + b * (2 * q0 - 1);
    const profit = price * q0 - tc(q0);
    const low = a - 1;
    const name = firmName(r);
    const qAsk = r.pick([3, 4, 5]);
    const rows = [0, 1, 2, 3, 4, 5].map((x) => [String(x), usd(tc(x))]);
    return {
      skill: SK_CALC,
      title: `${name}'s costs and output decision`,
      stimulus: stim(
        `micf-cost-${f}-${a}-${b}`,
        "Total cost of production",
        [`${name} is a perfectly competitive firm. The table shows its total cost at each output per day. The market price is ${usd(price)} per unit.`],
        { caption: "Total cost per day", headers: ["Output (units)", "Total cost"], rows },
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Identify ${name}'s total fixed cost and calculate its average variable cost at ${qAsk} units.`,
          guide: [
            `1 point: fixed cost is ${usd(f)}, the total cost at zero output, AND average variable cost at ${qAsk} units = (${usd(tc(qAsk))} − ${usd(f)}) ÷ ${qAsk} = ${usd((tc(qAsk) - f) / qAsk)}.`,
          ],
          sample: `Fixed cost is ${usd(f)} because that is the cost when output is zero. At ${qAsk} units variable cost is ${usd(tc(qAsk))} − ${usd(f)} = ${usd(tc(qAsk) - f)}, so average variable cost is ${usd((tc(qAsk) - f) / qAsk)}.`,
        },
        {
          label: "(b)",
          prompt: `Calculate the marginal cost of the ${ORD[qAsk - 1]} unit and the average total cost at ${qAsk} units.`,
          guide: [
            `1 point: marginal cost = ${usd(tc(qAsk))} − ${usd(tc(qAsk - 1))} = ${usd(tc(qAsk) - tc(qAsk - 1))} AND average total cost = ${usd(tc(qAsk))} ÷ ${qAsk} = ${usd(tc(qAsk) / qAsk)}.`,
          ],
          sample: `The ${ORD[qAsk - 1]} unit raises total cost from ${usd(tc(qAsk - 1))} to ${usd(tc(qAsk))}, so marginal cost is ${usd(tc(qAsk) - tc(qAsk - 1))}. Average total cost is ${usd(tc(qAsk))} ÷ ${qAsk} = ${usd(tc(qAsk) / qAsk)}.`,
        },
        {
          label: "(c)",
          prompt: `At the market price of ${usd(price)}, what quantity maximizes profit? Calculate the profit.`,
          guide: [
            `1 point: ${q0} units, because the marginal cost of unit ${q0} is ${usd(tc(q0) - tc(q0 - 1))}, which equals the price (and unit ${q0 + 1} costs ${usd(tc(q0 + 1) - tc(q0))}).`,
            `1 point: profit = ${usd(price)} × ${q0} − ${usd(tc(q0))} = ${usd(profit)}.`,
          ],
          sample: `The firm produces ${q0} units, because that unit's marginal cost of ${usd(tc(q0) - tc(q0 - 1))} equals the price while the next unit would cost ${usd(tc(q0 + 1) - tc(q0))}. Profit is ${usd(price * q0)} − ${usd(tc(q0))} = ${usd(profit)}.`,
        },
        {
          label: "(d)",
          prompt: `Suppose the price falls to ${usd(low)}. Should the firm produce or shut down in the short run? Explain.`,
          guide: [`1 point: shut down, because the price ${usd(low)} is below the average variable cost at every output (the lowest is above ${usd(a)}), so it cannot cover variable cost and would lose less by losing only the ${usd(f)} fixed cost.`],
          sample: `The firm should shut down. A price of ${usd(low)} is lower than average variable cost at every output, so revenue does not cover variable cost, and shutting down limits the loss to the fixed cost of ${usd(f)}.`,
        },
      ].concat([
        {
          label: "(e)",
          prompt: `Explain why the marginal cost curve rises as output increases in this table.`,
          guide: ["1 point: diminishing marginal returns, because with a fixed input each added unit of output requires more of the variable input, so it costs more."],
          sample: `With a fixed input in the short run, each additional unit of output needs more variable input because of diminishing marginal returns, so the marginal cost of each unit is higher than the one before.`,
        },
      ]),
    };
  },
};

// ---------------------------------------------------------------- income distribution
const incomeDistribution: ApFrqTemplate = {
  id: "micf-income-distribution",
  skill: SK_CONCEPT,
  make: (r) => {
    const s1 = r.pick([3, 4, 5, 6]);
    const s2 = s1 + r.pick([4, 5, 6]);
    const s3 = s2 + r.pick([5, 6, 7]);
    const s4 = s3 + r.pick([6, 7, 8]);
    const s5 = 100 - s1 - s2 - s3 - s4;
    if (s5 <= s4) throw new Error("order");
    const total = r.pick([20, 40, 50]);
    const g = r.pick([0.25, 0.3, 0.35, 0.4, 0.45]);
    const area = g * total;
    if (!Number.isInteger(area)) throw new Error("clean");
    const place = r.pick(["Norvale", "Tamarind Isles", "Westerland", "Kestrel Union", "Redmark"]);
    const shares = [s1, s2, s3, s4, s5];
    return {
      skill: SK_CONCEPT,
      title: `Income inequality in ${place}`,
      stimulus: stim(
        `micf-inc-${shares.join("-")}-${area}`,
        `Income shares in ${place}`,
        [`The table shows the share of total income received by each fifth of households in ${place}, from poorest to richest. On the country's Lorenz-curve diagram, the area between the line of equality and the Lorenz curve is ${area} square units, and the whole area below the line of equality is ${total} square units.`],
        { caption: "Share of total income", headers: ["Fifth of households", "Poorest", "Second", "Middle", "Fourth", "Richest"], rows: [["Share (%)", ...shares.map(String)]] },
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the share of total income received by the poorest 60 percent of households.`,
          guide: [`1 point: ${s1} + ${s2} + ${s3} = ${s1 + s2 + s3}%.`],
          sample: `The poorest 60 percent are the first three fifths, so their share is ${s1} + ${s2} + ${s3} = ${s1 + s2 + s3}% of income.`,
        },
        {
          label: "(b)",
          prompt: `Calculate the ratio of the richest fifth's income share to the poorest fifth's income share.`,
          guide: [`1 point: ${s5} ÷ ${s1} = ${num(s5 / s1)}.`],
          sample: `The richest fifth receives ${s5}% and the poorest fifth ${s1}%, so the ratio is ${s5} ÷ ${s1} = ${num(s5 / s1)}.`,
        },
        {
          label: "(c)",
          prompt: `Calculate the Gini coefficient for ${place} and explain what a Gini coefficient closer to 1 would mean.`,
          guide: [
            `1 point: Gini = ${area} ÷ ${total} = ${num(g)}.`,
            "1 point: a value closer to 1 means greater inequality, with the Lorenz curve farther from the line of equality.",
          ],
          sample: `The Gini coefficient is the area between the curves over the whole area, ${area} ÷ ${total} = ${num(g)}. A coefficient nearer to 1 would mean income is more unequal and the Lorenz curve bows farther from the line of equality.`,
        },
        {
          label: "(d)",
          prompt: `Suppose ${place} introduces a progressive income tax and uses the revenue for transfers to low-income households. Explain how this would change the Lorenz curve and the Gini coefficient.`,
          guide: ["1 point: the Lorenz curve moves toward the line of equality AND the Gini coefficient falls, because the lower fifths' income shares rise and the top fifth's share falls."],
          sample: `Taxing high incomes and transferring to low incomes raises the poorest groups' shares and lowers the richest group's share. The Lorenz curve moves closer to the line of equality, and the Gini coefficient falls.`,
        },
      ].concat([
        {
          label: "(e)",
          prompt: `Identify one economic cost that a government might face when it tries to reduce inequality with higher marginal tax rates.`,
          guide: ["1 point: identifies a valid tradeoff, such as weaker incentives to work, save, or invest, which can lower output, linked to the higher tax rate."],
          sample: `Higher marginal tax rates reduce the reward for working extra hours or investing, so people may work or invest less, which lowers total output even as inequality falls.`,
        },
      ]),
    };
  },
};

// ---------------------------------------------------------------- monopsony
const monopsony: ApFrqTemplate = {
  id: "micf-monopsony",
  skill: SK_MODEL,
  make: (r) => {
    const bd = r.pick([1, 2, 3]);
    const lm = r.pick([4, 6, 8, 10, 12]);
    const a = r.pick([4, 6, 8]);
    const mfc = a + 2 * bd * lm;
    const c = mfc + bd * lm;
    const lc = (3 * lm) / 2;
    const wm = a + bd * lm;
    const wc = a + bd * lc;
    const town = r.pick(["Millbrook", "Pinecrest", "Ashby Flats", "Greywater"]);
    const employer = r.pick(["a mining company", "a poultry processing plant", "a regional hospital", "a lumber mill"]);
    return {
      skill: SK_MODEL,
      title: `The only employer in ${town}`,
      stimulus: stim(
        `micf-monop-${a}-${bd}-${lm}`,
        `Labor market in ${town}`,
        [`${employer[0]!.toUpperCase()}${employer.slice(1)} is the only employer of workers in ${town}. The labor supply curve it faces is W = ${a} + ${co(bd)}L and its marginal revenue product curve is MRP = ${c} − ${co(bd)}L, where W is the hourly wage in dollars and L is the number of workers in hundreds.`],
      ),
      parts: [
        {
          label: "(a)",
          prompt: `Write the equation for the employer's marginal factor cost of labor and explain why it lies above the labor supply curve.`,
          guide: [
            `1 point: MFC = ${a} + ${2 * bd}L AND explains that hiring another worker means raising the wage for all of its workers, so the extra cost exceeds the wage.`,
          ],
          sample: `Total labor cost is (${a} + ${co(bd)}L) × L, so marginal factor cost is ${a} + ${2 * bd}L. It lies above supply because hiring one more worker means paying that higher wage to everyone already employed.`,
        },
        {
          label: "(b)",
          prompt: `Calculate the number of workers the employer hires and the wage it pays.`,
          guide: [
            `1 point: sets MRP = MFC: ${c} − ${co(bd)}L = ${a} + ${2 * bd}L, so L = ${lm} hundred workers.`,
            `1 point: the wage is read from the supply curve: W = ${a} + ${bd} × ${lm} = ${usd(wm)}.`,
          ],
          sample: `The employer hires where MRP equals MFC: ${c} − ${co(bd)}L = ${a} + ${2 * bd}L, which gives L = ${lm} hundred workers. It pays only what the supply curve requires at that quantity, ${a} + ${bd} × ${lm} = ${usd(wm)}.`,
        },
        {
          label: "(c)",
          prompt: `Calculate the employment and wage that would result in a perfectly competitive labor market with the same supply and MRP curves.`,
          guide: [
            `1 point: sets MRP = supply: ${c} − ${co(bd)}L = ${a} + ${co(bd)}L, so L = ${num(lc)} hundred workers, and wage = ${a} + ${bd} × ${num(lc)} = ${usd(wc)}.`,
          ],
          sample: `With competitive hiring, firms hire until MRP equals the wage on the supply curve: ${c} − ${co(bd)}L = ${a} + ${co(bd)}L, so L = ${num(lc)} hundred workers at a wage of ${usd(wc)}.`,
        },
        {
          label: "(d)",
          prompt: `Compare the monopsony outcome with the competitive outcome and explain what a minimum wage set at ${usd(wc)} would do to employment in the monopsony.`,
          guide: [`1 point: the monopsony hires fewer workers (${lm} versus ${num(lc)} hundred) at a lower wage (${usd(wm)} versus ${usd(wc)}), and a minimum wage of ${usd(wc)} would raise employment to ${num(lc)} hundred because the firm then pays ${usd(wc)} for every worker and hires until MRP equals that wage.`],
          sample: `The monopsony employs ${lm} hundred workers at ${usd(wm)}, less than the ${num(lc)} hundred workers and ${usd(wc)} wage in competition. A minimum wage of ${usd(wc)} removes the incentive to hold back hiring, so employment would rise to ${num(lc)} hundred.`,
        },
      ].concat([
        {
          label: "(e)",
          prompt: `Calculate the gap between the marginal revenue product and the wage at the monopsony's employment level.`,
          guide: [`1 point: MRP = ${c} − ${bd} × ${lm} = ${usd(mfc)}, so the gap above the wage ${usd(wm)} is ${usd(mfc - wm)}.`],
          sample: `At ${lm} hundred workers the marginal revenue product is ${c} − ${bd} × ${lm} = ${usd(mfc)}, while the wage is ${usd(wm)}, so workers are paid ${usd(mfc - wm)} less than the value of what they add.`,
        },
      ]),
    };
  },
};

// ---------------------------------------------------------------- market shocks
const marketShocks: ApFrqTemplate = {
  id: "micf-market-shocks",
  skill: SK_MODEL,
  make: (r) => {
    const product = r.pick([
      "electric scooters", "bottled sparkling water", "cotton T-shirts", "fresh blueberries", "laptop computers",
      "protein bars", "tablet computers", "canvas tote bags",
    ]);
    const demandEvents: [string, number][] = [
      [`the price of a substitute for ${product} rises`, 1],
      [`consumers' incomes rise and ${product} is a normal good`, 1],
      [`a popular influencer begins to promote ${product}`, 1],
      [`the price of a complement to ${product} rises`, -1],
      [`news reports link ${product} to a safety problem`, -1],
      [`the price of a substitute for ${product} falls`, -1],
    ];
    const supplyEvents: [string, number][] = [
      [`a new technology lowers the cost of producing ${product}`, 1],
      [`the price of a key input falls`, 1],
      [`more firms enter the market for ${product}`, 1],
      [`a new tax is placed on every unit produced`, -1],
      [`the price of a key input rises`, -1],
      [`a drought or factory fire reduces producers' capacity`, -1],
    ];
    const [dEv, dDir] = r.pick(demandEvents);
    const [sEv, sDir] = r.pick(supplyEvents);
    const dw = dDir > 0 ? "increases" : "decreases";
    const sw = sDir > 0 ? "increases" : "decreases";
    const dSide = dDir > 0 ? "right" : "left";
    const sSide = sDir > 0 ? "right" : "left";
    const sameDir = dDir === sDir;
    const qDet = sameDir;
    const qWord = dDir > 0 ? "increases" : "decreases";
    const pWord = dDir > 0 ? "increases" : "decreases";
    const order = r.int(0, 1) === 0;
    return {
      skill: SK_MODEL,
      title: `Two events in the market for ${product}`,
      intro: `The market for ${product} is perfectly competitive and initially in equilibrium. In the same month, two events occur: ${order ? dEv : sEv}, and ${order ? sEv : dEv}.`,
      parts: [
        {
          label: "(a)",
          prompt: `Explain how the event "${dEv}" affects either demand or supply, and in which direction.`,
          guide: [`1 point: demand ${dw} (the demand curve shifts to the ${dSide}), because the event changes buyers' willingness or ability to buy at every price.`],
          sample: `This event changes the demand for ${product}. Demand ${dw}, so the demand curve shifts to the ${dSide}, because buyers now want ${dDir > 0 ? "more" : "less"} at every price.`,
        },
        {
          label: "(b)",
          prompt: `Explain how the event "${sEv}" affects either demand or supply, and in which direction.`,
          guide: [`1 point: supply ${sw} (the supply curve shifts to the ${sSide}), because the event changes producers' costs or the number of producers at every price.`],
          sample: `This event changes the supply of ${product}. Supply ${sw}, shifting the supply curve to the ${sSide}, because it changes what producers are willing to offer at every price.`,
        },
        {
          label: "(c)",
          prompt: `Draw a correctly labeled graph of the market for ${product} showing the original equilibrium and the new curves after both events. Label the original and new price and quantity.`,
          guide: ["1 point: a graph with price on the vertical axis and quantity on the horizontal axis, original demand and supply curves crossing at labeled P1 and Q1, the demand and supply curves each shifted in the correct direction (D2 and S2), and the new equilibrium labeled P2 and Q2."],
          sample: `I draw price against quantity with D1 and S1 meeting at P1 and Q1. D shifts to ${dSide} to D2 and S shifts to ${sSide} to S2, and the new curves meet at P2 and Q2, which I label.`,
        },
        {
          label: "(d)",
          prompt: `Which of equilibrium price and equilibrium quantity can you predict with certainty, and in what direction does it change?`,
          guide: [
            sameDir
              ? `1 point: the equilibrium ${dDir > 0 ? "quantity increases" : "quantity decreases"}, because both curves shift in a way that ${dDir > 0 ? "raises" : "lowers"} the quantity traded.`
              : `1 point: the equilibrium ${dDir > 0 ? "price increases" : "price decreases"}, because the demand shift ${dDir > 0 ? "raises" : "lowers"} the price and the supply shift pushes the price the same way.`,
          ],
          sample: sameDir
            ? `The quantity can be predicted: it ${qWord}, since both the demand and supply shifts move quantity the same way.`
            : `The price can be predicted: it ${pWord}, since both shifts push the price in the same direction.`,
        },
        {
          label: "(e)",
          prompt: `Explain why the other variable's change cannot be determined without more information.`,
          guide: [
            sameDir
              ? "1 point: the demand shift pushes the price in one direction and the supply shift pushes it in the opposite direction, so the net change depends on the relative sizes of the shifts."
              : "1 point: the demand shift pushes the quantity in one direction and the supply shift pushes it in the opposite direction, so the net change depends on the relative sizes of the shifts.",
          ],
          sample: sameDir
            ? `The price effect is uncertain because the demand shift moves price one way and the supply shift moves it the other way. The net effect depends on which shift is larger.`
            : `The quantity effect is uncertain because the demand shift moves quantity one way and the supply shift moves it the other way. The net effect depends on which shift is larger.`,
        },
      ],
    };
  },
};

const TRIM_E = new Set([
  "micf-game-theory", "micf-rent-control", "micf-public-good", "micf-monopolistic-competition",
  "micf-income-distribution", "micf-cost-curves", "micf-monopsony",
]);

/** Draws again when a random draw gives unclean numbers, so every seed yields a question. */
const retrying = (t: ApFrqTemplate): ApFrqTemplate => ({
  ...t,
  make: (r) => {
    let last: unknown;
    for (let i = 0; i < 80; i++) {
      try {
        const q = t.make(r);
        // Short questions are worth five points: drop the optional sixth-point part of these.
        return TRIM_E.has(t.id) ? { ...q, parts: q.parts.filter((p) => p.label !== "(e)") } : q;
      } catch (e) {
        last = e;
      }
    }
    throw last;
  },
});

export const MICROECONOMICS_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [],
  frqTemplates: [
    competitiveFirm,
    monopoly,
    laborDemand,
    externality,
    taxAndCeiling,
    comparativeAdvantage,
    gameTheory,
    elasticity,
    rentControl,
    publicGood,
    monopolisticCompetition,
    costCurves,
    incomeDistribution,
    monopsony,
    marketShocks,
  ].map(retrying),
};
