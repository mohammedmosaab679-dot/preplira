import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Microeconomics Section I: 60 multiple-choice questions modelled on the CED units (basic
 * concepts, supply and demand, production and perfect competition, imperfect competition, factor
 * markets, market failure). Seeded templates carry the computations; written items carry graph
 * reading, definitions of the models and policy reasoning. Every firm and market is invented.
 */

// ---------- helpers ----------

const group = (s: string) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** Plain number with a true minus sign, at most `d` decimals. */
function num(x: number, d = 2): string {
  const v = Number(x.toFixed(d));
  const [i, f] = String(Math.abs(v)).split(".");
  return (v < 0 ? "−" : "") + group(i!) + (f ? "." + f : "");
}

/** Dollars: whole amounts without cents, otherwise two decimals. */
function usd(x: number): string {
  const v = Math.round(x * 100) / 100;
  const a = Math.abs(v);
  const s = Number.isInteger(a) ? String(a) : a.toFixed(2);
  const [i, f] = s.split(".");
  return (v < 0 ? "−" : "") + "$" + group(i!) + (f ? "." + f : "");
}

type Made = ReturnType<ApMcqTemplate["make"]>;

function made(
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Made {
  const all = [answer, ...wrong].map((c) => c.trim());
  if (new Set(all).size !== 4) throw new Error("repeated choice");
  return { prompt, answer, wrong, explanation, ...(passage ? { passage } : {}) };
}

/** Draws again (up to a dozen times) when a random draw makes two choices collide. */
const tpl = (id: string, skill: string, make: ApMcqTemplate["make"]): ApMcqTemplate => ({
  id,
  skill,
  make: (r) => {
    let last: unknown;
    for (let tries = 0; tries < 14; tries++) {
      try {
        return make(r);
      } catch (error) {
        last = error;
      }
    }
    throw last;
  },
});

const SK_BASIC = "Basic economic concepts";
const SK_SD = "Supply and demand";
const SK_COST = "Production, cost, and perfect competition";
const SK_IMP = "Imperfect competition";
const SK_FAC = "Factor markets";
const SK_FAIL = "Market failure and the role of government";

const ORD = ["first", "second", "third", "fourth", "fifth", "sixth"];
const GOODS = [
  "wool scarves", "ceramic mugs", "bicycle helmets", "spiral notebooks", "scented candles",
  "phone chargers", "garden hoses", "skateboards", "umbrellas", "desk lamps", "backpacks",
  "bookshelves", "yoga mats", "picture frames", "soccer balls", "kitchen timers",
];
const PAIRS: [string, string][] = [
  ["loaves of bread", "scarves"], ["bowls", "mugs"], ["bushels of apples", "bushels of pears"],
  ["chairs", "tables"], ["essays", "lab reports"], ["pounds of coffee", "pounds of tea"],
  ["jackets", "sweaters"], ["tiles", "bricks"], ["kayaks", "paddles"], ["tomato crates", "pepper crates"],
];
const NATIONS: [string, string][] = [
  ["Veltria", "Norwand"], ["Arbeya", "Tolmark"], ["Sundara", "Kelvane"], ["Orlith", "Maribel"],
  ["Daskor", "Pelmont"], ["Ximber", "Ravenna"],
];
const FIRM_A = ["Harbor", "Summit", "Willow", "Cobalt", "Juniper", "Meridian", "Granite", "Lantern"];
const FIRM_B = ["Bakery", "Cycles", "Printing", "Candle Works", "Textiles", "Pottery", "Brewing", "Tools"];
const firmName = (r: ApRandom) => `${r.pick(FIRM_A)} ${r.pick(FIRM_B)}`;

/** A linear market with whole-number equilibrium: demand P = a − bQ, supply P = c + dQ. */
function market(r: ApRandom) {
  const b = r.pick([1, 2, 3]);
  const d = r.pick([1, 2, 3]);
  const Q = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
  const c = r.pick([2, 4, 6, 8, 10]);
  return { a: c + (b + d) * Q, b, c, d, Q, P: c + d * Q };
}
const co = (k: number) => (k === 1 ? "" : String(k));
const demandText = (m: { a: number; b: number }) => `P = ${m.a} − ${co(m.b)}Q`;
const supplyText = (m: { c: number; d: number }) => `P = ${m.c} + ${co(m.d)}Q`;

// ---------- templates: basic concepts ----------

const oppCost = tpl("mic-opp-cost", SK_BASIC, (r) => {
  const [x, y] = r.pick(PAIRS);
  const a = r.pick([4, 6, 8, 10, 12, 16]);
  const o = r.pick([0.5, 1.5, 2, 2.5, 3, 4]);
  const h = r.pick([1, 2, 3, 4]);
  const b = a * o;
  const hours = h === 1 ? "one hour" : `${h} hours`;
  return made(
    `In ${hours}, a worker at a small workshop can make ${a * h} ${x} or ${b * h} ${y}, but not both. What is the opportunity cost of making one of the ${x}?`,
    `${num(o)} ${y}`,
    [`${num(1 / o)} ${y}`, `${b * h} ${y}`, `${a * h} ${y}`],
    `Giving up ${b * h} ${y} to make ${a * h} ${x} means each one of the ${x} costs ${b * h}/${a * h} = ${num(o)} ${y}. Inverting the ratio, or quoting the total given up, answers a different question.`,
  );
});

const compAdvantage = tpl("mic-comp-advantage", SK_BASIC, (r) => {
  const [x, y] = r.pick(PAIRS);
  const [n1, n2] = r.pick(NATIONS);
  const x1 = r.pick([6, 8, 9, 10, 12, 15]);
  const y1 = r.pick([6, 8, 9, 10, 12, 15]);
  const x2 = r.pick([2, 3, 4, 5, 6]);
  const y2 = r.pick([2, 3, 4, 5, 6]);
  if (x1 * y2 === x2 * y1) throw new Error("same ratio");
  const n1X = x1 * y2 > x2 * y1;
  const key = n1X ? `${n1} in ${x} and ${n2} in ${y}` : `${n1} in ${y} and ${n2} in ${x}`;
  const alt = n1X ? `${n1} in ${y} and ${n2} in ${x}` : `${n1} in ${x} and ${n2} in ${y}`;
  const [lowX, lowY] = n1X ? [n1, n2] : [n2, n1];
  return made(
    `In one day of labor, ${n1} can produce either ${x1} ${x} or ${y1} ${y}, and ${n2} can produce either ${x2} ${x} or ${y2} ${y}. Which statement correctly states each nation's comparative advantage?`,
    key,
    [alt, `${n1} in both ${x} and ${y}, because it produces more of each`, `${n2} in both ${x} and ${y}, because its labor is cheaper`],
    `${lowX} gives up less ${y} per unit of ${x} than ${lowY} does, so it has the comparative advantage in ${x}, and the other nation has it in ${y}. Producing more of both goods is absolute advantage and cannot give one nation comparative advantage in both.`,
  );
});

const marginalAnalysis = tpl("mic-marginal-analysis", SK_BASIC, (r) => {
  const mb0 = r.pick([40, 45, 50, 55, 60, 70]);
  const mbStep = r.pick([5, 6, 8, 10]);
  const mc0 = r.pick([6, 8, 10, 12]);
  const mcStep = r.pick([4, 5, 6, 8]);
  const things = r.pick([
    ["a city", "hours of street cleaning", "per hour"],
    ["a student club", "evenings of tutoring offered", "per evening"],
    ["a clinic", "extra appointment slots", "per slot"],
    ["a farm stand", "hours open on weekends", "per hour"],
    ["a park district", "miles of trail resurfaced", "per mile"],
  ]);
  const mb = Array.from({ length: 6 }, (_, i) => mb0 - mbStep * i);
  const mc = Array.from({ length: 6 }, (_, i) => mc0 + mcStep * i);
  if (mb.some((v, i) => v === mc[i])) throw new Error("tie");
  let q = 0;
  while (q < 6 && mb[q]! > mc[q]!) q++;
  if (q < 2 || q > 4) throw new Error("range");
  return made(
    `${things[0]![0]!.toUpperCase()}${things[0]!.slice(1)} is choosing how many ${things[1]} to provide. The marginal benefit (in dollars ${things[2]}) of the first through sixth unit is ${mb.join(", ")}, and the marginal cost is ${mc.join(", ")}. To maximize net benefit, how many units should it provide?`,
    `${q}`,
    [`${q + 1}`, `${q - 1}`, "6"],
    `Net benefit rises as long as the marginal benefit of the next unit exceeds its marginal cost, which holds through unit ${q} and fails for unit ${q + 1}. Stopping earlier forgoes net gains and going further adds units that cost more than they yield.`,
  );
});

const termsOfTrade = tpl("mic-terms-of-trade", SK_BASIC, (r) => {
  const [x, y] = r.pick(PAIRS);
  const [n1, n2] = r.pick(NATIONS);
  const p = r.pick([1, 1.5, 2, 2.5, 3, 4]);
  const gap = r.pick([2, 2.5, 3, 3.5, 4]);
  const q = p + gap;
  const pr = p + r.pick([0.5, 1, 1.5, 2]);
  if (pr >= q - 0.4) throw new Error("range");
  return made(
    `For ${n1}, making one more unit of ${x} means giving up ${num(p)} ${y}; for ${n2} it means giving up ${num(q)} ${y}. The two nations can specialize and trade. Which price, in ${y} per unit of ${x}, leaves both nations better off?`,
    `${num(pr)} ${y}`,
    [`${num(p - 0.5)} ${y}`, `${num(q + 0.5)} ${y}`, `${num(p)} ${y}`],
    `Trade helps both only at a price between the two opportunity costs, ${num(p)} and ${num(q)}. At ${num(p)} the low-cost nation gains nothing, and outside the range one of the two nations would do better making the good itself.`,
  );
});

const econProfit = tpl("mic-econ-profit", SK_BASIC, (r) => {
  const rev = r.pick([180, 200, 240, 260, 300, 340, 420, 480]) * 1000;
  const exp = rev * r.pick([0.4, 0.5, 0.6]);
  const imp = r.pick([30, 40, 50, 60, 75, 90]) * 1000;
  const ecP = rev - exp - imp;
  const name = firmName(r);
  return made(
    `${name} earned total revenue of ${usd(rev)} last year and paid ${usd(exp)} in wages, rent, and supplies. Its owner gave up a ${usd(imp)} salary elsewhere to run it. What is the firm's economic profit?`,
    usd(ecP),
    [usd(rev - exp), usd(rev - imp), usd(rev - exp + imp)],
    `Economic profit subtracts both explicit costs (${usd(exp)}) and the implicit cost of the owner's forgone salary (${usd(imp)}) from revenue, giving ${usd(ecP)}. Counting only the explicit costs gives accounting profit, which overstates the return.`,
  );
});

// ---------- templates: supply and demand ----------

const pedMidpoint = tpl("mic-ped-midpoint", SK_SD, (r) => {
  const avgP = r.pick([8, 10, 12, 16, 20, 24, 40]);
  const pct = r.pick([0.1, 0.2, 0.25, 0.4]);
  const e = r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3]);
  const avgQ = r.pick([100, 200, 300, 400, 500, 800]);
  const dP = avgP * pct;
  const dQ = avgQ * e * pct;
  if (!Number.isInteger(dP * 2) || !Number.isInteger(dQ) || dQ % 2) throw new Error("clean");
  const p1 = avgP - dP / 2;
  const p2 = avgP + dP / 2;
  const q1 = avgQ + dQ / 2;
  const q2 = avgQ - dQ / 2;
  const good = r.pick(GOODS);
  const endpoint = dQ / q1 / (dP / p1);
  return made(
    `When the price of ${good} rises from ${usd(p1)} to ${usd(p2)}, the quantity demanded falls from ${q1} to ${q2} per week. Using the midpoint method, what is the absolute value of the price elasticity of demand?`,
    num(e),
    [num(endpoint), num(1 / e), num(dQ / dP)],
    `Midpoint percent changes are ${num(dQ)}/${avgQ} for quantity and ${num(dP)}/${avgP} for price, a ratio of ${num(e)}. Using the starting values as the base, inverting the ratio, or dividing the raw changes each miss the midpoint definition.`,
  );
});

const totalRevenue = tpl("mic-total-revenue", SK_SD, (r) => {
  const good = r.pick(GOODS);
  const e = r.pick([0.3, 0.4, 0.6, 0.7, 1.4, 1.6, 2.2, 3]);
  const pct = r.pick([5, 8, 10, 12, 15, 20]);
  const raise = r.int(0, 1) === 0;
  const p = r.pick([6, 8, 10, 12, 15, 20]);
  const q = r.pick([200, 300, 400, 500, 600]);
  const larger = e > 1;
  const up = raise !== larger ? true : false;
  const rev = up ? "increases" : "decreases";
  const cmp = larger ? "larger" : "smaller";
  const mk = (u: boolean, c: string) =>
    `Total revenue ${u ? "increases" : "decreases"}, because the percent change in quantity demanded is ${c} than the percent change in price`;
  return made(
    `A shop sells ${q} ${good} per week at ${usd(p)} each. The price elasticity of demand for ${good} is ${e} in absolute value in this range. If the shop ${raise ? "raises" : "lowers"} the price by ${pct}%, what happens to its total revenue?`,
    mk(up, cmp),
    [mk(!up, cmp), mk(up, larger ? "smaller" : "larger"), mk(!up, larger ? "smaller" : "larger")],
    `Demand is ${larger ? "elastic" : "inelastic"}, so quantity moves by a ${cmp} percentage than price, and a price ${raise ? "increase" : "cut"} makes revenue ${rev === "increases" ? "rise" : "fall"}. The other statements pair the wrong direction with the wrong comparison of the percent changes.`,
  );
});

const crossPrice = tpl("mic-cross-price", SK_SD, (r) => {
  const [x, y] = r.pick([["coffee", "tea"], ["bicycles", "helmets"], ["streaming subscriptions", "movie tickets"], ["butter", "margarine"], ["printers", "ink cartridges"], ["train tickets", "bus tickets"], ["tennis rackets", "tennis balls"]]);
  const dy = r.pick([5, 10, 20]);
  const k = r.pick([0.4, 0.5, 0.8, 1.5, 2, 2.5]);
  const sign = r.int(0, 1) === 0 ? 1 : -1;
  const e = sign * k;
  const dx = e * dy;
  if (!Number.isInteger(dx)) throw new Error("clean");
  const rel = e > 0 ? "substitutes" : "complements";
  const opp = e > 0 ? "complements" : "substitutes";
  return made(
    `When the price of ${y} rises ${dy}%, the quantity demanded of ${x} ${dx > 0 ? "rises" : "falls"} ${Math.abs(dx)}%. What are the cross-price elasticity of demand and the relationship between the two goods?`,
    `${num(e)}; ${rel}`,
    [`${num(-e)}; ${opp}`, `${num(1 / e)}; ${rel}`, `${num(e)}; ${opp}`],
    `Cross-price elasticity is ${num(Math.abs(dx))}% divided by ${dy}% with the sign of the response to the other good's price, ${num(e)}. A ${e > 0 ? "positive" : "negative"} value means the goods are ${rel}, and a wrong sign flips the relationship.`,
  );
});

