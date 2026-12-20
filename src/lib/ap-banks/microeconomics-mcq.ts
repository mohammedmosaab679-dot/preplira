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
  const choices = [...wrong];
  choices.splice(at, 0, key);
  return { id, skill, prompt, choices, answer: at, explanation, ...(passage ? { passage } : {}) };
}

const WRITTEN: Written[] = [
  // WRITTEN-INSERT
];

export const MICROECONOMICS_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: WRITTEN,
  mcqTemplates: MICROECONOMICS_TEMPLATES,
};