const incomeElasticity = tpl("mic-income-elasticity", SK_SD, (r) => {
  const good = r.pick(["restaurant meals", "used cars", "instant noodles", "organic produce", "store-brand cereal", "concert tickets", "bus passes", "vacation packages"]);
  const dI = r.pick([5, 10, 20]);
  const k = r.pick([-1.5, -0.5, 0.4, 0.5, 0.8, 1.5, 2, 2.5, 3]);
  const dQ = k * dI;
  if (!Number.isInteger(dQ)) throw new Error("clean");
  const cls = (e: number) => (e < 0 ? "inferior good" : e < 1 ? "normal good (a necessity)" : "normal good (a luxury)");
  const wrongCls = k < 0 ? "normal good (a luxury)" : "inferior good";
  return made(
    `When consumers' incomes rise ${dI}%, the quantity of ${good} demanded changes by ${dQ > 0 ? "+" : "−"}${Math.abs(dQ)}%. What is the income elasticity of demand, and how is the good classified?`,
    `${num(k)}; ${cls(k)}`,
    [`${num(-k)}; ${cls(-k)}`, `${num(1 / k)}; ${cls(1 / k)}`, `${num(k)}; ${wrongCls}`],
    `Income elasticity is ${num(Math.abs(dQ))}% over ${dI}% with the sign of the response, ${num(k)}, which classifies the good as ${k < 0 ? "an inferior good" : k < 1 ? "a normal good that is a necessity" : "a normal good that is a luxury"}. Sign errors or inverting the ratio lead to the other classifications.`,
  );
});

const equilibrium = tpl("mic-equilibrium", SK_SD, (r) => {
  const m = market(r);
  const good = r.pick(GOODS);
  const askQ = r.int(0, 1) === 0;
  const body = `The market for ${good} has demand ${demandText(m)} and supply ${supplyText(m)}, where P is in dollars and Q is in hundreds of units.`;
  return askQ
    ? made(
        `${body} What is the equilibrium quantity?`,
        `${m.Q} hundred`,
        [`${num((m.a - m.c) / m.b)} hundred`, `${num((m.a - m.c) / m.d)} hundred`, `${num((m.a + m.c) / (m.b + m.d))} hundred`],
        `Setting ${m.a} − ${co(m.b)}Q = ${m.c} + ${co(m.d)}Q gives ${m.b + m.d}Q = ${m.a - m.c}, so Q = ${m.Q}. Dividing by only one slope, or adding the intercepts, does not equate the two curves.`,
      )
    : made(
        `${body} What is the equilibrium price?`,
        usd(m.P),
        [usd(m.a), usd(m.c), usd((m.a + m.c) / 2)],
        `Quantity is ${m.Q}, found by setting the two prices equal, and substituting into supply gives ${m.c} + ${m.d} × ${m.Q} = ${m.P}. The intercepts are where the curves meet the price axis, not where they cross each other.`,
      );
});

const consumerSurplus = tpl("mic-consumer-surplus", SK_SD, (r) => {
  const b = r.pick([1, 2, 4, 5]);
  const q0 = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
  const p0 = r.pick([5, 8, 10, 12, 15, 20]);
  const g = b * q0;
  const cs = (g * q0) / 2;
  if (!Number.isInteger(cs)) throw new Error("clean");
  const a = p0 + g;
  return made(
    `The demand for guided museum tours is P = ${a} − ${co(b)}Q, where P is in dollars and Q is tours per day. If the market price is ${usd(p0)}, what is consumer surplus per day?`,
    usd(cs),
    [usd(cs * 2), usd(((a * q0) / 2)), usd(p0 * q0)],
    `At ${usd(p0)} buyers purchase ${q0} tours, and consumer surplus is the triangle with base ${q0} and height ${a} − ${p0} = ${g}, which is ${usd(cs)}. Omitting the one-half, using the intercept as the height, or computing revenue gives the other amounts.`,
  );
});

const producerSurplus = tpl("mic-producer-surplus", SK_SD, (r) => {
  const d = r.pick([1, 2, 4, 5]);
  const q0 = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
  const c = r.pick([2, 4, 6, 8, 10]);
  const p0 = c + d * q0;
  const ps = (d * q0 * q0) / 2;
  if (!Number.isInteger(ps)) throw new Error("clean");
  return made(
    `The supply of home-baked loaves is P = ${c} + ${co(d)}Q, where P is in dollars and Q is loaves per day. At a market price of ${usd(p0)}, what is producer surplus per day?`,
    usd(ps),
    [usd(ps * 2), usd((p0 * q0) / 2), usd(p0 * q0)],
    `At ${usd(p0)} sellers supply ${q0} loaves, and producer surplus is the triangle between the price and the supply curve with height ${p0} − ${c} = ${d * q0} and base ${q0}, or ${usd(ps)}. Revenue and the doubled area both ignore the one-half.`,
  );
});

const taxIncidence = tpl("mic-tax-incidence", SK_SD, (r) => {
  const m = market(r);
  const k = r.pick([1, 2]);
  if (m.Q <= k + 1) throw new Error("range");
  const t = k * (m.b + m.d);
  const good = r.pick(GOODS);
  return made(
    `In the market for ${good}, demand is ${demandText(m)} and supply is ${supplyText(m)}. The government places a tax of ${usd(t)} per unit on sellers. How much of the tax per unit is borne by consumers?`,
    usd(m.b * k),
    [usd(t / 2), usd(m.d * k), usd(t)],
    `The tax lowers quantity by ${k} and raises the price buyers pay by ${m.b} × ${k} = ${m.b * k}, so consumers bear ${usd(m.b * k)} per unit and sellers the other ${usd(m.d * k)}. An even split or full shifting ignores the slopes, and the seller share is the opposite side.`,
  );
});

const taxRevenue = tpl("mic-tax-revenue", SK_SD, (r) => {
  const m = market(r);
  const k = r.pick([1, 2]);
  if (m.Q <= k + 1) throw new Error("range");
  const t = k * (m.b + m.d);
  const rev = t * (m.Q - k);
  return made(
    `A market has demand ${demandText(m)} and supply ${supplyText(m)} (P in dollars, Q in thousands). A per-unit tax of ${usd(t)} is placed on producers. How much tax revenue, in thousands of dollars, does the government collect?`,
    num(rev),
    [num(t * m.Q), num(m.P * (m.Q - k)), num((t * k) / 2)],
    `The tax shrinks the market to ${m.Q} − ${k} = ${m.Q - k} thousand units, so revenue is ${t} × ${m.Q - k} = ${num(rev)}. Using the original quantity, the price, or the triangle of lost trade does not give the tax rectangle.`,
  );
});

const taxDwl = tpl("mic-tax-dwl", SK_SD, (r) => {
  const m = market(r);
  const k = r.pick([1, 2, 3]);
  if (m.Q <= k + 1) throw new Error("range");
  const t = k * (m.b + m.d);
  const dwl = (t * k) / 2;
  if (!Number.isInteger(dwl)) throw new Error("clean");
  return made(
    `In a market with demand ${demandText(m)} and supply ${supplyText(m)} (P in dollars, Q in units), the government levies a per-unit tax of ${usd(t)}. What is the deadweight loss from the tax?`,
    usd(dwl),
    [usd(t * k), usd(t * (m.Q - k)), usd((t * m.Q) / 2)],
    `Trade falls by ${k === 1 ? "1 unit" : `${k} units`}, and the lost surplus is a triangle with height ${t} and base ${k}, so the deadweight loss is ${usd(dwl)}. The full rectangle, the tax revenue, and a triangle on the original quantity all use the wrong base.`,
  );
});

const priceCeiling = tpl("mic-price-ceiling", SK_SD, (r) => {
  const m = market(r);
  const j = r.pick([1, 2]);
  if (m.Q <= m.b * j + 1) throw new Error("range");
  const pc = m.c + m.d * (m.Q - m.b * j);
  const qd = m.Q + m.d * j;
  const qs = m.Q - m.b * j;
  return made(
    `Rent for studio apartments follows demand ${demandText(m)} and supply ${supplyText(m)}, with P in hundreds of dollars and Q in thousands of apartments. The city caps rent at ${num(pc)} hundred dollars. How large is the resulting shortage, in thousands of apartments?`,
    num(qd - qs),
    [num(qd), num(m.d * j), num(m.b * j)],
    `At the cap buyers want ${qd} thousand and sellers offer ${qs} thousand, so the shortage is ${qd} − ${qs} = ${qd - qs}. The quantity demanded, or only one side's gap from equilibrium, does not measure the difference between the two.`,
  );
});

const priceFloor = tpl("mic-price-floor", SK_SD, (r) => {
  const m = market(r);
  const j = r.pick([1, 2]);
  if (m.Q <= m.d * j + 1) throw new Error("range");
  const pf = m.P + m.b * m.d * j;
  const qd = m.Q - m.d * j;
  const qs = m.Q + m.b * j;
  const good = r.pick(["wheat", "milk", "sugar", "almonds", "rice", "cotton"]);
  const buy = r.int(0, 1) === 0;
  const body = `The market for ${good} has demand ${demandText(m)} and supply ${supplyText(m)}, with P in dollars and Q in thousands of tons. The government sets a minimum price of ${usd(pf)}.`;
  const sur = qs - qd;
  return buy
    ? made(
        `${body} If it buys all of the surplus at the minimum price, how much does it spend, in thousands of dollars?`,
        num(pf * sur),
        [num(pf * qs), num(m.P * sur), num((pf - m.P) * sur)],
        `Buyers take ${qd} and farmers supply ${qs}, leaving a surplus of ${sur} thousand tons that the government buys at ${usd(pf)}, a cost of ${num(pf * sur)} thousand. Buying all the output, paying the equilibrium price, or counting only the price gap each give a different figure.`,
      )
    : made(
        `${body} How large is the surplus, in thousands of tons?`,
        num(sur),
        [num(qs), num(m.d * j), num(m.b * j)],
        `At the minimum price buyers want ${qd} and sellers supply ${qs}, so the surplus is ${sur}. The quantity supplied alone, or the rise in supply or fall in demand separately, are only parts of the gap.`,
      );
});

const incidenceElasticity = tpl("mic-incidence-elasticity", SK_SD, (r) => {
  const good = r.pick(GOODS);
  const ed = r.pick([0.3, 0.5, 0.8, 1.2, 1.8, 2.5]);
  const es = r.pick([0.4, 0.6, 1.0, 1.4, 2.0, 3.0]);
  if (ed === es) throw new Error("tie");
  const consumers = ed < es;
  const mk = (c: boolean, why: boolean) =>
    `${c ? "Consumers" : "Producers"} bear more of the tax, because ${why ? (c ? "demand" : "supply") : c ? "supply" : "demand"} is less elastic`;
  return made(
    `In the market for ${good}, the price elasticity of demand is ${ed} (in absolute value) and the price elasticity of supply is ${es} at the equilibrium. A per-unit tax is placed on sellers. Which statement describes who bears more of the tax?`,
    mk(consumers, true),
    [mk(!consumers, true), mk(consumers, false), mk(!consumers, false)],
    `The side with the smaller elasticity has fewer alternatives and bears the larger share, so with demand at ${ed} and supply at ${es}, ${consumers ? "consumers" : "producers"} bear more. The reasoning must point to the less elastic side, not the more elastic one.`,
  );
});

const minWage = tpl("mic-min-wage", SK_FAC, (r) => {
  const m = market(r);
  const j = r.pick([1, 2]);
  if (m.Q <= m.d * j + 1) throw new Error("range");
  const wm = m.P + m.b * m.d * j;
  const ld = m.Q - m.d * j;
  const ls = m.Q + m.b * j;
  const ask = r.int(0, 1) === 0;
  const body = `In a competitive labor market, labor demand is W = ${m.a} − ${co(m.b)}L and labor supply is W = ${m.c} + ${co(m.d)}L, where W is the hourly wage and L is in thousands of workers. The government sets a minimum wage of ${usd(wm)}.`;
  return ask
    ? made(
        `${body} How many workers (in thousands) are employed?`,
        num(ld),
        [num(m.Q), num(ls), num(ls - ld)],
        `Firms hire where the wage ${usd(wm)} meets labor demand, which is ${ld} thousand, fewer than the original ${m.Q}. The number willing to work, ${ls}, and the unemployment gap are different quantities.`,
      )
    : made(
        `${body} How many workers (in thousands) are unemployed as a result?`,
        num(ls - ld),
        [num(ld), num(ls), num(m.b * j)],
        `At ${usd(wm)} employers demand ${ld} thousand and ${ls} thousand want jobs, so ${ls - ld} thousand are unemployed. Employment itself, or the number of job seekers, is not the unemployed gap.`,
      );
});

// ---------- templates: production, cost, perfect competition ----------

const profitMaxTable = tpl("mic-profit-max-table", SK_COST, (r) => {
  const price = r.pick([10, 12, 14, 15, 18, 20, 24]);
  const f = r.pick([20, 30, 40, 50, 60]);
  const m1 = r.pick([4, 5, 6, 8]);
  const s = r.pick([2, 3, 4]);
  const mc = Array.from({ length: 6 }, (_, i) => m1 + s * i);
  if (mc.some((v) => v === price)) throw new Error("tie");
  const tc = [f];
  mc.forEach((v) => tc.push(tc[tc.length - 1]! + v));
  const q = mc.filter((v) => v < price).length;
  if (q < 3 || q > 5) throw new Error("range");
  const profit = price * q - tc[q]!;
  const profitNext = price * (q + 1) - tc[q + 1]!;
  const askQ = r.int(0, 1) === 0;
  const body = `A perfectly competitive firm faces a market price of ${usd(price)}. Its total cost of producing 0, 1, 2, 3, 4, 5, and 6 units is ${tc.map(usd).join(", ")}.`;
  return askQ
    ? made(
        `${body} To maximize profit, how many units should it produce?`,
        `${q}`,
        [`${q + 1}`, `${q - 1}`, "6"],
        `The firm expands while the price, which equals marginal revenue, covers the marginal cost of the next unit; unit ${q} costs ${usd(mc[q - 1]!)} and unit ${q + 1} costs ${usd(mc[q]!)}, above ${usd(price)}. Stopping short or going further lowers profit.`,
      )
    : made(
        `${body} What is the firm's maximum profit?`,
        usd(profit),
        [usd(price * q), usd(profit + f), usd(profitNext)],
        `The profit-maximizing output is ${q} units, where revenue ${usd(price * q)} minus total cost ${usd(tc[q]!)} equals ${usd(profit)}. Revenue alone and profit that ignores the fixed cost ${usd(f)} both overstate it, and the next unit adds less than it costs.`,
      );
});

const costCurves = tpl("mic-cost-curves", SK_COST, (r) => {
  const f = r.pick([20, 40, 60, 100, 120]);
  const a = r.pick([4, 6, 8, 10]);
  const b = r.pick([1, 2, 3]);
  const tc = (q: number) => f + a * q + b * q * q;
  const kind = r.pick(["mc", "atc", "avc"] as const);
  const g = `A firm's fixed cost is ${usd(f)}. Its total cost is ${usd(tc(4))} when it produces 4 units and ${usd(tc(5))} when it produces 5 units.`;
  if (kind === "mc")
    return made(
      `${g} What is the marginal cost of the fifth unit?`,
      usd(tc(5) - tc(4)),
      [usd(tc(5) / 5), usd((tc(5) - f) / 5), usd(tc(4) / 4)],
      `Marginal cost is the change in total cost from adding the fifth unit, ${usd(tc(5))} − ${usd(tc(4))} = ${usd(tc(5) - tc(4))}. Dividing total cost by quantity gives an average, not the cost of the last unit.`,
    );
  if (kind === "atc")
    return made(
      `${g} What is the average total cost at 5 units?`,
      usd(tc(5) / 5),
      [usd(tc(5) - tc(4)), usd((tc(5) - f) / 5), usd(tc(5))],
      `Average total cost is total cost over quantity, ${usd(tc(5))} ÷ 5 = ${usd(tc(5) / 5)}. The extra cost of the fifth unit is marginal cost, and removing the fixed cost first gives average variable cost.`,
    );
  return made(
    `${g} What is the average variable cost at 5 units?`,
    usd((tc(5) - f) / 5),
    [usd(tc(5) / 5), usd(tc(5) - tc(4)), usd(tc(5) - f)],
    `Variable cost at 5 units is ${usd(tc(5))} − ${usd(f)} = ${usd(tc(5) - f)}, so average variable cost is ${usd((tc(5) - f) / 5)}. Keeping the fixed cost in gives average total cost, and the total variable cost is not an average.`,
  );
});

const shutdown = tpl("mic-shutdown", SK_COST, (r) => {
  const q = r.pick([20, 40, 50, 80, 100]);
  const avc = r.pick([4, 5, 6, 8, 10, 12]);
  const afc = r.pick([3, 4, 5, 6]);
  const atc = avc + afc;
  const fc = afc * q;
  const kind = r.pick([1, 2, 3]);
  const price = kind === 1 ? atc + r.pick([1, 2, 3]) : kind === 2 ? avc + r.pick([1, 2]) : avc - r.pick([1, 2, 3]);
  if (price <= 0 || (kind === 2 && price >= atc)) throw new Error("range");
  const intro = `A perfectly competitive firm faces a market price of ${usd(price)}. At its output where marginal cost equals price, it produces ${q} units, with average total cost ${usd(atc)} and average variable cost ${usd(avc)}. What should it do in the short run?`;
  const loss = (atc - price) * q;
  const profit = (price - atc) * q;
  if (kind === 1)
    return made(
      intro,
      `Produce ${q} units and earn an economic profit of ${usd(profit)}`,
      [`Produce ${q} units and earn a profit of ${usd((price - avc) * q)}`, `Shut down and lose the fixed cost of ${usd(fc)}`, `Produce ${q} units and earn a profit equal to revenue of ${usd(price * q)}`],
      `Price exceeds average total cost, so profit per unit is ${usd(price - atc)} and total economic profit is ${usd(profit)}. Ignoring the fixed cost, or reporting revenue as profit, overstates it.`,
    );
  if (kind === 2)
    return made(
      intro,
      `Produce ${q} units and take a loss of ${usd(loss)}, which is less than the fixed cost of ${usd(fc)}`,
      [`Shut down, because price is below average total cost, and lose the fixed cost of ${usd(fc)}`, `Produce ${q} units and earn a profit of ${usd((price - avc) * q)}`, `Produce ${q} units and break even`],
      `Price is above average variable cost, so the revenue covers all variable cost and part of the fixed cost; the loss of ${usd(loss)} is smaller than the ${usd(fc)} lost by shutting down. Price below average total cost alone does not trigger shutdown.`,
    );
  return made(
    intro,
    `Shut down and lose only the fixed cost of ${usd(fc)}`,
    [`Produce ${q} units and take a loss of ${usd(loss)}`, `Produce ${q} units and break even`, `Shut down and lose ${usd(loss)}`],
    `Price is below average variable cost, so each unit sold fails to cover its variable cost and producing would lose more than the ${usd(fc)} fixed cost. Shutting down limits the loss to the fixed cost.`,
  );
});

const longRunCompetition = tpl("mic-long-run-competition", SK_COST, (r) => {
  const q = r.pick([20, 40, 50, 60, 100]);
  const atc = r.pick([6, 8, 10, 12, 15]);
  const diff = r.pick([1, 2, 3]);
  const profitable = r.int(0, 1) === 0;
  const price = profitable ? atc + diff : atc - Math.min(diff, atc - 2);
  if (price === atc) throw new Error("range");
  const good = r.pick(GOODS);
  const mk = (enter: boolean, falls: boolean) =>
    `Firms ${enter ? "enter" : "exit"} the market, supply ${enter ? "increases" : "decreases"}, and the price ${falls ? "falls" : "rises"} toward the minimum average total cost`;
  const profit = (price - atc) * q;
  return made(
    `Firms in the perfectly competitive market for ${good} sell at ${usd(price)}. A typical firm produces ${q} units at an average total cost of ${usd(atc)}, so it has an economic ${profit > 0 ? "profit" : "loss"} of ${usd(Math.abs(profit))}. What happens in the long run?`,
    mk(profitable, profitable),
    [mk(profitable, !profitable), mk(!profitable, !profitable), mk(!profitable, profitable)],
    `${profitable ? "Profit attracts entry, which shifts market supply right and pushes the price down" : "Losses push firms out, which shifts market supply left and pushes the price up"} until price equals the minimum average total cost and economic profit is zero. The direction of entry and the price movement must match.`,
  );
});

const minAtc = tpl("mic-min-atc", SK_COST, (r) => {
  const q0 = r.pick([4, 5, 6, 8, 10, 12]);
  const b = r.pick([1, 2, 3, 4, 5]);
  const f = b * q0 * q0;
  const ask = r.int(0, 1) === 0;
  const body = `Every firm in a perfectly competitive industry has total cost TC = ${f} + ${co(b)}q², where q is the firm's output and costs are in dollars.`;
  return ask
    ? made(
        `${body} What is the long-run equilibrium price?`,
        usd(2 * b * q0),
        [usd(b * q0), usd(f / q0), usd(2 * b * q0 * q0)],
        `Long-run price equals minimum average total cost. Setting marginal cost 2${co(b)}q equal to average total cost ${f}/q + ${co(b)}q gives q = ${q0}, so the price is 2 × ${b} × ${q0} = ${usd(2 * b * q0)}. The other values are one component of average cost or a total.`,
      )
    : made(
        `${body} How much does each firm produce in long-run equilibrium?`,
        `${q0} units`,
        [`${f / b} units`, `${2 * q0} units`, `${b * q0} units`],
        `Each firm produces where average total cost is lowest, which is where marginal cost equals average total cost: ${f}/q = ${co(b)}q gives q² = ${f / b}, so q = ${q0}. Squared values and doubled values come from skipping the final root.`,
      );
});

const diminishing = tpl("mic-diminishing", SK_COST, (r) => {
  const m1 = r.pick([6, 8, 10]);
  const u = r.pick([2, 4]);
  const p = r.pick([2, 3, 4]);
  const s = r.pick([2, 3, 4]);
  const mp = Array.from({ length: 6 }, (_, i) => (i < p ? m1 + u * i : m1 + u * (p - 1) - s * (i - p + 1)));
  if (mp.some((v) => v <= 0)) throw new Error("range");
  const tp: number[] = [0];
  mp.forEach((v) => tp.push(tp[tp.length - 1]! + v));
  return made(
    `A bakery's total output of loaves per hour with 0, 1, 2, 3, 4, 5, and 6 workers is ${tp.join(", ")}. Beginning with which worker does the bakery experience diminishing marginal returns?`,
    `The ${ORD[p]} worker`,
    [`The ${ORD[p - 1]} worker`, `The ${ORD[p + 1]} worker`, `The ${ORD[p - 2]} worker`],
    `Marginal product rises through worker ${p} and falls for worker ${p + 1}, whose addition raises output by ${mp[p]} compared with ${mp[p - 1]} before. Diminishing returns begin when the marginal product first falls, not when total output peaks or turns negative.`,
  );
});

const fixedCost = tpl("mic-fixed-cost", SK_COST, (r) => {
  const q = r.pick([10, 20, 40, 50, 100]);
  const avc = r.pick([4, 5, 6, 8, 9]);
  const afc = r.pick([2, 3, 4, 5, 6]);
  const atc = avc + afc;
  return made(
    `At an output of ${q} units, a firm's average total cost is ${usd(atc)} and its average variable cost is ${usd(avc)}. What is the firm's total fixed cost?`,
    usd(afc * q),
    [usd(atc * q), usd(avc * q), usd(afc)],
    `The gap between average total and average variable cost is average fixed cost, ${usd(afc)}, and multiplying by ${q} units gives ${usd(afc * q)}. Multiplying either average alone gives total or variable cost, and the gap itself is only a per-unit figure.`,
  );
});

// ---------- templates: imperfect competition ----------

const monoSetup = (r: ApRandom) => {
  const b = r.pick([1, 2, 3, 4]);
  const q = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
  const c = r.pick([4, 6, 8, 10, 12, 16]);
  return { b, q, c, a: c + 2 * b * q, price: c + b * q };
};

const monopolyQ = tpl("mic-monopoly-q", SK_IMP, (r) => {
  const m = monoSetup(r);
  const good = r.pick(GOODS);
  return made(
    `A monopolist selling ${good} faces demand P = ${m.a} − ${co(m.b)}Q and a constant marginal cost of ${usd(m.c)}. What quantity maximizes its profit?`,
    `${m.q}`,
    [`${2 * m.q}`, num(m.a / (2 * m.b)), `${num(m.q / 2)}`],
    `Marginal revenue is ${m.a} − ${2 * m.b}Q, and setting it equal to ${m.c} gives Q = ${m.q}. Setting price equal to marginal cost gives ${2 * m.q}, the competitive output, and setting marginal revenue to zero overshoots.`,
  );
});

const monopolyPrice = tpl("mic-monopoly-price", SK_IMP, (r) => {
  const m = monoSetup(r);
  return made(
    `A patent holder faces market demand P = ${m.a} − ${co(m.b)}Q and constant marginal cost of ${usd(m.c)}. What price does it charge to maximize profit?`,
    usd(m.price),
    [usd(m.c), usd(m.a), usd(m.b * m.q)],
    `The profit-maximizing quantity is ${m.q}, where marginal revenue equals ${usd(m.c)}, and the demand curve gives a price of ${m.a} − ${m.b} × ${m.q} = ${usd(m.price)}. Charging marginal cost ignores the monopoly markup and the intercept is a price no unit sells at.`,
  );
});

const monopolyProfit = tpl("mic-monopoly-profit", SK_IMP, (r) => {
  const m = monoSetup(r);
  const f = r.pick([20, 40, 60, 100, 150]);
  const profit = m.b * m.q * m.q - f;
  if (profit <= 0) throw new Error("loss");
  return made(
    `A monopolist faces demand P = ${m.a} − ${co(m.b)}Q, has constant marginal cost of ${usd(m.c)}, and pays a fixed cost of ${usd(f)}. What is its maximum profit?`,
    usd(profit),
    [usd(m.b * m.q * m.q), usd(m.price * m.q), usd(2 * m.b * m.q * m.q - f)],
    `It sells ${m.q} units at ${usd(m.price)}, so revenue less variable cost is (${m.price} − ${m.c}) × ${m.q} = ${usd(m.b * m.q * m.q)}, and subtracting the fixed cost ${usd(f)} leaves ${usd(profit)}. Ignoring the fixed cost, reporting revenue, or using the demand intercept as the price overstates profit.`,
  );
});

const monopolyDwl = tpl("mic-monopoly-dwl", SK_IMP, (r) => {
  const m = monoSetup(r);
  const dwl = (m.b * m.q * m.q) / 2;
  if (!Number.isInteger(dwl)) throw new Error("clean");
  return made(
    `A monopolist faces demand P = ${m.a} − ${co(m.b)}Q and constant marginal cost of ${usd(m.c)}. Compared with the perfectly competitive outcome, what is the deadweight loss from monopoly?`,
    usd(dwl),
    [usd(m.b * m.q * m.q), usd(dwl / 2), usd(2 * m.b * m.q * m.q)],
    `Output falls from ${2 * m.q} to ${m.q}, and the loss is a triangle with base ${m.q} and height ${usd(m.b * m.q)}, the markup over marginal cost, giving ${usd(dwl)}. The rectangle is the monopoly's markup profit, and the other values mis-size the triangle.`,
  );
});

const perfectDiscrimination = tpl("mic-perfect-discrimination", SK_IMP, (r) => {
  const m = monoSetup(r);
  const f = r.pick([20, 40, 60]);
  const prof = 2 * m.b * m.q * m.q - f;
  return made(
    `A firm faces demand P = ${m.a} − ${co(m.b)}Q and constant marginal cost of ${usd(m.c)}, with a fixed cost of ${usd(f)}. If it can practice perfect price discrimination, what is its profit?`,
    usd(prof),
    [usd(m.b * m.q * m.q - f), usd(2 * m.b * m.q * m.q), usd(4 * m.b * m.q * m.q - f)],
    `A perfect discriminator sells up to ${2 * m.q} units, where price equals marginal cost, and captures the whole triangle ${usd(2 * m.b * m.q * m.q)} above marginal cost, so profit is ${usd(prof)} after the fixed cost. The single-price profit is smaller, and leaving out the fixed cost overstates it.`,
  );
});

const mrTable = tpl("mic-mr-table", SK_IMP, (r) => {
  const b = r.pick([1, 2, 3, 4, 5]);
  const a = r.pick([40, 50, 60, 80, 100]);
  const n = r.pick([2, 3, 4, 5]);
  const p1 = a - b * n;
  const p2 = a - b * (n + 1);
  const mr = p2 * (n + 1) - p1 * n;
  const good = r.pick(GOODS);
  return made(
    `A monopolist can sell ${n} ${good} per day at ${usd(p1)} each, or ${n + 1} per day at ${usd(p2)} each, because it must charge one price to all buyers. What is the marginal revenue of the ${ORD[n]} unit?`,
    usd(mr),
    [usd(p2), usd(p1 - p2), usd((p1 + p2) / 2)],
    `Total revenue rises from ${usd(p1 * n)} to ${usd(p2 * (n + 1))}, a change of ${usd(mr)}. That is below the new price ${usd(p2)} because lowering the price applies to the earlier units too.`,
  );
});

const GAME_NAMES: [string, string][] = [["Low price", "High price"], ["Advertise", "Do not advertise"], ["Expand", "Hold capacity"], ["Cut output", "Raise output"]];
type Cell = [number, number];
function matrixGame(r: ApRandom) {
  const [s0, s1] = r.pick(GAME_NAMES);
  const cell = (): Cell => [r.int(2, 14), r.int(2, 14)];
  const pay: Cell[][] = [[cell(), cell()], [cell(), cell()]];
  const names = [s0, s1];
  // best responses (strict)
  const aBest = [0, 1].map((col) => {
    const x = pay[0]![col]![0];
    const y = pay[1]![col]![0];
    if (x === y) throw new Error("tie");
    return x > y ? 0 : 1;
  });
  const bBest = [0, 1].map((row) => {
    const x = pay[row]![0]![1];
    const y = pay[row]![1]![1];
    if (x === y) throw new Error("tie");
    return x > y ? 0 : 1;
  });
  const nash: [number, number][] = [];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (aBest[j] === i && bBest[i] === j) nash.push([i, j]);
  const text = [0, 1]
    .flatMap((i) => [0, 1].map((j) => `if Firm A chooses ${names[i]} and Firm B chooses ${names[j]}, the profits (in millions of dollars) are ${pay[i]![j]![0]} for A and ${pay[i]![j]![1]} for B`))
    .join("; ");
  return { names, pay, aBest, bBest, nash, text };
}

const nashEquilibrium = tpl("mic-nash", SK_IMP, (r) => {
  const g = matrixGame(r);
  if (g.nash.length !== 1) throw new Error("not unique");
  const [i, j] = g.nash[0]!;
  const lab = (a: number, b: number) => `Firm A chooses ${g.names[a]} and Firm B chooses ${g.names[b]}`;
  const rest = ([0, 1] as const).flatMap((a) => ([0, 1] as const).filter((b) => !(a === i && b === j)).map((b) => lab(a, b)));
  return made(
    `Two firms each choose between "${g.names[0]}" and "${g.names[1]}" at the same time: ${g.text}. What is the Nash equilibrium?`,
    lab(i, j),
    [rest[0]!, rest[1]!, rest[2]!],
    `In the equilibrium neither firm can gain by switching alone: A earns ${g.pay[i]![j]![0]} and B earns ${g.pay[i]![j]![1]}, each the better reply to the other's choice. Each other outcome leaves at least one firm better off by changing its own strategy.`,
  );
});

const dominantStrategy = tpl("mic-dominant", SK_IMP, (r) => {
  const g = matrixGame(r);
  const aDom = g.aBest[0] === g.aBest[1];
  const bDom = g.bBest[0] === g.bBest[1];
  const opts = ["Only Firm A has a dominant strategy", "Only Firm B has a dominant strategy", "Both firms have a dominant strategy", "Neither firm has a dominant strategy"];
  const k = aDom && bDom ? 2 : aDom ? 0 : bDom ? 1 : 3;
  return made(
    `Two firms each choose between "${g.names[0]}" and "${g.names[1]}" at the same time: ${g.text}. Which statement is correct?`,
    opts[k]!,
    opts.filter((_, i) => i !== k) as [string, string, string],
    `A dominant strategy is best whatever the rival does; checking each firm's better reply to both of the rival's choices shows ${aDom ? "Firm A always prefers one action" : "Firm A's best reply changes"} and ${bDom ? "Firm B always prefers one action" : "Firm B's best reply changes"}. The other statements misread which firms have a single best reply.`,
  );
});

const cheating = tpl("mic-cheating", SK_IMP, (r) => {
  const pc = r.pick([20, 24, 30, 36, 40]);
  const pd = pc + r.pick([6, 8, 10, 12]);
  const pn = pc - r.pick([6, 8, 10]);
  const ps = pn - r.pick([2, 4, 6]);
  if (ps <= 0) throw new Error("range");
  return made(
    `Two firms in a duopoly have agreed to restrict output. If both keep the agreement, each earns ${usd(pc)} million. If one cheats while the other keeps it, the cheater earns ${usd(pd)} million and the other earns ${usd(ps)} million. If both cheat, each earns ${usd(pn)} million. By how much does a firm's profit rise if it cheats while its rival keeps the agreement?`,
    `${usd(pd - pc)} million`,
    [`${usd(pd)} million`, `${usd(pc - pn)} million`, `${usd(pd - pn)} million`],
    `Cheating while the rival cooperates moves the cheater from ${usd(pc)} million to ${usd(pd)} million, a gain of ${usd(pd - pc)} million. That incentive, which the rival shares, is why cartel agreements tend to break down.`,
  );
});

const monopCompetition = tpl("mic-mono-comp", SK_IMP, (r) => {
  const q = r.pick([20, 30, 40, 50, 60]);
  const atc = r.pick([8, 10, 12, 14, 16]);
  const profitable = r.int(0, 1) === 0;
  const d = r.pick([2, 3, 4]);
  const price = profitable ? atc + d : atc - d;
  const mc = r.pick([3, 4, 5, 6]);
  const amt = Math.abs(price - atc) * q;
  const word = profitable ? "economic profit" : "economic loss";
  const other = profitable ? "economic loss" : "economic profit";
  const mk = (w: string, a: number, dir: string) => `An ${w} of ${usd(a)}; ${dir}`;
  const right = profitable ? "new firms enter and each firm's demand shifts left" : "some firms exit and each remaining firm's demand shifts right";
  const wrongDir = profitable ? "some firms exit and each remaining firm's demand shifts right" : "new firms enter and each firm's demand shifts left";
  return made(
    `A monopolistically competitive restaurant sells ${q} meals at ${usd(price)} each, where its marginal cost is ${usd(mc)} and its average total cost is ${usd(atc)}. What is its short-run result and the expected long-run adjustment?`,
    mk(word, amt, right),
    [mk(word, amt, wrongDir), mk(other, amt, right), mk(word, (price - mc) * q, right)],
    `The price-minus-average-cost gap of ${usd(Math.abs(price - atc))} on ${q} meals is an ${word} of ${usd(amt)}, which ${profitable ? "attracts entry" : "drives exit"} until demand is tangent to average total cost. Using the marginal cost gap, or reversing the direction, mismatches the result.`,
  );
});

const naturalMonopoly = tpl("mic-natural-monopoly", SK_IMP, (r) => {
  const q = r.pick([100, 200, 300, 500, 800]);
  const mc = r.pick([2, 3, 4, 5, 6]);
  const atc = mc + r.pick([1, 2, 3, 4]);
  const loss = (atc - mc) * q;
  return made(
    `A regulator forces a natural monopoly to charge ${usd(mc)}, equal to its marginal cost, at which buyers demand ${q} units. At that output the firm's average total cost is ${usd(atc)}. What is the firm's economic profit?`,
    usd(-loss),
    [usd(loss), usd(mc * q), usd(-atc * q)],
    `Price ${usd(mc)} is below average total cost ${usd(atc)}, so each of the ${q} units loses ${usd(atc - mc)} and the firm takes a loss of ${usd(loss)}. That is why efficient marginal-cost pricing requires a subsidy or a fair-return price instead.`,
  );
});

const hhi = tpl("mic-hhi", SK_IMP, (r) => {
  const pool = [10, 15, 20, 25, 30, 35, 40];
  const shares: number[] = [];
  for (let i = 0; i < r.pick([3, 4]); i++) shares.push(r.pick(pool));
  const rest = 100 - shares.reduce((s, x) => s + x, 0);
  if (rest < 5 || rest > 40) throw new Error("range");
  shares.push(rest);
  const total = shares.reduce((s, x) => s + x * x, 0);
  const sorted = [...shares].sort((x, y) => y - x);
  const top2 = sorted[0]! + sorted[1]!;
  const good = r.pick(["regional airlines", "cement producers", "craft brewers", "pharmacy chains", "cable providers"]);
  return made(
    `In a market for ${good}, the firms' market shares are ${shares.map((s) => s + "%").join(", ")}. What is the Herfindahl-Hirschman Index?`,
    num(total, 0),
    [num(sorted[0]! ** 2 + sorted[1]! ** 2, 0), `${top2}`, num(total / shares.length, 0)],
    `The index sums the squares of every firm's share, ${shares.map((s) => `${s}²`).join(" + ")} = ${total}. Squaring only the two largest, adding the top two shares, or averaging the squares does not use all the firms in the right way.`,
  );
});

// ---------- templates: factor markets ----------

const mrpHire = tpl("mic-mrp-hire", SK_FAC, (r) => {
  const price = r.pick([2, 3, 4, 5, 6]);
  const m1 = r.pick([10, 12, 14, 16]);
  const step = r.pick([1, 2, 3]);
  const mp = Array.from({ length: 6 }, (_, i) => m1 - step * i);
  const w = r.pick([8, 10, 12, 15, 18, 20, 24]);
  if (mp.some((v) => v * price === w || v <= 0)) throw new Error("tie");
  const n = mp.filter((v) => v * price > w).length;
  if (n < 2 || n > 5) throw new Error("range");
  const name = firmName(r);
  return made(
    `${name} sells its product in a perfectly competitive market at ${usd(price)} per unit and hires workers in a competitive labor market at ${usd(w)} per hour. The marginal product of the first through sixth worker is ${mp.join(", ")} units per hour. How many workers should it hire?`,
    `${n}`,
    [`${n + 1}`, `${n - 1}`, "6"],
    `Marginal revenue product is ${usd(price)} times the marginal product, ${usd(price * mp[n - 1]!)} for worker ${n} and ${usd(price * mp[n]!)} for worker ${n + 1}, so hiring continues while it exceeds the wage ${usd(w)}. Hiring another worker would cost more than it adds.`,
  );
});

const mrpValue = tpl("mic-mrp-value", SK_FAC, (r) => {
  const mp = r.pick([4, 5, 6, 8, 10]);
  const mr = r.pick([3, 4, 5, 6]);
  const price = mr + r.pick([2, 3, 4]);
  const w = r.pick([10, 12, 15]);
  const worker = r.pick(["fifth", "third", "seventh", "fourth"]);
  const good = r.pick(GOODS);
  return made(
    `A monopolist producing ${good} sells its output at ${usd(price)} per unit, but each additional unit sold adds only ${usd(mr)} to its revenue. The ${worker} worker adds ${mp} units of output. What is that worker's marginal revenue product?`,
    usd(mp * mr),
    [usd(mp * price), usd(mp + mr), usd(mr / mp)],
    `For a monopolist, marginal revenue product is marginal product times marginal revenue, ${mp} × ${usd(mr)} = ${usd(mp * mr)}. Using the price overstates it because selling more requires lowering the price on every unit.`,
  );
});

const monopsony = tpl("mic-monopsony", SK_FAC, (r) => {
  const L = r.pick([4, 5, 6, 8, 10]);
  const b = r.pick([1, 2, 3]);
  const a = r.pick([4, 6, 8]);
  const d = r.pick([1, 2, 3]);
  const mfc = a + 2 * b * L;
  const c = mfc + d * L;
  const w = a + b * L;
  const lc = (c - a) / (b + d);
  const ask = r.int(0, 1) === 0;
  const body = `The only employer in a small town faces labor supply W = ${a} + ${co(b)}L and has marginal revenue product MRP = ${c} − ${co(d)}L, where W is the hourly wage in dollars and L is in hundreds of workers.`;
  return ask
    ? made(
        `${body} How many workers (in hundreds) does it hire?`,
        `${L}`,
        [num(lc), `${L + 1}`, `${L - 1}`],
        `The monopsonist hires where marginal revenue product equals the marginal factor cost ${a} + ${2 * b}L, which gives L = ${L}. Hiring where MRP equals the supply wage would give ${num(lc)}, the competitive level.`,
      )
    : made(
        `${body} What wage does it pay?`,
        usd(w),
        [usd(mfc), usd(c), usd(a)],
        `It hires ${L} hundred workers, where MRP equals marginal factor cost, and pays only the wage on the supply curve, ${a} + ${b} × ${L} = ${usd(w)}. The marginal factor cost ${usd(mfc)} lies above the supply wage, and the intercepts are not wages paid.`,
      );
});

const leastCost = tpl("mic-least-cost", SK_FAC, (r) => {
  const w = r.pick([8, 10, 12, 15, 20]);
  const rr = r.pick([4, 5, 6, 10, 16]);
  const equal = r.int(0, 3) === 0;
  const k = r.pick([2, 3]);
  const mpl = equal ? k * w : r.pick([16, 20, 24, 30, 40, 48]);
  const mpk = equal ? k * rr : r.pick([8, 10, 12, 15, 20, 30]);
  const opts = ["Use more labor and less capital", "Use more capital and less labor", "Keep its current mix of labor and capital", "Use less of both inputs"];
  const lhs = mpl * rr;
  const rhs = mpk * w;
  const k2 = lhs > rhs ? 0 : lhs < rhs ? 1 : 2;
  return made(
    `A firm's last unit of labor adds ${mpl} units of output and costs ${usd(w)}, while its last unit of capital adds ${mpk} units and costs ${usd(rr)}. To produce its current output at the lowest cost, what should it do?`,
    opts[k2]!,
    opts.filter((_, i) => i !== k2) as [string, string, string],
    `Comparing output per dollar, labor gives ${num(mpl / w)} and capital gives ${num(mpk / rr)}; ${k2 === 2 ? "they are equal, so the mix is already cost-minimizing" : `the input with the larger ratio should replace some of the other`}. Reducing both inputs would only lower output.`,
  );
});

// ---------- templates: market failure ----------

const extSetup = (r: ApRandom) => {
  const b = r.pick([1, 2, 3]);
  const d = r.pick([1, 2, 3]);
  const qm = r.pick([8, 10, 12, 15, 20]);
  const k = r.pick([2, 3, 4]);
  const c = r.pick([4, 6, 8]);
  const e = (b + d) * k;
  return { b, d, qm, k, c, e, a: c + (b + d) * qm, qs: qm - k };
};

const externalityOptimal = tpl("mic-ext-optimal", SK_FAIL, (r) => {
  const x = extSetup(r);
  const plant = r.pick(["a steel mill", "a chemical plant", "a paper mill", "a gravel quarry"]);
  return made(
    `Production at ${plant} has private marginal cost P = ${x.c} + ${co(x.d)}Q and imposes an external cost of ${usd(x.e)} on neighbors for each unit. Demand is P = ${x.a} − ${co(x.b)}Q (Q in thousands of units). What is the socially optimal quantity?`,
    `${x.qs} thousand`,
    (() => {
      if (x.qm - 2 * x.k <= 0) throw new Error("range");
      return [`${x.qm} thousand`, `${x.qm - x.k - 1} thousand`, `${x.qm - 2 * x.k} thousand`] as [string, string, string];
    })(),
    `The social marginal cost is ${x.c + x.e} + ${co(x.d)}Q, and setting it equal to demand gives Q = ${x.qs}, which is ${x.k} below the market quantity ${x.qm}. Stopping a unit short, or cutting output by double the right amount, misreads the slopes.`,
  );
});

const externalityTax = tpl("mic-ext-tax", SK_FAIL, (r) => {
  const x = extSetup(r);
  return made(
    `A market has demand P = ${x.a} − ${co(x.b)}Q and private supply P = ${x.c} + ${co(x.d)}Q, with an external cost of ${usd(x.e)} per unit at every output. A per-unit tax is used to reach the efficient outcome. What tax should be set?`,
    usd(x.e),
    [usd(x.k), usd(x.e / 2), usd(x.e + x.k)],
    `A corrective tax equal to the marginal external cost, ${usd(x.e)}, makes the producer pay the full social cost and moves output from ${x.qm} to ${x.qs}. A tax of ${usd(x.k)} confuses the output change with the damage per unit.`,
  );
});

const externalityDwl = tpl("mic-ext-dwl", SK_FAIL, (r) => {
  const x = extSetup(r);
  const dwl = (x.e * x.k) / 2;
  if (!Number.isInteger(dwl)) throw new Error("clean");
  return made(
    `A market has demand P = ${x.a} − ${co(x.b)}Q and private supply P = ${x.c} + ${co(x.d)}Q, with an external cost of ${usd(x.e)} per unit. What is the deadweight loss of the unregulated market?`,
    usd(dwl),
    [usd(x.e * x.k), usd(x.e * x.qm), usd(dwl / 2)],
    `The market overproduces by ${x.k} units, where each costs society ${usd(x.e)} more than it benefits buyers at the margin, so the loss is a triangle of ${usd(dwl)}. The rectangle and the total damage both overstate it.`,
  );
});

const positiveExternality = tpl("mic-ext-positive", SK_FAIL, (r) => {
  const x = extSetup(r);
  const ask = r.int(0, 1) === 0;
  const socialQ = x.qm + x.k;
  return ask
    ? made(
        `Private demand for vaccinations is P = ${x.a} − ${co(x.b)}Q and supply is P = ${x.c} + ${co(x.d)}Q (Q in thousands). Each vaccination gives others an external benefit of ${usd(x.e)}. What is the efficient quantity?`,
        `${socialQ} thousand`,
        [`${x.qm} thousand`, `${x.qm + x.e} thousand`, `${x.qm + 2 * x.k} thousand`],
        `Social marginal benefit is ${x.a + x.e} − ${co(x.b)}Q, and setting it equal to supply gives Q = ${socialQ}, which is ${x.k} above the market quantity ${x.qm}. The market ignores the spillover and underprovides.`,
      )
    : made(
        `Private demand for vaccinations is P = ${x.a} − ${co(x.b)}Q and supply is P = ${x.c} + ${co(x.d)}Q (Q in thousands). Each vaccination gives others an external benefit of ${usd(x.e)}. What per-unit subsidy leads to the efficient quantity?`,
        usd(x.e),
        [usd(x.k), usd(x.e * 2), usd(x.e / 2)],
        `A subsidy equal to the marginal external benefit, ${usd(x.e)}, raises the buyers' effective demand by the missing spillover and moves output up by ${x.k} to the efficient level. A subsidy of ${usd(x.k)} reflects only the quantity change.`,
      );
});

const publicGoodQuantity = tpl("mic-public-good", SK_FAIL, (r) => {
  const n = r.pick([2, 3]);
  const qs = r.pick([4, 5, 6, 8, 10]);
  const mc = r.pick([10, 12, 15, 20]);
  const total = mc + n * qs;
  const parts: number[] = [];
  let left = total;
  for (let i = 0; i < n - 1; i++) {
    const v = r.int(qs + 2, left - (n - 1 - i) * (qs + 2));
    parts.push(v);
    left -= v;
  }
  parts.push(left);
  if (parts.some((v) => v <= qs)) throw new Error("range");
  const what = r.pick(["a neighborhood fireworks show", "a flood-warning siren system", "a public park's lighting", "a community weather radar"]);
  const mbs = parts.map((v, i) => `resident ${i + 1}: MB = ${v} − Q`).join("; ");
  return made(
    `Each of ${n} residents has the marginal benefit (in dollars) for ${what} shown here (${mbs}). The marginal cost of providing each unit is a constant ${usd(mc)}. What is the efficient quantity?`,
    `${qs}`,
    [`${n * qs}`, `${2 * qs}`, `${qs + 1}`],
    `For a public good, the marginal benefits add vertically: ${total} − ${n}Q. Setting that equal to ${usd(mc)} gives Q = ${qs}. Forgetting that the slopes add as well, doubling the answer, or stopping a unit past the intersection does not equate the summed benefit with cost.`,
  );
});

const publicGoodDecision = tpl("mic-public-decision", SK_FAIL, (r) => {
  const n = r.pick([40, 100, 200, 500]);
  const mb = r.pick([2, 3, 4, 5, 6]);
  const mc = r.pick([n * mb - n, n * mb + n]);
  const more = n * mb > mc;
  const opts = [
    "Provide more, because the sum of everyone's marginal benefit exceeds the marginal cost",
    "Provide less, because the sum of everyone's marginal benefit is below the marginal cost",
    "Leave it to private firms, because each person's marginal benefit exceeds the marginal cost",
    "Provide the same amount, because each person's marginal benefit is below the marginal cost",
  ];
  const k = more ? 0 : 1;
  return made(
    `A town of ${n} residents values one more hour of street-light service at ${usd(mb)} each. The marginal cost of that hour is ${usd(mc)}. What should the town decide?`,
    opts[k]!,
    opts.filter((_, i) => i !== k) as [string, string, string],
    `Everyone enjoys the same service, so the social marginal benefit is the sum ${n} × ${usd(mb)} = ${usd(n * mb)}, which is ${more ? "more" : "less"} than ${usd(mc)}. Comparing one resident's benefit with the cost would wrongly suggest private provision is efficient.`,
  );
});

const gini = tpl("mic-gini", SK_FAIL, (r) => {
  const total = r.pick([20, 40, 50, 100]);
  const g = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6]);
  const area = g * total;
  if (!Number.isInteger(area)) throw new Error("clean");
  const b = total - area;
  return made(
    `On a Lorenz-curve diagram for a country, the area between the line of equality and the Lorenz curve is ${area} square units, and the area below the Lorenz curve is ${b} square units. What is the Gini coefficient?`,
    num(g),
    [num(area / b), num(1 - g), num(area)],
    `The Gini coefficient is the area between the line and the curve divided by the whole area under the line, ${area}/${total} = ${num(g)}. Dividing by the area under the curve alone, or taking the share below it, gives a different ratio.`,
  );
});

const quintile = tpl("mic-quintile", SK_FAIL, (r) => {
  const s1 = r.pick([3, 4, 5, 6]);
  const s2 = s1 + r.pick([4, 5, 6]);
  const s3 = s2 + r.pick([5, 6, 7]);
  const s4 = s3 + r.pick([6, 7, 8]);
  const s5 = 100 - s1 - s2 - s3 - s4;
  if (s5 <= s4) throw new Error("order");
  const place = r.pick(["Alvaria", "Brenmoor", "Calvera", "Dunmarch", "Esterland"]);
  return made(
    `In ${place}, the poorest to richest fifths of households receive ${[s1, s2, s3, s4, s5].map((s) => s + "%").join(", ")} of total income. What share of income do the poorest 60 percent of households receive?`,
    `${s1 + s2 + s3}%`,
    [`${s3}%`, `${s1 + s2}%`, `${100 - s5}%`],
    `The poorest 60 percent are the first three fifths, so their share is ${s1} + ${s2} + ${s3} = ${s1 + s2 + s3}%. The third fifth alone, the poorest 40 percent, and the share of everyone but the richest fifth are different groups.`,
  );
});

const abatement = tpl("mic-abatement", SK_FAIL, (r) => {
  const k = r.pick([2, 3, 4, 5]);
  const a0 = r.pick([6, 8, 10, 12]);
  const t = k * a0;
  const e0 = a0 + r.pick([4, 6, 10]);
  return made(
    `A factory emits ${e0} tons of pollution per month. Its marginal cost of abating the last ton is ${usd(k)} times the number of tons abated. The government charges ${usd(t)} per ton emitted. How many tons does the factory abate?`,
    `${a0}`,
    [`${e0 - a0}`, `${t}`, `${num(t * k)}`],
    `The factory abates until the marginal cost of abatement equals the tax it avoids, ${usd(k)} × tons = ${usd(t)}, so it abates ${a0} tons. Emissions left, the tax itself, or the product of tax and slope do not equate the two marginal amounts.`,
  );
});

const costEffective = tpl("mic-cost-effective", SK_FAIL, (r) => {
  const ka = r.pick([1, 2, 3]);
  const kb = r.pick([2, 3, 6]);
  if (ka === kb) throw new Error("same");
  const unit = r.pick([2, 3, 4, 5]);
  const total = (ka + kb) * unit;
  const aA = (total * kb) / (ka + kb);
  const names = r.pick([["Brightwater Mill", "Corran Foundry"], ["Alder Chemicals", "Pike Plastics"], ["Ostrow Tannery", "Hale Dyeworks"]]);
  return made(
    `${names[0]} and ${names[1]} together must cut pollution by ${total} tons. The marginal cost of abating the last ton is ${usd(ka)} times the tons abated for ${names[0]} and ${usd(kb)} times the tons abated for ${names[1]}. To meet the target at the lowest total cost, how many tons should ${names[0]} abate?`,
    `${aA}`,
    [`${total / 2}`, `${(total * ka) / (ka + kb)}`, `${total}`],
    `Cost is lowest when the two marginal costs are equal, ${ka}a = ${kb}b with a + b = ${total}, giving ${names[0]} ${aA} tons. An even split or the reversed split leaves marginal costs unequal, so shifting abatement would lower total cost.`,
  );
});

export const MICROECONOMICS_TEMPLATES: ApMcqTemplate[] = [
  oppCost, compAdvantage, marginalAnalysis, termsOfTrade, econProfit,
  pedMidpoint, totalRevenue, crossPrice, incomeElasticity, equilibrium, consumerSurplus, producerSurplus,
  taxIncidence, taxRevenue, taxDwl, priceCeiling, priceFloor, incidenceElasticity, minWage,
  profitMaxTable, costCurves, shutdown, longRunCompetition, minAtc, diminishing, fixedCost,
  monopolyQ, monopolyPrice, monopolyProfit, monopolyDwl, perfectDiscrimination, mrTable,
  nashEquilibrium, dominantStrategy, cheating, monopCompetition, naturalMonopoly, hhi,
  mrpHire, mrpValue, monopsony, leastCost,
  externalityOptimal, externalityTax, externalityDwl, positiveExternality, publicGoodQuantity,
  publicGoodDecision, gini, quintile, abatement, costEffective,
];

// ---------- written items ----------

type Written = Pick<ApBank, "mcq">["mcq"][number];

/** Builds a written item with the key placed by a stable hash of the id. */
function w(
  id: string,
  skill: string,
  prompt: string,
  key: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Written {
  const at = [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 4;
  // A key that is clearly the longest choice gives the answer away: keep the claim, and leave the
  // justification (", because ...") to the explanation.
  if (key.length > Math.max(...wrong.map((x) => x.length)) - 6) {
    const m = key.match(/^(.{20,}?)(?:, (?:because|so|which|since|where|with|but)\b.*)$/);
    if (m) key = m[1]!;
  }
  const choices = [...wrong];
  choices.splice(at, 0, key);
  return { id, skill, prompt, choices, answer: at, explanation, ...(passage ? { passage } : {}) };
}

const PPC_PASSAGE: TrackPassage = {
  id: "mic-passage-ppc",
  title: "Production possibilities of a small economy",
  intro: "An economy uses all of its resources to produce wheat and cloth. The table lists the combinations on its production possibilities curve.",
  table: {
    caption: "Maximum output combinations (thousands of units)",
    headers: ["Point", "Wheat", "Cloth"],
    rows: [["A", "0", "60"], ["B", "10", "54"], ["C", "20", "42"], ["D", "30", "24"], ["E", "40", "0"]],
  },
};
const COST_PASSAGE: TrackPassage = {
  id: "mic-passage-costs",
  title: "A competitive firm's costs",
  intro: "A perfectly competitive firm produces lanterns. The table shows its costs per day at several outputs, and the market price is $15 per lantern.",
  table: {
    caption: "Costs per day (dollars)",
    headers: ["Output", "Total cost", "Marginal cost", "Average total cost"],
    rows: [["1", "30", "10", "30.00"], ["2", "38", "8", "19.00"], ["3", "48", "10", "16.00"], ["4", "62", "14", "15.50"], ["5", "80", "18", "16.00"], ["6", "104", "24", "17.33"]],
  },
};
const GAME_PASSAGE: TrackPassage = {
  id: "mic-passage-game",
  title: "Two airlines choose fares",
  intro: "Two airlines on one route choose a High fare or a Low fare at the same time. Each cell shows profit in millions of dollars (Airline X, Airline Y).",
  table: {
    caption: "Payoffs (X, Y)",
    headers: ["", "Y: High fare", "Y: Low fare"],
    rows: [["X: High fare", "40, 40", "15, 55"], ["X: Low fare", "55, 15", "25, 25"]],
  },
};
const LABOR_PASSAGE: TrackPassage = {
  id: "mic-passage-labor",
  title: "A bakery hires bakers",
  intro: "A bakery sells loaves in a perfectly competitive market at $2 each and hires bakers in a competitive labor market at a wage of $30 per hour.",
  table: {
    caption: "Output per hour",
    headers: ["Bakers", "Total loaves", "Marginal product"],
    rows: [["1", "20", "20"], ["2", "36", "16"], ["3", "48", "12"], ["4", "56", "8"], ["5", "60", "4"]],
  },
};
const EXT_PASSAGE: TrackPassage = {
  id: "mic-passage-external",
  title: "A river and a dye factory",
  intro: "A dye factory dumps waste into a river. Its private marginal cost is $6 per bolt plus $0.50 for each bolt already made, buyers' marginal benefit falls with quantity, and each bolt imposes $4 of damage on downstream fishers.",
};

const WRITTEN: Written[] = [
  // ---- basic concepts
  w("mic-scarcity", SK_BASIC, "Which statement best explains why scarcity forces every society to make choices?", "Wants are unlimited, but the resources used to satisfy them are limited.", ["Prices are set by governments, which limits what firms can sell.", "Technology improves too slowly for production ever to meet society's needs.", "Some goods are made only in countries with lower wages."], "Scarcity means limited resources face unlimited wants, so choices and tradeoffs are unavoidable in every economy, whatever its form of government or level of technology."),
  w("mic-oc-college", SK_BASIC, "A student gives up a $38,000 job to spend a year in a program that costs $12,000 in tuition and $9,000 in room and board she would pay anyway. What is the opportunity cost of the program for the year?", "$50,000, the tuition plus the forgone wages", ["$59,000, the tuition, wages, and room and board", "$21,000, the tuition and room and board", "$38,000, the forgone wages alone"], "Opportunity cost includes the tuition paid and the wages given up, but room and board is paid whether or not she enrolls, so it is not a cost of choosing the program."),
  w("mic-ppc-shape", SK_BASIC, "A production possibilities curve that is bowed outward from the origin reflects which idea?", "Resources are not equally suited to both goods, so the opportunity cost of one good rises as more of it is produced.", ["Resources are equally productive in making either good, so the tradeoff stays the same.", "The economy is operating inside its curve and could produce more of both goods.", "Technology advances at a faster rate in the production of one good than the other."], "A bowed curve shows increasing opportunity cost, because resources best suited to one good are moved into the other as output shifts. A straight line would show constant cost."),
  w("mic-ppc-shift", SK_BASIC, "Which event would shift a country's production possibilities curve outward?", "A discovery of large new deposits of a mineral used by its factories", ["An increase in unemployment during a recession", "A decision to produce more consumer goods and fewer capital goods this year", "A rise in the prices of both goods at the same time"], "Only a change in resources or technology moves the curve itself. Unemployment and a change in the mix of goods produce movement inside or along the curve, and prices are not on the graph."),
  w("mic-ppc-inside", SK_BASIC, "An economy is operating at a point inside its production possibilities curve. Which statement must be true?", "It has unemployed resources or is using resources inefficiently.", ["It has reached the maximum output of both goods.", "Its opportunity cost of every good is zero.", "It has experienced steady economic growth in the past several years."], "Points inside the curve are attainable but inefficient, since more of one or both goods could be made with the same resources. The curve itself marks the efficient maximum."),
  w("mic-ppc-cost", SK_BASIC, "Using the table, what is the opportunity cost of moving from point C to point D?", "18 thousand units of cloth for 10 thousand more units of wheat", ["10 thousand units of wheat for 18 thousand more units of cloth", "12 thousand units of cloth for 10 thousand more units of wheat", "24 thousand units of cloth for 30 thousand more units of wheat"], "Moving from C to D raises wheat by 10 and lowers cloth from 42 to 24, so wheat costs 18 thousand units of cloth. The other values misread a pair of points.", PPC_PASSAGE),
  w("mic-ppc-rising", SK_BASIC, "Based on the table, which statement about the cost of wheat is correct?", "Each additional 10 thousand units of wheat costs more cloth than the one before.", ["Each additional 10 thousand units of wheat costs the same amount of cloth as the one before.", "Wheat becomes cheaper in terms of cloth as more of it is produced.", "The cost of cloth in terms of wheat falls as cloth output falls."], "Cloth falls by 6, then 12, then 18, then 24 for each further 10 of wheat, which shows increasing opportunity cost along the curve.", PPC_PASSAGE),
  w("mic-ppc-unattainable", SK_BASIC, "Which combination of wheat and cloth, in thousands of units, is unattainable for the economy with its current resources and technology?", "30 wheat and 30 cloth", ["20 wheat and 40 cloth", "10 wheat and 50 cloth", "40 wheat and 0 cloth"], "At 30 wheat the most cloth possible is 24, so 30 cloth lies beyond the curve. The other combinations are on or inside the curve.", PPC_PASSAGE),
  w("mic-comp-adv-def", SK_BASIC, "A nation has a comparative advantage in a good when it can produce that good", "at a lower opportunity cost than other nations", ["using fewer total hours of labor than other nations", "at a lower dollar price than any other nation", "in greater quantities than any other nation"], "Comparative advantage is about opportunity cost, not total output or hours. A nation can be best at everything and still have a comparative advantage in only some goods."),
  w("mic-specialize", SK_BASIC, "Country P can make 12 phones or 6 tractors per day, and Country Q can make 4 phones or 4 tractors per day. Which trade arrangement benefits both?", "P specializes in phones and Q in tractors, trading at a price between their costs", ["P produces both goods because it is better at each", "Q produces both goods to avoid dependence on P", "P specializes in tractors and Q in phones"], "P gives up 0.5 tractor per phone and Q gives up 1, so P has the advantage in phones and Q in tractors. Absolute advantage in both goods does not stop gains from trade."),
  w("mic-circular", SK_BASIC, "In the circular flow model, households supply", "labor and other resources to firms in exchange for income", ["goods and services to firms in exchange for revenue and profit", "taxes to firms in exchange for subsidies", "profits to firms in exchange for investment"], "Households own the factors of production and sell them in factor markets, receiving wages, rent, interest, and profit, while firms sell goods and services in product markets."),
  w("mic-marginal-thinking", SK_BASIC, "A theater is deciding whether to add a late showing. Which approach is consistent with marginal analysis?", "Compare the extra revenue the late showing brings with the extra cost of staffing and running it.", ["Divide the theater's total annual costs equally among all showings.", "Add a showing only if the theater's average profit is positive.", "Ignore the extra costs because the building is already paid for."], "Rational choices weigh marginal benefit against marginal cost. Average figures and costs that do not change with the decision are not relevant to the added showing."),
  w("mic-sunk", SK_BASIC, "A company has spent $2 million developing a product that will earn only $0.8 million more in revenue if completed, at an additional cost of $1 million. What should a rational manager do?", "Cancel, because the added cost exceeds the added revenue", ["Complete it, because the $2 million already spent must be recovered", "Complete it, because average cost will then fall", "Complete it, because canceling would waste the $2 million"], "The $2 million is a sunk cost that cannot be recovered either way, so only the future $1 million cost and $0.8 million revenue matter."),
  w("mic-explicit-implicit", SK_BASIC, "Which of the following is an implicit cost for a restaurant owner who works in her own restaurant?", "The salary she could have earned working for another firm", ["The wages she pays to the cooks", "The monthly rent she pays on the building that houses the restaurant", "The cost of food and supplies"], "Implicit costs are forgone opportunities that involve no payment, such as the owner's best alternative earnings. Wages, rent, and supplies are explicit costs."),
  w("mic-positive-normative", SK_BASIC, "Which of the following is a normative economic statement?", "The government should raise the minimum wage to reduce poverty.", ["Raising the minimum wage lowers employment among teenagers.", "The unemployment rate fell by one percentage point over the past year.", "A rise in the price of gasoline reduces the quantity demanded."], "A normative statement expresses a value judgment about what ought to be, while positive statements describe what is and can be tested with evidence."),
  w("mic-incentives", SK_BASIC, "A city begins charging $4 for each bag of household garbage beyond a free weekly bag. Which prediction best reflects the idea that people respond to incentives?", "Residents will recycle and compost more, producing fewer bags of garbage.", ["Residents will produce more garbage to use up the free bag.", "Residents will not change behavior because garbage is a necessity for most households.", "The city's tax revenue from garbage will fall to zero."], "A price on each extra bag raises the cost of discarding waste, so people shift toward cheaper alternatives such as recycling."),
  // ---- supply and demand
  w("mic-law-demand", SK_SD, "Which of the following best explains why the demand curve for a good slopes downward?", "At a lower price, buyers substitute toward the good and can afford more of it.", ["At a lower price, producers are willing to supply a larger quantity to the market.", "At a lower price, buyers' incomes fall, so they spend less.", "At a lower price, the good becomes less desirable."], "The substitution and income effects both raise the quantity demanded when the price falls. Producers' behavior belongs to the supply curve."),
  w("mic-demand-shift", SK_SD, "The price of tea rises. What is the most likely effect on the market for coffee, a substitute?", "The demand for coffee increases, raising its equilibrium price and quantity.", ["The supply of coffee increases, lowering its equilibrium price.", "The demand for coffee decreases, lowering its equilibrium quantity.", "The quantity of coffee supplied decreases, raising its price only, with no change in demand."], "Buyers switch from the now more expensive tea to coffee, shifting coffee demand right, which raises both the equilibrium price and quantity."),
  w("mic-supply-shift", SK_SD, "A new technology lowers the cost of producing solar panels. What happens in the market for solar panels?", "Supply increases, so the equilibrium price falls and quantity rises.", ["Demand increases, so the equilibrium price and quantity rise.", "Supply decreases, so the equilibrium price rises and quantity falls.", "Quantity supplied rises along the same supply curve with no price change."], "Lower production costs shift the supply curve right, which lowers the equilibrium price and raises the quantity traded."),
  w("mic-movement-shift", SK_SD, "Which change would cause a movement along the demand curve for apples rather than a shift of it?", "A change in the price of apples", ["A change in consumers' incomes", "A change in the price of oranges", "A change in consumers' tastes for apples"], "Only a change in the good's own price moves buyers along a given demand curve. Income, related-good prices, and tastes shift the entire curve."),
  w("mic-normal-good", SK_SD, "When consumers' incomes rise, the demand for used bicycles falls. Used bicycles are", "inferior goods", ["normal goods", "complements", "luxury goods with elastic demand"], "A good whose demand falls when income rises has negative income elasticity, which defines an inferior good. Normal goods and luxuries have demand that rises with income."),
  w("mic-complement", SK_SD, "The price of printers falls sharply. What is the likely effect on the market for printer ink?", "Demand for ink increases because printers and ink are complements.", ["Demand for ink decreases because printers and ink are substitutes.", "Supply of ink increases because printers have become cheaper.", "The quantity of ink supplied falls because the price of ink is lower."], "Cheaper printers raise the number of printers in use, which increases the demand for the complementary ink."),
  w("mic-surplus-shortage", SK_SD, "If the price in a market is above the equilibrium price, which of the following is true?", "A surplus exists and the price tends to fall.", ["A shortage exists and the price tends to rise.", "A surplus exists and the price tends to rise.", "Quantity demanded equals quantity supplied."], "Above equilibrium, sellers offer more than buyers want to purchase, and competition among sellers pushes the price down."),
  w("mic-both-shift", SK_SD, "In the market for a good, demand and supply both increase. What can be said about the equilibrium?", "The quantity rises, but the change in price cannot be determined.", ["The price rises, but the change in quantity cannot be determined.", "Both the price and the quantity rise.", "The price falls and the quantity rises."], "Both shifts raise quantity, but demand pushes the price up while supply pushes it down, so the net price change depends on which shift is larger."),
  w("mic-supply-elast-time", SK_SD, "Why is the price elasticity of supply typically greater over a long period than over a short period?", "Producers have more time to adjust their plants and inputs.", ["Consumers have more time to find substitutes for the good in question.", "Prices are less volatile over long periods.", "The government adjusts taxes over time."], "Over longer horizons producers can expand capacity and enter or leave the market, so quantity supplied responds more to price."),
  w("mic-elastic-def", SK_SD, "If the price elasticity of demand for a good is 2.4, then a 5 percent price increase will cause quantity demanded to", "fall by 12 percent", ["fall by 2.1 percent", "rise by 12 percent", "fall by 7.4 percent"], "Elasticity is the percent change in quantity divided by the percent change in price, so quantity falls by 2.4 × 5 = 12 percent. The other values add or divide incorrectly."),
  w("mic-tr-elastic", SK_SD, "A bakery's demand is price elastic. If the bakery raises its prices, total revenue will", "fall, because the percent decrease in quantity is greater than the percent increase in price", ["rise, because the percent decrease in quantity is less than the percent increase in price", "stay the same, because price and quantity move together", "fall, because the percent increase in price is greater than the change in quantity demanded"], "With elastic demand, quantity falls proportionally more than price rises, so revenue declines."),
  w("mic-determinants", SK_SD, "Which good would most likely have the most inelastic demand?", "Insulin for a person with diabetes", ["A particular brand of breakfast cereal sold in stores", "Restaurant meals", "Vacation cruises"], "Necessities with no close substitutes and a small share of budget have inelastic demand. Brand-specific, discretionary, or luxury goods have many substitutes and elastic demand."),
  w("mic-price-ceiling-effect", SK_SD, "A binding price ceiling in a market will lead to", "a shortage and a quantity traded below the equilibrium quantity", ["a surplus and a quantity traded above the equilibrium quantity", "a shortage and a quantity traded above the equilibrium quantity", "no change because the market remains in equilibrium"], "A ceiling below equilibrium raises quantity demanded and lowers quantity supplied, and trade is limited to the smaller quantity supplied."),
  w("mic-price-floor-effect", SK_SD, "A binding price floor set above the equilibrium price in a market for corn results in", "a surplus, because quantity supplied exceeds quantity demanded", ["a shortage, because quantity demanded exceeds quantity supplied", "a lower price paid by consumers", "no change in the quantity traded"], "A floor above equilibrium encourages more production and discourages buying, so a surplus remains unsold unless the government steps in."),
  w("mic-tax-wedge", SK_SD, "A per-unit tax is placed on a good. Compared with the pre-tax equilibrium, the result is", "a higher price paid by buyers, a lower price kept by sellers, and a smaller quantity", ["a higher price paid by buyers, a higher price kept by sellers, and a larger quantity", "a lower price paid by buyers and a lower price kept by sellers", "no change in price or quantity because the tax goes to the government"], "The tax creates a wedge between what buyers pay and sellers keep, and the quantity traded falls."),
  w("mic-dwl-tax", SK_SD, "Which statement about the deadweight loss from a per-unit tax is correct?", "It is larger when demand and supply are more elastic.", ["It is larger when demand and supply are more inelastic.", "It is equal to the tax revenue collected.", "It disappears if the tax is collected from buyers instead of sellers."], "More elastic curves mean more trades are lost for a given tax, so the loss of surplus is larger. Who writes the check does not change the economic effects."),
  w("mic-subsidy", SK_SD, "The government gives sellers a per-unit subsidy on a good. What is the effect on the market?", "The supply curve shifts right, the equilibrium price falls, and the quantity rises.", ["The demand curve shifts right, the price rises, and the quantity rises.", "The supply curve shifts left, the equilibrium price rises, and the equilibrium quantity falls.", "The supply curve shifts right, the price rises, and the quantity falls."], "A subsidy lowers sellers' effective costs, shifting supply right, which lowers the market price and increases the quantity."),
  w("mic-cs-def", SK_SD, "Consumer surplus is best defined as the", "difference between what buyers are willing to pay and what they actually pay", ["difference between the price and the cost of producing the good for sale to consumers", "total amount buyers spend on a good", "extra revenue that sellers receive when prices rise"], "Consumer surplus is the buyer's gain from trade, measured below the demand curve and above the price paid."),
  w("mic-trade-total-surplus", SK_SD, "At the competitive equilibrium of a market with no externalities, total surplus is", "maximized, because every trade whose benefit exceeds its cost takes place", ["minimized, because buyers and sellers pay and receive the same price and no gains remain", "equal to zero, because the market clears", "greater for sellers than for buyers in every market"], "At equilibrium every unit valued more than its cost is traded and no unit that costs more than its value is, which maximizes total surplus."),
  // ---- production and cost
  w("mic-sr-lr", SK_COST, "In microeconomics the short run is defined as a period in which", "at least one input cannot be changed", ["prices cannot change", "firms cannot enter or exit and output is fixed", "all inputs are variable"], "The short run is defined by having at least one fixed input, such as plant size. In the long run all inputs can be varied."),
  w("mic-mp-def", SK_COST, "The marginal product of labor is the", "change in total output from hiring one more worker", ["total output divided by the number of workers", "change in total cost from producing one more unit of output", "wage divided by the output of the last worker"], "Marginal product measures the extra output from one more worker, holding other inputs fixed; the total divided by workers is the average product."),
  w("mic-dim-returns", SK_COST, "Diminishing marginal returns occur when", "adding more of a variable input to a fixed input yields smaller and smaller increases in output", ["a firm's total cost falls as output rises", "doubling every input less than doubles output", "a firm's average fixed cost rises with output"], "Diminishing returns are a short-run idea about adding a variable input to a fixed input, and they cause marginal cost to rise."),
  w("mic-afc", SK_COST, "As a firm increases output in the short run, average fixed cost", "continually falls, because fixed cost is spread over more units", ["rises, because marginal cost rises", "stays the same, because fixed cost is constant", "first falls and then rises, forming a U shape like marginal cost"], "Total fixed cost does not change, so dividing it by a larger output always lowers average fixed cost."),
  w("mic-mc-atc", SK_COST, "When marginal cost is below average total cost, average total cost", "is falling", ["is rising", "is at its minimum", "is equal to average fixed cost"], "A cost below the average pulls the average down; the marginal cost curve crosses the average total cost curve at the minimum."),
  w("mic-mc-cross", SK_COST, "The marginal cost curve intersects the average total cost curve", "at the minimum point of average total cost", ["at the maximum point of average total cost", "at the minimum point of marginal cost", "where average fixed cost equals average variable cost"], "Marginal cost lowers the average when below it and raises it when above, so the curves meet where the average stops falling and starts rising."),
  w("mic-avc-gap", SK_COST, "As output increases, the vertical distance between the average total cost curve and the average variable cost curve", "decreases, because it equals average fixed cost", ["increases, because it equals average fixed cost", "stays constant, because it equals marginal cost", "decreases, because it equals marginal cost"], "The gap between ATC and AVC is AFC, which falls steadily as the fixed cost is spread over more units."),
  w("mic-eos", SK_COST, "Economies of scale exist when", "long-run average total cost falls as the firm's scale of production increases", ["short-run marginal cost falls as output increases", "average fixed cost rises as the firm grows", "a firm's total revenue grows faster than its costs"], "Economies of scale are a long-run idea in which a bigger plant gives a lower cost per unit, for example through specialization or spreading large setup costs."),
  w("mic-diseconomies", SK_COST, "Which of the following is a common reason for diseconomies of scale?", "Coordination problems grow as the firm becomes very large.", ["Fixed costs are spread over a larger number of units of output.", "Workers become more specialized as the firm grows.", "Bulk purchases of inputs lower the unit cost."], "Very large firms can suffer from management and communication problems that raise long-run average cost, while the other options lower it."),
  w("mic-pc-conditions", SK_COST, "Which feature is characteristic of a perfectly competitive market?", "Firms are price takers selling identical products, with free entry and exit.", ["A few large firms sell differentiated products.", "A single firm controls the whole market and blocks entry.", "Firms set prices above marginal cost to earn lasting profits."], "Perfect competition has many small sellers, identical goods, and free entry and exit, so no firm can influence price."),
  w("mic-pc-demand", SK_COST, "For a firm in perfect competition, the demand curve it faces is", "horizontal at the market price", ["downward sloping like the market demand curve", "vertical at the market quantity", "equal to its marginal cost curve"], "A price taker can sell any quantity at the market price, so its demand is perfectly elastic, and marginal revenue equals price."),
  w("mic-pc-rule", SK_COST, "A perfectly competitive firm maximizes profit by producing the output at which", "marginal cost equals the market price", ["average total cost equals the market price", "total revenue is greatest", "marginal cost is at its minimum"], "A price taker's marginal revenue equals price, so the profit-maximizing rule MR = MC becomes P = MC."),
  w("mic-pc-supply", SK_COST, "The short-run supply curve of a perfectly competitive firm is", "the portion of its marginal cost curve above the minimum average variable cost", ["the entire average total cost curve", "the horizontal line at the market price", "the portion of its marginal cost curve that lies above average fixed cost at each output"], "At prices below minimum AVC the firm shuts down and supplies nothing, so supply follows MC above that point."),
  w("mic-pc-shutdown", SK_COST, "In the short run, a competitive firm earning negative economic profit should continue to produce as long as price is", "at least as high as average variable cost", ["at least as high as average total cost", "at least as high as marginal cost at zero output", "greater than average fixed cost"], "If price covers average variable cost, producing contributes to fixed cost and loses less than shutting down."),
  w("mic-lr-entry", SK_COST, "In a perfectly competitive industry, existing firms are earning positive economic profit. In the long run", "new firms enter, market supply increases, and price falls until profit is zero", ["new firms enter, market demand increases, and price rises", "some firms exit, market supply decreases, and price rises", "the price stays constant because firms are price takers"], "Profit attracts entry, which shifts industry supply right and pushes the price down until it equals the minimum average total cost."),
  w("mic-lr-efficiency", SK_COST, "In long-run perfectly competitive equilibrium, each firm produces at", "the minimum of average total cost, where price equals marginal cost", ["a quantity where price exceeds marginal cost", "a quantity below the minimum of average total cost", "the quantity where marginal revenue is zero"], "Entry and exit drive price to minimum ATC, and profit maximization sets price equal to MC, achieving productive and allocative efficiency."),
  w("mic-constant-cost", SK_COST, "In a constant-cost industry, an increase in market demand leads in the long run to", "a larger quantity at the original price", ["a larger quantity at a higher price", "a smaller quantity at a lower price than before", "the same quantity at a higher price"], "New firms with identical costs enter until profit is zero again, so the long-run supply curve is horizontal and price returns to its original level."),
  w("mic-cost-passage-mc", SK_COST, "Using the table, how many lanterns will the firm produce to maximize profit?", "4", ["3", "5", "6"], "The firm expands as long as the marginal cost does not exceed the $15 price. The fourth lantern costs $14, and the fifth costs $18, which is more than it brings in.", COST_PASSAGE),
  w("mic-cost-passage-profit", SK_COST, "What is the firm's economic profit at its profit-maximizing output?", "−$2 (a loss)", ["$2", "$60", "$0"], "Revenue is 4 × $15 = $60 and total cost is $62, so the firm has a $2 loss, smaller than the loss at any other output.", COST_PASSAGE),
  w("mic-cost-passage-run", SK_COST, "Given the firm's result at the market price of $15, what will happen in the long run?", "Firms will exit, supply will fall, and the price will rise", ["Firms will enter, supply will rise, and the price will fall", "The market price will stay at $15 because firms are price takers", "Firms will remain, since price exceeds marginal cost"], "A loss at the going price causes exit, which shifts supply left and raises the price until the typical firm breaks even.", COST_PASSAGE),
  // ---- imperfect competition
  w("mic-mono-barrier", SK_IMP, "Which of the following is a barrier to entry that can create a monopoly?", "Exclusive ownership of a key resource", ["Free entry and exit of firms", "The existence of many close substitutes", "Low start-up costs in the industry"], "A monopoly persists only if other firms are prevented from entering, for example by control of a scarce resource, patents, or government licenses."),
  w("mic-mono-mr", SK_IMP, "For a profit-maximizing monopolist that charges a single price, marginal revenue is", "less than price at every positive quantity", ["equal to price at every quantity", "greater than price at high quantities", "equal to marginal cost at every quantity of output"], "To sell another unit a single-price monopolist must lower the price on all units, so marginal revenue is below price."),
  w("mic-mono-rule", SK_IMP, "A profit-maximizing monopolist chooses the quantity at which marginal revenue equals marginal cost and then charges", "the price on the demand curve at that quantity", ["the price equal to marginal cost", "the price at which average total cost is lowest", "the price equal to marginal revenue"], "The quantity is set by MR = MC, but the price is read up to the demand curve because that is what buyers will pay for that quantity."),
  w("mic-mono-vs-pc", SK_IMP, "Compared with a perfectly competitive industry with the same costs, a monopoly produces", "a lower quantity and charges a higher price", ["a higher quantity and charges a lower price", "the same quantity and charges a higher price", "a lower quantity and charges the same price"], "Restricting output below the competitive level allows the monopoly to charge a price above marginal cost."),
  w("mic-mono-dwl", SK_IMP, "Deadweight loss arises under monopoly because", "the monopolist produces less than the quantity at which price equals marginal cost", ["the monopolist earns economic profits", "the monopolist's demand curve is upward sloping", "consumers pay a price below the monopolist's cost"], "Units valued above their marginal cost are not produced, which loses mutually beneficial trades."),
  w("mic-natural-mono", SK_IMP, "A natural monopoly exists when", "economies of scale are so large that one firm can supply the market at the lowest average cost", ["a firm owns a patent granted by the government", "a firm controls a natural resource", "the demand for a good is perfectly inelastic"], "Falling long-run average cost over the entire range of market demand makes one firm the cheapest supplier."),
  w("mic-reg-mc", SK_IMP, "If a regulator sets the price of a natural monopoly equal to its marginal cost, the firm will", "incur an economic loss, because price is below average total cost", ["earn zero economic profit", "earn a large economic profit", "shut down because price is above average cost"], "For a natural monopoly the marginal cost lies below average total cost, so marginal-cost pricing is efficient but produces a loss."),
  w("mic-reg-fair", SK_IMP, "A regulator sets the price of a natural monopoly equal to average total cost. Compared with the unregulated outcome, this results in", "a lower price and a larger quantity, with zero economic profit", ["a higher price and a smaller quantity", "a lower price and a smaller quantity", "the same price and a larger quantity"], "A fair-return price lowers the price toward the demand curve's intersection with ATC and raises output, though some deadweight loss remains."),
  w("mic-price-disc", SK_IMP, "Which condition must hold for a firm to practice price discrimination?", "The firm has market power and can separate customers with different elasticities of demand.", ["The firm operates in a perfectly competitive market.", "All customers have the same willingness to pay.", "The product can be freely resold between customers."], "Discrimination needs market power, the ability to identify groups with different willingness to pay, and limits on resale."),
  w("mic-price-disc-effect", SK_IMP, "A movie theater charges lower prices to students than to other customers. This will increase profit if", "student demand is more elastic than other demand", ["student demand is less elastic than other demand", "both groups have identical demand", "the theater has no market power"], "Charging the group with more elastic demand a lower price and the less elastic group a higher price raises total revenue."),
  w("mic-perfect-pd", SK_IMP, "A monopolist that perfectly price-discriminates will", "produce the efficient quantity and capture all the consumer surplus as profit", ["produce less than a single-price monopolist", "charge every customer the same price", "earn zero economic profit"], "Charging each buyer their maximum willingness to pay makes marginal revenue equal to the demand curve, so output rises to where price equals marginal cost, and the surplus goes to the firm."),
  w("mic-mc-features", SK_IMP, "Which pair of features describes monopolistic competition?", "Many sellers of differentiated products and free entry and exit", ["A few large sellers of identical products and barriers to entry", "Many sellers of identical products and free entry and exit", "One seller of a unique product and barriers to entry"], "Monopolistic competition combines many firms and easy entry with product differentiation, which gives each firm a downward-sloping demand curve."),
  w("mic-mc-lr", SK_IMP, "In long-run equilibrium, a monopolistically competitive firm earns", "zero economic profit, with price equal to average total cost but above marginal cost", ["positive economic profit, with price above average total cost", "zero economic profit, with price equal to marginal cost", "negative economic profit, with price below average total cost"], "Entry shifts each firm's demand left until it is tangent to ATC, so price equals ATC, while the downward-sloping demand keeps price above MC."),
  w("mic-mc-excess", SK_IMP, "Excess capacity in monopolistic competition means that in the long run each firm produces", "less than the output at which average total cost is minimized", ["more than the output at which average total cost is minimized", "exactly the output at which price equals marginal cost", "the quantity at which marginal revenue is maximized"], "Because demand is downward sloping and tangent to ATC on its falling portion, output falls short of the minimum-cost scale."),
  w("mic-oligopoly-def", SK_IMP, "Which of the following characterizes an oligopoly?", "A small number of interdependent firms, so each firm's decisions affect its rivals", ["Many firms, each too small to affect the market price", "A single firm facing no close substitutes", "Free entry and exit with identical products"], "Few large sellers must consider rivals' reactions, which is why game theory is used to analyze oligopolies."),
  w("mic-hhi-def", SK_IMP, "A market has four firms, each with a 25 percent market share. What is the Herfindahl-Hirschman Index?", "2,500", ["100", "625", "10,000"], "The index sums the squared shares: 4 × 25² = 2,500. A single monopolist would have 100² = 10,000."),
  w("mic-cr4", SK_IMP, "The four-firm concentration ratio in a market is 92 percent. This indicates that the market is", "highly concentrated, like an oligopoly", ["highly competitive, like perfect competition", "a monopoly", "a monopolistically competitive market"], "A large share of sales by four firms means few firms dominate, which is typical of oligopoly."),
  w("mic-collusion", SK_IMP, "Why do cartels tend to be unstable?", "Each member can gain by producing more than its quota if the others keep theirs.", ["Cartel members have no incentive to raise prices.", "Cartels earn zero economic profit.", "Demand rises whenever a cartel forms."], "The cartel price is above marginal cost, so each firm profits from selling extra, which breaks the agreement unless cheating can be punished."),
  w("mic-game-passage-dom", SK_IMP, "Using the payoff matrix, what is the Nash equilibrium?", "Both airlines choose the Low fare.", ["Both airlines choose the High fare.", "X chooses the High fare and Y chooses the Low fare.", "X chooses the Low fare and Y chooses the High fare."], "Low fare is the best reply for each airline whatever the other does (55 against 40, and 25 against 15), so each chooses it and earns 25.", GAME_PASSAGE),
  w("mic-game-passage-coop", SK_IMP, "Based on the matrix, which statement is correct?", "Both airlines would earn more if both chose High fares than at the Nash equilibrium.", ["Both airlines would earn more at the Nash equilibrium than if both chose High fares.", "Airline X would earn more if it chose High while Y chose Low.", "The airlines have no dominant strategy."], "At (High, High) each earns 40, against 25 at the equilibrium, which is the prisoner's dilemma structure.", GAME_PASSAGE),
  w("mic-game-passage-repeat", SK_IMP, "Which change could most plausibly lead the airlines to sustain High fares?", "Playing the game repeatedly, with the threat of a fare war after any cheating", ["A one-time game with no communication", "A rule that forbids either airline from seeing the other's fares", "An increase in the number of airlines on the route"], "A repeated game allows punishment of low-fare cheating in later periods, which can make cooperation more profitable than cheating.", GAME_PASSAGE),
  w("mic-nonprice", SK_IMP, "Oligopoly firms often compete through advertising and product features rather than price cuts because", "price cuts can be matched by rivals quickly and lower everyone's profit", ["price cuts are illegal in oligopoly markets", "the demand for their products is perfectly inelastic", "they cannot change their production costs"], "Rivals match price cuts so no one gains share and all earn less, so firms turn to nonprice competition."),
  w("mic-kinked", SK_IMP, "In the kinked demand curve model of oligopoly, prices tend to be stable because", "rivals are expected to match a price cut but not a price increase", ["rivals are expected to match a price increase but not a price cut", "the firm's marginal cost never changes", "the market demand is perfectly inelastic"], "A price increase loses customers to rivals, so demand is elastic above the kink, while a cut is matched so demand is inelastic below it."),
  w("mic-allocative", SK_IMP, "A firm that sets its price equal to marginal cost achieves", "allocative efficiency", ["productive efficiency only", "a monopoly outcome", "zero marginal revenue"], "Price equal to marginal cost means the last unit's value to buyers equals its cost to society, which is allocative efficiency."),
  // ---- factor markets
  w("mic-derived", SK_FAC, "The demand for labor is called a derived demand because it", "depends on the demand for the product the labor helps produce", ["is derived from the supply of labor and the wage rates of related occupations", "depends on the wage rate only", "is determined by the government"], "Firms hire workers for the revenue their output brings, so labor demand follows the demand for the final good."),
  w("mic-mrp-def", SK_FAC, "The marginal revenue product of labor is the", "additional revenue a firm earns from employing one more worker", ["additional output from one more worker", "wage paid to the last worker hired", "total revenue divided by the number of workers employed by the firm"], "MRP translates the extra output into dollars: MP times MR, or MP times price for a competitive seller."),
  w("mic-hire-rule", SK_FAC, "A firm hiring in a competitive labor market maximizes profit by hiring labor until", "the marginal revenue product equals the wage", ["marginal product equals zero", "the wage equals average product", "total revenue equals total cost for the firm as a whole"], "Workers are worth hiring as long as they add more revenue than they cost; the wage equals MRP at the profit-maximizing point."),
  w("mic-ldshift", SK_FAC, "Which event would shift the demand for labor in the pizza industry to the right?", "An increase in the price of pizza", ["A decrease in the number of workers willing to work at each wage", "An increase in the wage rate", "A decrease in the price of pizza"], "A higher product price raises MRP at every employment level, shifting labor demand right. Wage changes cause movement along the curve."),
  w("mic-lshift-supply", SK_FAC, "Which would most likely decrease the supply of labor in a market?", "A rise in the wages in an alternative occupation that requires the same skills", ["A rise in the wage in this market", "An increase in the working-age population", "A decrease in the cost of training"], "Better alternatives draw workers away at each wage in this market, shifting supply left."),
  w("mic-lab-passage-mrp", SK_FAC, "Using the table, what is the marginal revenue product of the third baker?", "$24", ["$12", "$48", "$30"], "A competitive seller's MRP is the price times the marginal product, $2 × 12 = $24.", LABOR_PASSAGE),
  w("mic-lab-passage-hire", SK_FAC, "How many bakers should the bakery hire?", "2", ["3", "4", "1"], "The second baker adds 16 loaves worth $32, above the $30 wage, but the third adds only 12 loaves worth $24, so hiring should stop after the second.", LABOR_PASSAGE),
  w("mic-lab-passage-price", SK_FAC, "If the price of a loaf rises from $2 to $4, how many bakers should the bakery now hire?", "4", ["3", "5", "2"], "At $4 the fourth baker's MRP is 8 × $4 = $32, above the $30 wage, but the fifth baker's is only $16, so the bakery hires four.", LABOR_PASSAGE),
  w("mic-leastcost", SK_FAC, "A firm is minimizing costs when", "the marginal product per dollar spent is equal across all inputs", ["every input has the same marginal product and the same price in the market", "the wage equals the price of capital", "total fixed cost is zero"], "Cost minimization requires MP of labor over wage to equal MP of capital over its price, so no reallocation of spending raises output."),
  w("mic-monopsony-def", SK_FAC, "A monopsony is a market in which there is", "a single buyer of labor", ["a single seller of a product", "many buyers who can set wages", "a labor union that sets the wage"], "A monopsonist is the lone employer, which gives it power to pay wages below the competitive level."),
  w("mic-monopsony-hire", SK_FAC, "Compared with a competitive labor market, a monopsonist hires", "fewer workers and pays a lower wage", ["fewer workers and pays a higher wage", "more workers and pays a lower wage", "the same number of workers and pays a lower wage"], "Marginal factor cost exceeds the wage, so employment is held where MRP equals MFC, below the competitive level, and the wage comes from the supply curve."),
  w("mic-monopsony-minw", SK_FAC, "A minimum wage set between the monopsony wage and the competitive wage would", "increase employment", ["decrease employment", "cause a labor surplus", "have no effect"], "A wage floor flattens marginal factor cost up to the floor, so the monopsonist hires more workers."),
  w("mic-mw-competitive", SK_FAC, "A binding minimum wage in a competitive labor market causes", "unemployment, because the quantity of labor supplied exceeds the quantity demanded", ["a labor shortage", "no change in employment", "a decrease in the supply of labor"], "A wage above equilibrium reduces the quantity of labor demanded and raises the quantity supplied."),
  w("mic-rent", SK_FAC, "In the market for land, whose supply is fixed, an increase in demand will", "raise the rent but not the quantity supplied", ["raise both the rent and the quantity supplied", "lower the rent and raise the quantity supplied", "leave the rent unchanged"], "A perfectly inelastic supply curve means a demand increase only raises the price, and economic rent goes to the owner."),
  w("mic-capital-mrp", SK_FAC, "A firm will purchase an additional machine if the", "marginal revenue product of the machine exceeds its cost", ["machine's price is below the wage rate paid to the firm's workers", "machine increases the wage of workers", "firm has zero economic profit"], "The same marginal rule applies to capital: buy while the revenue it adds exceeds the cost of acquiring it."),
  w("mic-mrp-mono", SK_FAC, "A monopolist's marginal revenue product of labor is below that of a competitive firm with identical marginal product because", "its marginal revenue is less than the price", ["its marginal product of labor is higher than a competitor's", "it pays a lower wage", "it faces a horizontal demand curve"], "A monopolist multiplies marginal product by marginal revenue, which is below price, so labor demand is smaller."),
  // ---- market failure
  w("mic-externality-def", SK_FAIL, "An externality is", "a cost or benefit of a transaction that falls on someone who is not a party to it", ["a tax imposed on a good by the government", "a price set above the equilibrium level", "a cost that all firms in an industry face"], "Third parties who neither buy nor sell bear the spillover, which the market price ignores."),
  w("mic-neg-ext-result", SK_FAIL, "When a good generates a negative externality in production, the unregulated market produces", "more than the efficient quantity, because private costs are below social costs", ["less than the efficient quantity, because private costs are above social costs", "the efficient quantity, because the market is competitive", "less than the efficient quantity, because demand is too low"], "Producers ignore the external cost, so supply is too high and output exceeds the quantity at which marginal social benefit equals marginal social cost."),
  w("mic-pos-ext-result", SK_FAIL, "Education generates positive externalities. Without government intervention the market will produce", "less than the efficient quantity, because private benefits are below social benefits", ["more than the efficient quantity", "the efficient quantity", "no education at all"], "Buyers consider only their own benefit, so demand understates social benefit and output falls short of the efficient level."),
  w("mic-pigou", SK_FAIL, "A Pigouvian tax on a negative externality is set equal to", "the marginal external cost at the efficient quantity", ["the producer's marginal cost", "the consumer's marginal benefit", "the total deadweight loss of the unregulated market output"], "The tax makes producers pay the external cost, so private cost equals social cost and the market produces the efficient quantity."),
  w("mic-ext-passage-opt", SK_FAIL, "Which statement about the dye factory's output is correct?", "The market quantity exceeds the efficient quantity because the factory ignores the damage to fishers.", ["The market quantity is less than the efficient quantity because the factory has substantial market power.", "The market quantity equals the efficient quantity because the factory maximizes profit.", "The efficient quantity is zero because the factory causes damage."], "The factory's marginal cost leaves out the $4 of damage per bolt, so it produces beyond the point where marginal social cost equals marginal benefit; the efficient quantity is positive.", EXT_PASSAGE),
  w("mic-ext-passage-tax", SK_FAIL, "Which policy would lead the factory to produce the efficient quantity?", "A tax of $4 per bolt", ["A tax of $4 for each fisher harmed", "A subsidy of $4 per bolt", "A ceiling of $4 on the price of dye"], "A per-unit tax equal to the marginal external cost raises the factory's cost by the damage each bolt causes.", EXT_PASSAGE),
  w("mic-ext-passage-coase", SK_FAIL, "According to the Coase theorem, the fishers and the factory could reach an efficient outcome by themselves if", "property rights are clear and bargaining costs are low", ["the government sets the price of dye", "the fishers greatly outnumber the factory's workers in the town", "the factory is a monopoly"], "With well-defined rights and low transaction costs, parties can negotiate to internalize the externality regardless of who holds the right.", EXT_PASSAGE),
  w("mic-pubgood-def", SK_FAIL, "A public good is a good that is", "nonrival in consumption and nonexcludable", ["rival in consumption and excludable by price", "provided only by the government", "sold at a price of zero"], "Public goods can be used by many people at once and nobody can be barred, which is why private markets underprovide them."),
  w("mic-free-rider", SK_FAIL, "The free-rider problem arises when", "people can benefit from a good without paying for it", ["firms charge a price above marginal cost", "producers ignore the pollution they cause", "buyers do not know the true quality of a good for sale"], "Because nonpayers cannot be excluded, individuals have an incentive to let others pay, so too little of the good is provided."),
  w("mic-common", SK_FAIL, "A fishery open to all boats is overfished because it is", "rival in consumption but nonexcludable", ["nonrival and excludable", "nonrival and nonexcludable", "rival and excludable"], "Each boat's catch reduces what remains for others, but nobody can be kept out, so each ignores the cost imposed on others."),
  w("mic-quasi", SK_FAIL, "A toll-free uncrowded bridge could be considered a public good. Which feature would make it a private good instead?", "Charging a toll that excludes drivers who do not pay, and congestion that makes use rival", ["Allowing everyone to use it for free", "Having a government agency maintain it", "Having drivers who do not mind traffic"], "Excludability and rivalry define private goods; tolls make it excludable, and congestion makes it rival."),
  w("mic-ext-subsidy", SK_FAIL, "To correct a positive externality in the market for vaccinations, the government could", "subsidize the good by an amount equal to the marginal external benefit", ["tax the good by an amount equal to the marginal external benefit it creates", "impose a price ceiling at the equilibrium price", "ban sales to anyone who has been vaccinated"], "A subsidy shifts the demand or supply curve so buyers and sellers act on the full social benefit, raising output to the efficient level."),
  w("mic-permits", SK_FAIL, "A system of tradable pollution permits is efficient because", "firms with the lowest abatement costs reduce pollution the most and sell permits to others", ["every firm must reduce emissions by the same amount", "the government sets each firm's output", "the permit price is always zero"], "Trading lets firms with cheap abatement cut more while firms with costly abatement buy permits, so the total reduction costs the least."),
  w("mic-command", SK_FAIL, "Compared with a uniform emission standard, a pollution tax is more cost-effective because it", "lets each firm decide how much to abate by comparing its own costs with the tax", ["forces all firms to abate the same quantity", "has no effect on firms' costs", "sets the quantity of pollution exactly at zero"], "Firms with low marginal abatement costs reduce the most, equalizing marginal abatement cost across firms."),
  w("mic-lorenz", SK_FAIL, "The Gini coefficient is equal to 0 when", "all households receive identical incomes", ["one household receives all of the income", "the richest fifth receives half of all income", "the Lorenz curve lies below the line of equality"], "A coefficient of zero means the Lorenz curve lies on the line of equality, so incomes are perfectly equal."),
  w("mic-progressive", SK_FAIL, "A progressive tax system is one in which", "the tax rate rises as income rises", ["every taxpayer pays the same dollar amount", "the tax rate falls as income rises", "every taxpayer pays the same percentage of income"], "Progressive taxes take a larger share from higher incomes, which reduces inequality after taxes and transfers."),
  w("mic-equity-eff", SK_FAIL, "A government weighs a tax-funded transfer program that reduces income inequality but also reduces the incentive to work. This illustrates", "a tradeoff between equity and efficiency", ["the free-rider problem", "a positive externality", "a market that is allocatively efficient overall"], "Redistribution can promote fairness but may lower output through weaker incentives, so policymakers face an equity-efficiency tradeoff."),
  w("mic-asymmetric", SK_FAIL, "A buyer of a used car cannot tell whether the car is defective, while the seller knows. This is an example of", "asymmetric information", ["a negative externality", "a public good", "monopsony power"], "One party knowing more than the other can lead to adverse selection and inefficient outcomes, a form of market failure."),
  w("mic-dwl-ext", SK_FAIL, "The deadweight loss from a negative externality in an unregulated market equals the", "value of the surplus lost on units whose marginal social cost exceeds marginal benefit", ["tax revenue the government could collect", "total external cost on all units produced", "producer surplus of the market"], "Units beyond the efficient quantity cost society more than they benefit buyers, and the sum of these net losses is the deadweight loss."),
];

export const MICROECONOMICS_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: WRITTEN,
  mcqTemplates: MICROECONOMICS_TEMPLATES,
};
