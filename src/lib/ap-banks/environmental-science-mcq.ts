import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Environmental Science Section I: 80 multiple-choice questions modelled on the CED skills
 * (concept explanation, visual representations, text analysis, scientific experiments, data
 * analysis, mathematical routines, environmental solutions). Seeded templates carry the
 * calculations (percent change, rule of 70, 10% rule, LD50, half-life, energy and carbon
 * footprint arithmetic); written items carry concepts, data tables and scenarios.
 */

// ---------- helpers ----------

/** Number text: up to `d` decimals, trailing zeros trimmed, thousands commas, true minus sign. */
function N(x: number, d = 2): string {
  let s = x.toFixed(d);
  if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
  if (Number(s) === 0) s = "0";
  const [i, f] = s.split(".");
  const out = i!.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (f ? `.${f}` : "");
  return out.replace("-", "−");
}
const D = (x: number, d = 2) => `$${N(x, d)}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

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
    for (let tries = 0; tries < 12; tries++) {
      try {
        return make(r);
      } catch (error) {
        last = error;
      }
    }
    throw last;
  },
});

const SK_MATH = "Mathematical routines";
const SK_DATA = "Data analysis";
const SK_ENERGY = "Energy resources and consumption";
const SK_POP = "Populations";
const SK_ECO = "Ecosystems";
const SK_POLL = "Pollution";
const SK_GLOBAL = "Global change";
const SK_LAND = "Land and water use";

// ---------- seeded templates ----------

const CHANGE_CTX = [
  { what: "the area of old-growth forest in a watershed", unit: "hectares" },
  { what: "the number of nesting pairs of a coastal bird", unit: "pairs" },
  { what: "the municipal solid waste a city sends to its landfill each year", unit: "tons" },
  { what: "the acreage of coastal wetland in a county", unit: "acres" },
  { what: "the annual catch of a regional cod fishery", unit: "tons" },
  { what: "the number of days per year a city exceeds its ozone standard", unit: "days" },
  { what: "the coral cover on a reef transect", unit: "m²" },
  { what: "the volume of water stored in a mountain reservoir", unit: "million m³" },
];

const percentChange = tpl("esc-t-percent-change", SK_MATH, (r) => {
  const c = r.pick(CHANGE_CTX);
  const start = r.pick([200, 250, 400, 500, 800, 1200, 1500, 2400, 3000, 4800, 6000]);
  const pct = r.pick([5, 8, 12, 15, 20, 24, 25, 30, 35, 40, 45]);
  const dir = r.pick([1, -1]);
  const end = (start * (100 + dir * pct)) / 100;
  const y0 = r.int(1990, 2008);
  const y1 = y0 + r.pick([10, 12, 15, 20]);
  const wrongBase = (Math.abs(end - start) / end) * 100;
  return made(
    `${cap(c.what)} was ${N(start)} ${c.unit} in ${y0} and ${N(end)} ${c.unit} in ${y1}. What was the percent change from ${y0} to ${y1}?`,
    `${dir > 0 ? "An increase" : "A decrease"} of ${pct}%`,
    [
      `${dir > 0 ? "A decrease" : "An increase"} of ${pct}%`,
      `${dir > 0 ? "An increase" : "A decrease"} of ${N(wrongBase, 1)}%`,
      `${dir > 0 ? "An increase" : "A decrease"} of ${N(Math.abs(end - start))}%`,
    ],
    `Percent change is the change divided by the starting value, so ${N(Math.abs(end - start))} ÷ ${N(start)} × 100 = ${pct}%, and the quantity went ${dir > 0 ? "up" : "down"}. Dividing by the ending value gives ${N(wrongBase, 1)}%, and the raw difference is not a percent.`,
  );
});

const GROWTH_CTX = [
  "a city's population",
  "a country's electricity demand",
  "the number of vehicles registered in a region",
  "the population of a fast-growing nation",
  "the global demand for a mineral resource",
  "the amount of waste a city produces",
];

const rule70Doubling = tpl("esc-t-rule-70-doubling", SK_MATH, (r) => {
  const g = r.pick([0.5, 0.7, 1, 1.4, 2, 3.5, 5, 7, 10]);
  const ctx = r.pick(GROWTH_CTX);
  const t = 70 / g;
  return made(
    `${cap(ctx)} grows at a constant ${N(g)}% per year. Using the rule of 70, about how many years will it take to double?`,
    `${N(t)} years`,
    [`${N(70 * g)} years`, `${N(100 / g)} years`, `${N(35 / g)} years`],
    `The rule of 70 gives doubling time ≈ 70 ÷ growth rate, so 70 ÷ ${N(g)} = ${N(t)} years. Multiplying 70 by the rate, using 100 instead of 70, or halving the result are the common slips.`,
  );
});

const rule70Projection = tpl("esc-t-rule-70-projection", SK_MATH, (r) => {
  const g = r.pick([1, 2, 3.5, 5, 7]);
  const n = r.pick([2, 3, 4]);
  const P = r.pick([20000, 45000, 120000, 250000, 600000, 1500000]);
  const t = (n * 70) / g;
  const ctx = r.pick(["A town", "A coastal city", "A mining region", "A river-valley county"]);
  return made(
    `${ctx} of ${N(P)} people grows at ${N(g)}% per year. If this rate stays constant, about how many people will live there after ${N(t)} years?`,
    N(P * 2 ** n),
    [N(P * (1 + (g * t) / 100)), N(P * 2 ** (n + 1)), N(P * 2 * n)],
    `At ${N(g)}% the doubling time is 70 ÷ ${N(g)} = ${N(70 / g)} years, so ${N(t)} years is ${n} doublings and the population is ${N(P)} × 2^${n} = ${N(P * 2 ** n)}. Treating growth as linear, or counting an extra doubling, gives the other values.`,
  );
});

const netGrowthRate = tpl("esc-t-net-growth-rate", SK_POP, (r) => {
  const b = r.int(12, 40);
  const d = r.int(4, 12);
  const i = r.int(2, 9);
  const e = r.int(1, 7);
  const net = b - d + i - e;
  if (net <= 0) throw new Error("positive only");
  const place = r.pick(["Country Q", "Island nation R", "Province S", "Region T"]);
  return made(
    `In ${place}, the annual birth rate is ${b} per 1,000 people, the death rate is ${d} per 1,000, immigration is ${i} per 1,000 and emigration is ${e} per 1,000. What is the annual population growth rate?`,
    `${N(net / 10, 1)}%`,
    [`${N((b - d) / 10, 1)}%`, `${N((b - d + i + e) / 10, 1)}%`, `${N(net / 100, 2)}%`],
    `Growth = (births − deaths + immigration − emigration) ÷ 1,000 = ${net} ÷ 1,000 = ${N(net / 1000, 3)}, which is ${N(net / 10, 1)}%. Leaving out migration, adding emigration, or mishandling the factor of 10 gives the other rates.`,
  );
});

const tenPercentForward = tpl("esc-t-ten-percent-forward", SK_ECO, (r) => {
  const k = r.pick([2, 3, 4, 5, 8, 12, 25]);
  const E = k * 10000;
  const L = r.pick([2, 3, 4]);
  const names = ["primary", "secondary", "tertiary", "quaternary"];
  const level = names[L - 1]!;
  const ecos = ["a temperate grassland", "a salt marsh", "a coral reef", "a deciduous forest", "an open-ocean food web"];
  return made(
    `The producers in ${r.pick(ecos)} fix ${N(E)} kcal/m²/yr of energy. Assuming 10% of energy is transferred at each trophic level, how much energy reaches ${level} consumers?`,
    `${N(E / 10 ** L)} kcal/m²/yr`,
    [
      `${N(E / 10 ** (L - 1))} kcal/m²/yr`,
      `${N(E / 10 ** (L + 1), 3)} kcal/m²/yr`,
      `${N(E * (1 - 0.1 * L))} kcal/m²/yr`,
    ],
    `Each transfer keeps 10%, and ${level} consumers are ${L} transfers above the producers, so the energy is ${N(E)} × 0.1^${L} = ${N(E / 10 ** L)} kcal/m²/yr. Using one transfer too few or too many, or subtracting 10% per level, misses the compounding.`,
  );
});

const tenPercentBackward = tpl("esc-t-ten-percent-backward", SK_ECO, (r) => {
  const X = r.pick([4, 5, 8, 12, 15, 20, 50]) * 10;
  const L = r.pick([2, 3]);
  const animals = [
    ["owls", "secondary"],
    ["hawks", "tertiary"],
    ["killer whales", "tertiary"],
    ["small fish", "primary"],
  ] as const;
  const [name, lvl] = r.pick(animals);
  const L2 = lvl === "primary" ? 1 : lvl === "secondary" ? 2 : 3;
  void L;
  return made(
    `A population of ${name} (${lvl} consumers) needs ${N(X)} kcal/m²/yr of energy. If only 10% of energy passes between trophic levels, how much energy must the producers capture?`,
    `${N(X * 10 ** L2)} kcal/m²/yr`,
    [
      `${N(X * 10 ** (L2 - 1))} kcal/m²/yr`,
      `${N(X * 10 ** (L2 + 1))} kcal/m²/yr`,
      `${N(X * 10 * L2)} kcal/m²/yr`,
    ],
    `Working backward, each trophic level must be multiplied by 10, and ${lvl} consumers sit ${L2} levels above producers, so the producers need ${N(X)} × 10^${L2} = ${N(X * 10 ** L2)} kcal/m²/yr. Multiplying by 10 only once per level count is the common mistake.`,
  );
});

const plantWaste = tpl("esc-t-plant-waste-heat", SK_ENERGY, (r) => {
  const input = r.pick([200, 250, 400, 500, 800, 1000]);
  const eff = r.pick([25, 30, 35, 40, 45, 60]);
  const out = (input * eff) / 100;
  const fuel = r.pick(["coal", "natural gas", "biomass", "nuclear fuel"]);
  return made(
    `A power plant burns ${fuel} that releases ${N(input)} MJ of energy per second and converts ${eff}% of it to electricity. How much energy is lost as waste heat each second?`,
    `${N(input - out)} MJ`,
    [`${N(out)} MJ`, `${N(input / (eff / 100), 1)} MJ`, `${N(input - eff)} MJ`],
    `Waste heat is the input not converted: ${N(input)} − ${N(out)} = ${N(input - out)} MJ, since ${eff}% of ${N(input)} is ${N(out)} MJ of useful electricity. Reporting the electricity, dividing by the efficiency, or subtracting a percent from megajoules are traps.`,
  );
});

const APPLIANCES = ["an electric space heater", "a window air conditioner", "a clothes dryer", "a desktop computer and monitor", "a refrigerator-freezer", "an electric water heater"];

const electricityCost = tpl("esc-t-electricity-cost", SK_ENERGY, (r) => {
  const W = r.pick([150, 300, 500, 750, 1000, 1500, 2000]);
  const h = r.pick([2, 3, 4, 5, 6, 8]);
  const days = r.pick([20, 30, 60, 90]);
  const price = r.pick([8, 10, 12, 15, 18, 20]);
  const kwh = (W * h * days) / 1000;
  const cost = (kwh * price) / 100;
  return made(
    `${cap(r.pick(APPLIANCES))} rated at ${N(W)} W runs ${h} hours per day for ${days} days. Electricity costs ${price} cents per kilowatt-hour. About how much does this use cost?`,
    D(cost),
    [D(cost * 1000), D(cost * 100), D(cost / days)],
    `Energy is ${N(W)} W × ${h} h × ${days} days ÷ 1,000 = ${N(kwh)} kWh, and at ${price} cents each the cost is ${D(cost)}. Skipping the watts-to-kilowatts conversion, treating cents as dollars, or counting one day only gives the other amounts.`,
  );
});

const lightingSavings = tpl("esc-t-lighting-savings", SK_ENERGY, (r) => {
  const [W1, W2] = r.pick([
    [60, 10],
    [75, 15],
    [100, 20],
    [40, 8],
    [60, 12],
  ] as const);
  const n = r.pick([10, 20, 25, 40, 50, 100]);
  const h = r.pick([3, 4, 5, 6]);
  const saved = (n * (W1 - W2) * h * 365) / 1000;
  const venue = r.pick(["A school", "An apartment building", "A small office", "A community center"]);
  return made(
    `${venue} replaces ${n} incandescent bulbs (${W1} W each) with LED bulbs (${W2} W each). Each bulb is on ${h} hours per day. How many kilowatt-hours are saved per year?`,
    `${N(saved)} kWh`,
    [`${N((n * (W1 - W2) * h) / 1000)} kWh`, `${N(n * (W1 - W2) * h * 365)} kWh`, `${N((n * W1 * h * 365) / 1000)} kWh`],
    `Savings = ${n} bulbs × (${W1} − ${W2}) W × ${h} h × 365 days ÷ 1,000 = ${N(saved)} kWh. A daily figure, a missing kilowatt conversion, or counting the old bulbs' full use are the usual errors.`,
  );
});

const ld50Table = tpl("esc-t-ld50-table", SK_DATA, (r) => {
  const doses = r.pick([
    [5, 10, 20, 40, 80, 160],
    [1, 2, 4, 8, 16, 32],
    [10, 25, 50, 100, 250, 500],
    [0.5, 1, 2, 4, 8, 16],
  ]);
  const idx = r.pick([2, 3]);
  const mort: number[] = [];
  for (let i = 0; i < 6; i++) {
    if (i < idx) mort.push(Math.min(45, i * 8 + r.int(0, 6)));
    else if (i === idx) mort.push(50);
    else mort.push(Math.min(100, 56 + (i - idx) * 14 + r.int(0, 5)));
  }
  for (let i = 1; i < 6; i++) if (mort[i]! <= mort[i - 1]!) mort[i] = Math.min(100, mort[i - 1]! + 3);
  mort[idx] = 50;
  const chem = r.pick(["Pesticide Q", "Compound R", "Insecticide Z-7", "Herbicide M", "Solvent K"]);
  const species = r.pick(["laboratory mice", "water fleas", "zebrafish", "honeybees"]);
  const alt = [idx - 1, idx + 1, idx < 3 ? idx + 2 : idx - 2];
  return made(
    `Groups of ${species} were exposed to ${chem}. The table shows the percent that died within 48 hours. Based on the table, what is the LD50?`,
    `${N(doses[idx]!)} mg/kg`,
    alt.map((i) => `${N(doses[i]!)} mg/kg`) as [string, string, string],
    `The LD50 is the dose that kills half of the test population, and the ${N(doses[idx]!)} mg/kg group lost 50%. A neighboring dose gives a different mortality, so it is not the lethal dose for half the animals.`,
    {
      id: `esc-ld50-${chem.replace(/\W/g, "")}-${idx}-${doses[0]}`,
      title: "Dose-response data",
      table: {
        caption: `Mortality of ${species} after 48 hours`,
        headers: ["Dose (mg/kg)", "Percent mortality"],
        rows: doses.map((d, i) => [N(d), `${mort[i]}%`]),
      },
    },
  );
});

const ISOTOPES = [
  ["iodine-131", 8, "days"],
  ["cesium-137", 30, "years"],
  ["strontium-90", 29, "years"],
  ["cobalt-60", 5, "years"],
  ["technetium-99m", 6, "hours"],
] as const;

const halfLifeRemaining = tpl("esc-t-half-life-remaining", SK_MATH, (r) => {
  const [iso, T, unit] = r.pick(ISOTOPES);
  const n = r.pick([2, 3, 4, 5]);
  const M = r.pick([320, 640, 960, 1280, 1600, 2560]);
  return made(
    `A sample contains ${N(M)} mg of ${iso}, which has a half-life of ${T} ${unit}. How much remains after ${N(n * T)} ${unit}?`,
    `${N(M / 2 ** n)} mg`,
    [`${N(M / 2 ** (n - 1))} mg`, `${N(M / 2 ** (n + 1))} mg`, `${N(M / (2 * n), 1)} mg`],
    `${N(n * T)} ${unit} is ${n} half-lives, and each one halves the amount, so ${N(M)} ÷ 2^${n} = ${N(M / 2 ** n)} mg. Counting one half-life too few or too many, or dividing by 2n, gives the other values.`,
  );
});

const halfLifeTime = tpl("esc-t-half-life-time", SK_MATH, (r) => {
  const [iso, T, unit] = r.pick(ISOTOPES);
  const n = r.pick([2, 3, 4, 5]);
  const pct = 100 / 2 ** n;
  return made(
    `Waste containing ${iso} (half-life ${T} ${unit}) must decay until only ${N(pct, 3)}% of the original activity remains. How long must it be stored?`,
    `${N(n * T)} ${unit}`,
    [`${N(100 * T / pct)} ${unit}`, `${N((n - 1) * T)} ${unit}`, `${N((n + 1) * T)} ${unit}`],
    `${N(pct, 3)}% is (1/2)^${n}, so ${n} half-lives are needed: ${n} × ${T} = ${N(n * T)} ${unit}. Dividing 100 by the percent counts the fraction rather than the number of halvings, and the neighbors are off by one half-life.`,
  );
});

const carFootprint = tpl("esc-t-car-footprint", SK_GLOBAL, (r) => {
  const mpg = r.pick([20, 25, 30, 40, 50]);
  const miles = r.pick([8000, 10000, 12000, 15000, 20000]);
  const gal = miles / mpg;
  const kg = gal * 8.9;
  return made(
    `A gasoline car is driven ${N(miles)} miles per year and gets ${mpg} miles per gallon. Burning one gallon of gasoline releases about 8.9 kg of CO₂. How much CO₂ does the car release per year?`,
    `${N(kg)} kg`,
    [`${N(gal)} kg`, `${N(miles * mpg * 8.9)} kg`, `${N(miles / (mpg * 8.9))} kg`],
    `Gallons used = ${N(miles)} ÷ ${mpg} = ${N(gal)}, and ${N(gal)} × 8.9 kg = ${N(kg)} kg of CO₂. Reporting gallons, multiplying by miles per gallon, or dividing by the emission factor each misuse the units.`,
  );
});

const homeFootprint = tpl("esc-t-home-footprint", SK_GLOBAL, (r) => {
  const kwh = r.pick([400, 600, 750, 900, 1000, 1200]);
  const f = r.pick([0.2, 0.4, 0.5, 0.8, 0.9]);
  const yr = (kwh * 12 * f) / 1000;
  const src = r.pick(["a coal-heavy grid", "a mixed grid", "a hydropower-heavy grid", "a natural-gas grid"]);
  return made(
    `A household on ${src} uses ${N(kwh)} kWh of electricity each month. The grid emits ${f} kg of CO₂ per kWh. How many metric tons of CO₂ does the household's electricity cause per year? (1 metric ton = 1,000 kg)`,
    `${N(yr, 3)} metric tons`,
    [`${N(yr / 12, 3)} metric tons`, `${N(yr * 1000)} metric tons`, `${N(kwh / f / 1000, 3)} metric tons`],
    `Annual emissions = ${N(kwh)} × 12 × ${f} = ${N(kwh * 12 * f)} kg = ${N(yr, 3)} metric tons. Using one month, skipping the kilogram-to-ton conversion, or dividing by the emission factor are the errors.`,
  );
});

const capacityPercent = tpl("esc-t-percent-of-k", SK_POP, (r) => {
  const K = r.pick([200, 400, 500, 800, 1000, 1200, 2000]);
  const f = r.pick([20, 25, 40, 45, 60, 65, 75, 80]);
  const Nn = (K * f) / 100;
  const sp = r.pick(["white-tailed deer", "elk", "sea otters", "reindeer", "a freshwater snail"]);
  const where = r.pick(["a preserve", "an island", "a lake basin", "a national park"]);
  return made(
    `${cap(where)} can support ${N(K)} ${sp} (its carrying capacity). The current population is ${N(Nn)}. The population is at what percent of the carrying capacity?`,
    `${f}%`,
    [`${100 - f}%`, `${N((K / Nn) * 100, 1)}%`, `${N((Nn / (K - Nn)) * 100, 1)}%`],
    `Percent of carrying capacity = ${N(Nn)} ÷ ${N(K)} × 100 = ${f}%. Using the unfilled share, inverting the ratio, or dividing by the remaining room each address a different question.`,
  );
});

const roomToK = tpl("esc-t-room-to-k", SK_POP, (r) => {
  const K = r.pick([600, 800, 1000, 1500, 2500, 4000]);
  const Nn = K * r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.75]);
  const sp = r.pick(["bison", "razorbill pairs", "bighorn sheep", "a fish population", "a beetle population"]);
  return made(
    `Wildlife managers estimate the carrying capacity of a refuge at ${N(K)} ${sp}. The population is ${N(Nn)}. By about how many individuals can it still grow before reaching carrying capacity?`,
    N(K - Nn),
    [N(K + Nn), N(Nn), N(K - 2 * Nn)],
    `Remaining growth is carrying capacity minus the current size, ${N(K)} − ${N(Nn)} = ${N(K - Nn)}. Adding the two, reporting the current size, or doubling the current size subtracts the wrong quantity.`,
  );
});

const nppCalc = tpl("esc-t-npp", SK_ECO, (r) => {
  const gpp = r.pick([2400, 3000, 4000, 5000, 6400, 8000]);
  const resp = gpp * r.pick([0.25, 0.4, 0.5, 0.6]);
  const eco = r.pick(["a tropical rain forest", "a kelp forest", "a wheat field", "an estuary", "a tundra meadow"]);
  return made(
    `In ${eco}, gross primary productivity is ${N(gpp)} kcal/m²/yr and producers use ${N(resp)} kcal/m²/yr in respiration. What is the net primary productivity?`,
    `${N(gpp - resp)} kcal/m²/yr`,
    [`${N(gpp + resp)} kcal/m²/yr`, `${N(resp)} kcal/m²/yr`, `${N(gpp / resp, 2)} kcal/m²/yr`],
    `Net primary productivity is gross productivity minus producer respiration, ${N(gpp)} − ${N(resp)} = ${N(gpp - resp)} kcal/m²/yr, the energy left for consumers. Adding, reporting respiration, or dividing do not measure that.`,
  );
});

const nppShare = tpl("esc-t-npp-share", SK_ECO, (r) => {
  const gpp = r.pick([2000, 2500, 4000, 5000, 8000]);
  const share = r.pick([40, 50, 60, 70, 80]);
  const resp = (gpp * (100 - share)) / 100;
  const eco = r.pick(["a salt marsh", "a coral reef", "a cornfield", "an alpine meadow", "a mangrove forest"]);
  return made(
    `Producers in ${eco} capture ${N(gpp)} kcal/m²/yr and respire ${N(resp)} kcal/m²/yr. What percent of gross primary productivity is stored as net primary productivity?`,
    `${share}%`,
    [`${100 - share}%`, `${N(gpp - resp)}%`, `${N((gpp / (gpp - resp)) * 100, 1)}%`],
    `NPP is ${N(gpp)} − ${N(resp)} = ${N(gpp - resp)} kcal/m²/yr, and ${N(gpp - resp)} ÷ ${N(gpp)} = ${share}% of GPP. The respired share, the raw number, and an inverted ratio are traps.`,
  );
});

const biomagnification = tpl("esc-t-biomagnification", SK_POLL, (r) => {
  const c = r.pick([0.2, 0.5, 1, 2, 4]);
  const k = r.pick([5, 8, 10]);
  const L = r.pick([2, 3, 4]);
  const topNames = ["small fish", "large fish", "fish-eating birds"];
  const chem = r.pick(["a persistent pesticide", "methylmercury", "a PCB mixture", "a flame-retardant compound"]);
  return made(
    `A lake contains ${chem} at ${c} ppb in plankton. At each step up the food chain the concentration in tissue increases about ${k}-fold. About what concentration is expected in organisms ${L} steps above the plankton, such as ${topNames[Math.min(L - 1, 2)]}?`,
    `${N(c * k ** L)} ppb`,
    [`${N(c * k * L)} ppb`, `${N(c * k ** (L - 1))} ppb`, `${N(c + k * L)} ppb`],
    `Biomagnification multiplies at every trophic step, so ${c} × ${k}^${L} = ${N(c * k ** L)} ppb. Multiplying once by the step count, using one step too few, or adding rather than multiplying under-predicts the buildup.`,
  );
});

const markRecapture = tpl("esc-t-mark-recapture", SK_POP, (r) => {
  const M = r.pick([40, 60, 80, 100, 120, 150]);
  const C = r.pick([50, 60, 80, 90, 100, 120, 150]);
  const R = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
  if ((M * C) % R !== 0) throw new Error("not clean");
  const sp = r.pick(["box turtles", "minnows in a pond", "ground beetles", "garter snakes", "bats in a cave"]);
  const est = (M * C) / R;
  return made(
    `Researchers mark ${M} ${sp}, release them, and later capture ${C}, of which ${R} are marked. Using the Lincoln–Petersen method, what is the estimated population size?`,
    N(est),
    [N((M * R) / C, 1), N(M + C - R), N((C * R) / M, 1)],
    `The estimate is (marked × second sample) ÷ recaptured = ${M} × ${C} ÷ ${R} = ${N(est)}. Swapping the ratio, adding the counts, or placing the recaptures in the numerator misuses the proportion.`,
  );
});

const quadrat = tpl("esc-t-quadrat", SK_DATA, (r) => {
  const m = r.int(3, 12);
  const d1 = r.int(1, 3);
  const d2 = r.int(1, 2);
  const counts = r.shuffle([m + d1, m - d1, m + d2, m - d2, m]);
  const A = r.pick([400, 800, 1200, 2000, 2400, 5000]);
  const sum = counts.reduce((a, b) => a + b, 0);
  const plant = r.pick(["wild lupine plants", "sea stars", "dandelions", "barnacles", "native bunchgrass clumps"]);
  return made(
    `Students counted ${plant} in five random 0.25 m² quadrats and found ${counts.join(", ")}. If the study area is ${N(A)} m², about how many are in the whole area?`,
    N(m * 4 * A),
    [N(m * A), N(sum * 4 * A), N(m * A * 0.25)],
    `The mean is ${m} per quadrat, which is ${m * 4} per m² when quadrats are 0.25 m², and ${m * 4} × ${N(A)} = ${N(m * 4 * A)}. Ignoring the quadrat size, using the total instead of the mean, or multiplying by 0.25 reverses the scaling.`,
  );
});

const ppmMass = tpl("esc-t-ppm-mass", SK_POLL, (r) => {
  const ppm = r.pick([2, 5, 8, 12, 25, 40, 60]);
  const V = r.pick([500, 2000, 5000, 20000, 50000]);
  const g = (ppm * V) / 1000;
  const ctx = r.pick(["a pond", "a municipal reservoir", "a storage tank", "a lagoon"]);
  const what = r.pick(["nitrate", "lead", "chloride", "dissolved phosphate"]);
  return made(
    `${cap(ctx)} holds ${N(V)} liters of water with ${what} at ${ppm} ppm (about ${ppm} mg per liter). How many grams of ${what} are dissolved in it?`,
    `${N(g)} g`,
    [`${N(g * 1000)} g`, `${N(g / 1000, 4)} g`, `${N(V / ppm, 1)} g`],
    `${ppm} mg/L × ${N(V)} L = ${N(ppm * V)} mg, which is ${N(g)} g after dividing by 1,000 mg per gram. Leaving the milligram figure, dividing twice, or dividing volume by concentration gets the units wrong.`,
  );
});

const toiletSavings = tpl("esc-t-water-savings", SK_LAND, (r) => {
  const [oldv, newv] = r.pick([
    [3.5, 1.5],
    [5, 2],
    [6, 1.5],
    [4, 1.6],
  ] as const);
  const people = r.pick([2, 3, 4, 5, 6]);
  const f = r.pick([4, 5, 6]);
  const saved = people * f * (oldv - newv) * 365;
  return made(
    `A household of ${people} replaces a toilet that uses ${oldv} gallons per flush with one that uses ${newv}. Each person flushes ${f} times per day. About how many gallons are saved per year?`,
    N(saved),
    [N(saved / 365), N(people * f * newv * 365), N(people * f * oldv * 365)],
    `Savings = ${people} × ${f} × (${oldv} − ${newv}) × 365 = ${N(saved)} gallons. A one-day figure, or the total use of only the new or old toilet, is not the difference over a year.`,
  );
});

const irrigationEff = tpl("esc-t-irrigation-efficiency", SK_LAND, (r) => {
  const W = r.pick([60, 120, 180, 240, 300, 480]);
  const e = r.pick([25, 40, 60, 75, 80]);
  const crop = r.pick(["almond orchards", "cotton fields", "a rice paddy", "a vineyard", "alfalfa"]);
  const sys = r.pick(["a flood-irrigation system", "a sprinkler system", "a drip system", "an open-ditch system"]);
  const take = (W * 100) / e;
  return made(
    `${cap(crop)} need ${N(W)} acre-feet of water to reach the plants' roots. ${cap(sys)} delivers ${e}% of the water it withdraws to the plants. How much water must be withdrawn?`,
    `${N(take)} acre-feet`,
    [`${N((W * e) / 100)} acre-feet`, `${N((W * (100 - e)) / 100)} acre-feet`, `${N(W / (1 - e / 100) - W)} acre-feet`],
    `Because only ${e}% reaches the crop, the withdrawal is ${N(W)} ÷ ${e / 100} = ${N(take)} acre-feet. Multiplying by the efficiency, reporting the loss, or the extra water alone answers a different question.`,
  );
});

const runoff = tpl("esc-t-runoff", SK_LAND, (r) => {
  const ha = r.pick([1, 2, 3, 5, 10]);
  const cm = r.pick([2, 3, 5, 8]);
  const c = r.pick([0.2, 0.5, 0.8, 0.9]);
  const vol = (cm / 100) * ha * 10000 * c;
  const surf = r.pick(["a shopping-center parking lot", "a paved warehouse yard", "a suburban subdivision", "a school campus"]);
  return made(
    `A ${cm}-cm storm falls on ${surf} covering ${ha} hectare${ha > 1 ? "s" : ""}. The runoff coefficient is ${c} (the fraction of rain that runs off). About how many cubic meters of runoff are produced? (1 hectare = 10,000 m²)`,
    `${N(vol)} m³`,
    [`${N(vol * 100)} m³`, `${N((cm / 100) * ha * 10000)} m³`, `${N((cm / 100) * ha * c, 4)} m³`],
    `Rain depth is ${cm / 100} m over ${N(ha * 10000)} m², so ${cm / 100} × ${N(ha * 10000)} × ${c} = ${N(vol)} m³. Leaving depth in centimeters, forgetting the coefficient, or leaving the area in hectares gives the other volumes.`,
  );
});

const windOutput = tpl("esc-t-wind-output", SK_ENERGY, (r) => {
  const cap1 = r.pick([1.5, 2, 2.5, 3, 4]);
  const cf = r.pick([0.25, 0.3, 0.35, 0.4]);
  const n = r.pick([4, 10, 20, 50]);
  const out = n * cap1 * cf * 8760;
  return made(
    `A wind farm has ${n} turbines, each with a rated capacity of ${cap1} MW, and a capacity factor of ${cf}. About how many megawatt-hours does it generate per year? (There are 8,760 hours in a year.)`,
    `${N(out)} MWh`,
    [`${N(n * cap1 * 8760)} MWh`, `${N(n * cap1 * cf * 365)} MWh`, `${N(n * cap1 * (1 - cf) * 8760)} MWh`],
    `Output = ${n} × ${cap1} MW × ${cf} × 8,760 h = ${N(out)} MWh. Ignoring the capacity factor, using days instead of hours, or using the unused share each give a different number.`,
  );
});

const solarOutput = tpl("esc-t-solar-output", SK_ENERGY, (r) => {
  const A = r.pick([20, 30, 40, 50, 60, 100]);
  const ins = r.pick([4, 5, 5.5, 6]);
  const eff = r.pick([15, 18, 20, 22]);
  const daily = A * ins * (eff / 100);
  return made(
    `A rooftop array covers ${A} m² and the site receives an average of ${ins} kWh of sunlight per m² per day. The panels are ${eff}% efficient. About how many kWh of electricity do they produce per year?`,
    N(daily * 365),
    [N(daily), N(A * ins * 365), N(A * ins * (1 - eff / 100) * 365)],
    `Daily output is ${A} × ${ins} × ${eff / 100} = ${N(daily)} kWh, so the year gives ${N(daily)} × 365 = ${N(daily * 365)} kWh. A single day, ignoring efficiency, or using the wasted share are the errors.`,
  );
});

const payback = tpl("esc-t-payback", SK_ENERGY, (r) => {
  const cost = r.pick([8000, 12000, 15000, 20000, 24000]);
  const credit = r.pick([10, 20, 25, 30, 40]);
  const net = (cost * (100 - credit)) / 100;
  const y = r.pick([4, 5, 6, 8, 10, 12]);
  if (net % y !== 0) throw new Error("not clean");
  const s = net / y;
  const what = r.pick(["a rooftop solar system", "a heat-pump water heater", "a ground-source heat pump", "an insulation and window upgrade"]);
  return made(
    `A homeowner buys ${what} for ${D(cost, 0)} and receives a ${credit}% tax credit. The system saves ${D(s, 0)} per year in energy costs. After the credit, what is the payback period?`,
    `${y} years`,
    [`${N(cost / s, 1)} years`, `${N((cost * credit) / 100 / s, 1)} years`, `${N((cost + (cost * credit) / 100) / s, 1)} years`],
    `The net cost is ${D(cost, 0)} × ${(100 - credit) / 100} = ${D(net, 0)}, and ${D(net, 0)} ÷ ${D(s, 0)} per year = ${y} years. Ignoring the credit, using only the credit, or adding it to the price changes the cost being repaid.`,
  );
});

const fuelSavings = tpl("esc-t-fuel-savings", SK_ENERGY, (r) => {
  const [o, n2] = r.pick([
    [20, 40],
    [25, 50],
    [30, 60],
    [24, 48],
    [15, 30],
    [20, 25],
  ] as const);
  const miles = r.pick([10000, 12000, 15000, 18000]);
  const price = r.pick([3, 3.5, 4, 4.5]);
  const g0 = miles / o;
  const g1 = miles / n2;
  const save = (g0 - g1) * price;
  return made(
    `A commuter drives ${N(miles)} miles per year and replaces a ${o} mpg car with a ${n2} mpg car. Gasoline costs ${D(price)} per gallon. How much does the commuter save on fuel each year?`,
    D(save),
    [D(g0 * price), D(g1 * price), N(g0 - g1, 1) + " gallons"],
    `Old fuel use is ${N(miles)} ÷ ${o} = ${N(g0, 1)} gallons and new use is ${N(g1, 1)}, a difference of ${N(g0 - g1, 1)} gallons worth ${D(save)}. The cost of either car alone, or the gallons without a price, is not the dollar saving.`,
  );
});

const cogeneration = tpl("esc-t-cogeneration", SK_ENERGY, (r) => {
  const X = r.pick([100, 200, 400, 500]);
  const e = X * r.pick([0.25, 0.3, 0.35, 0.4]);
  const h = X * r.pick([0.3, 0.4, 0.45, 0.5]);
  const total = ((e + h) / X) * 100;
  if (total > 90) throw new Error("too high");
  return made(
    `A combined heat and power plant uses fuel containing ${N(X)} MJ of energy. It produces ${N(e)} MJ of electricity and captures ${N(h)} MJ of heat for nearby buildings. What is its overall efficiency?`,
    `${N(total)}%`,
    [`${N((e / X) * 100)}%`, `${N((h / X) * 100)}%`, `${N((e + h) / 2 / X * 100)}%`],
    `Overall efficiency counts all useful energy, (${N(e)} + ${N(h)}) ÷ ${N(X)} = ${N(total)}%. Electricity alone, heat alone, or averaging the two outputs understates what the plant delivers.`,
  );
});

const scrubber = tpl("esc-t-scrubber", SK_POLL, (r) => {
  const E = r.pick([800, 1000, 2000, 4000, 5000, 12000]);
  const p = r.pick([60, 75, 80, 90, 95]);
  const out = (E * (100 - p)) / 100;
  const gas = r.pick(["sulfur dioxide", "nitrogen oxides", "particulate matter", "mercury"]);
  return made(
    `A coal plant emits ${N(E)} tons of ${gas} per year. Control equipment removes ${p}% of it. How many tons are still emitted each year?`,
    `${N(out)} tons`,
    [`${N((E * p) / 100)} tons`, `${N(E - p)} tons`, `${N(E / (1 - p / 100))} tons`],
    `If ${p}% is removed, ${100 - p}% remains: ${N(E)} × ${(100 - p) / 100} = ${N(out)} tons. The amount removed, subtracting a percent from tons, or dividing by the remaining fraction answers other questions.`,
  );
});

const capTrade = tpl("esc-t-cap-and-trade", SK_POLL, (r) => {
  const cap1 = r.pick([20000, 40000, 50000, 80000]);
  const over = r.pick([2000, 4000, 5000, 8000, 10000]);
  const price = r.pick([15, 25, 40, 60]);
  const emits = cap1 + over;
  return made(
    `Under a cap-and-trade program a factory holds allowances for ${N(cap1)} tons of CO₂ but emits ${N(emits)} tons. Allowances sell for ${D(price, 0)} per ton. What does the factory pay to cover its extra emissions?`,
    D(over * price, 0),
    [D(emits * price, 0), D(cap1 * price, 0), D(over / price, 0)],
    `The factory is ${N(over)} tons over its cap, so it buys ${N(over)} allowances at ${D(price, 0)}: ${D(over * price, 0)}. Paying for every ton, only the capped tons, or dividing by the price misreads what must be bought.`,
  );
});

const gwp = tpl("esc-t-co2-equivalent", SK_GLOBAL, (r) => {
  const m1 = r.pick([10, 20, 50, 100, 200]);
  const m2 = r.pick([1, 2, 4, 5, 10]);
  const co2 = r.pick([100, 300, 500, 1000]);
  const total = co2 + m1 * 28 + m2 * 265;
  const src = r.pick(["a landfill and fertilizer plant", "a dairy and cropland operation", "a wastewater and manufacturing site", "a rice and livestock farm"]);
  return made(
    `${cap(src)} releases ${N(co2)} metric tons of CO₂, ${N(m1)} metric tons of methane (global warming potential 28) and ${N(m2)} metric tons of nitrous oxide (global warming potential 265) in a year. What is the total in metric tons of CO₂ equivalent?`,
    N(total),
    [N(co2 + m1 + m2), N(m1 * 28 + m2 * 265), N(co2 + (m1 + m2) * 28)],
    `Each gas is multiplied by its warming potential and then added: ${N(co2)} + ${N(m1)} × 28 + ${N(m2)} × 265 = ${N(total)}. Adding the raw masses, dropping CO₂, or applying one weight to both gases misses the strong potency of nitrous oxide.`,
  );
});

const sequestration = tpl("esc-t-sequestration", SK_GLOBAL, (r) => {
  const A = r.pick([100, 300, 500, 1000, 2500]);
  const rate = r.pick([2, 3, 4, 5]);
  const co2 = A * rate * 3.67;
  const kind = r.pick(["a regrowing hardwood forest", "a planted pine stand", "a restored mangrove stand", "a young tropical plantation"]);
  return made(
    `${cap(kind)} of ${N(A)} hectares stores ${rate} metric tons of carbon per hectare each year. Each ton of carbon corresponds to 3.67 tons of CO₂. How many tons of CO₂ are removed from the atmosphere each year?`,
    N(co2),
    [N(A * rate), N((A * rate) / 3.67, 1), N(A * 3.67)],
    `Carbon stored is ${N(A)} × ${rate} = ${N(A * rate)} t, and converting to CO₂ multiplies by 3.67, giving ${N(co2)} t. Leaving it as carbon, dividing by 3.67, or ignoring the storage rate do not.`,
  );
});

const albedoCalc = tpl("esc-t-albedo", SK_GLOBAL, (r) => {
  const inc = r.pick([340, 500, 800, 1000]);
  const [surface, a] = r.pick([
    ["fresh snow", 0.8],
    ["sea ice", 0.5],
    ["dark forest", 0.1],
    ["bare desert sand", 0.3],
    ["open ocean", 0.06],
    ["melting snow", 0.6],
  ] as const);
  const abs = inc * (1 - a);
  return made(
    `Sunlight reaches ${surface} at ${N(inc)} W/m². The albedo of the surface is ${a}. How much energy per square meter is absorbed?`,
    `${N(abs, 1)} W/m²`,
    [`${N(inc * a, 1)} W/m²`, `${N(inc / a, 1)} W/m²`, `${N(inc * (1 + a), 1)} W/m²`],
    `Albedo is the reflected fraction, so the absorbed share is 1 − ${a} = ${N(1 - a)} and ${N(inc)} × ${N(1 - a)} = ${N(abs, 1)} W/m². The reflected amount, dividing by albedo, or adding it are not the absorbed energy.`,
  );
});

const nutrientLoad = tpl("esc-t-nutrient-load", SK_POLL, (r) => {
  const Q = r.pick([2, 5, 10, 20]);
  const c = r.pick([1, 2, 5, 10]);
  const kg = Q * c * 86.4;
  const river = r.pick(["A river", "A farm drainage canal", "A creek below a feedlot", "A tidal stream"]);
  return made(
    `${river} flows at ${Q} m³/s and carries nitrate at ${c} mg/L. About how many kilograms of nitrate pass a point each day? (1 m³ = 1,000 L; 1 day = 86,400 s; 1 kg = 1,000,000 mg)`,
    `${N(kg, 1)} kg/day`,
    [`${N(kg / 1000, 4)} kg/day`, `${N(kg * 1000)} kg/day`, `${N(Q * c)} kg/day`],
    `Each second carries ${Q} × 1,000 L × ${c} mg/L = ${N(Q * c * 1000)} mg, and over 86,400 s that is ${N(Q * c * 86.4)} kg. Skipping the liter conversion, over-converting, or leaving the per-second figure misstates the daily load.`,
  );
});

const simpson = tpl("esc-t-simpson", SK_DATA, (r) => {
  const sets = [
    [50, 30, 10, 10],
    [40, 30, 20, 10],
    [70, 10, 10, 10],
    [25, 25, 25, 25],
    [60, 20, 10, 10],
    [45, 35, 15, 5],
    [80, 10, 5, 5],
  ];
  const counts = r.shuffle(r.pick(sets));
  const sum2 = counts.reduce((s, n) => s + (n / 100) ** 2, 0);
  const hab = r.pick(["a restored prairie", "a pine plantation", "a tidal pool", "an old-growth plot", "a pasture"]);
  return made(
    `A sample of ${hab} found 100 individuals of four species: ${counts.join(", ")}. Simpson's diversity index is 1 − Σ(n/N)², where n is the number of one species and N is the total. What is the index?`,
    N(1 - sum2, 3),
    [N(sum2, 3), N(4 / 100, 2), N(1 - Math.max(...counts) / 100, 2)],
    `Squaring each proportion and summing gives ${N(sum2, 3)}, and 1 − ${N(sum2, 3)} = ${N(1 - sum2, 3)}. Reporting the sum of squares, richness divided by individuals, or only the dominant species mishandles the formula.`,
  );
});

const dependency = tpl("esc-t-dependency", SK_POP, (r) => {
  const tot = r.pick([20, 50, 60, 75, 80]);
  const u = Math.round(tot * r.pick([0.4, 0.5, 0.6, 0.7]));
  const o = tot - u;
  const wk = 100 - tot;
  const country = r.pick(["Country A", "Country B", "Country C", "Country D"]);
  return made(
    `In ${country}, ${u}% of the population is under 15, ${o}% is 65 or older, and the rest is working-age. How many dependents (under 15 or 65 and older) are there per 100 working-age people?`,
    N((tot / wk) * 100, 1),
    [N(tot, 1), N((wk / tot) * 100, 1), N((u / wk) * 100, 1)],
    `Dependents are ${u}% + ${o}% = ${tot}% against ${wk}% working-age people, so ${tot} ÷ ${wk} × 100 = ${N((tot / wk) * 100, 1)}. Reporting the share itself, inverting the ratio, or counting only the young leaves the comparison wrong.`,
  );
});

const phChange = tpl("esc-t-ph-change", SK_POLL, (r) => {
  const a = r.pick([6, 7, 8]);
  const d = r.pick([2, 3, 4]);
  const water = r.pick(["A lake", "A mountain stream", "A rain sample", "A pond near a smelter"]);
  return made(
    `${water} falls from pH ${a} to pH ${a - d} after acid deposition. About how many times more acidic is it now?`,
    N(10 ** d),
    [N(10 * d), N(d), N(10 ** (d - 1))],
    `The pH scale is logarithmic, so a drop of ${d} units is a ${N(10 ** d)}-fold increase in hydrogen ion concentration. Multiplying 10 by the drop, using the drop itself, or one power of ten too few treats the scale as linear.`,
  );
});

const eroiCalc = tpl("esc-t-eroi", SK_ENERGY, (r) => {
  const inv = r.pick([50, 100, 200, 400]);
  const k = r.pick([3, 5, 8, 12, 20, 30]);
  const out = inv * k;
  const src = r.pick(["a wind farm", "a tar-sands operation", "a corn-ethanol plant", "a hydroelectric dam", "a coal mine"]);
  return made(
    `Over its lifetime, ${src} returns ${N(out)} GJ of usable energy and requires ${N(inv)} GJ to build and operate. What is its energy return on investment (energy returned ÷ energy invested)?`,
    N(k),
    [N(out - inv), N(1 / k, 3), N(k - 1)],
    `The ratio is ${N(out)} ÷ ${N(inv)} = ${k}. The net energy gain, the inverted ratio, and the net gain per unit invested are different quantities from the return ratio.`,
  );
});

const carbonPrice = tpl("esc-t-carbon-price", SK_POLL, (r) => {
  const Y = r.pick([10000, 20000, 50000, 100000]);
  const p = r.pick([20, 30, 40, 50]);
  const price = r.pick([25, 50, 80, 100]);
  const cut = (Y * p) / 100;
  return made(
    `A plant emits ${N(Y)} metric tons of CO₂ per year and faces a carbon tax of ${D(price, 0)} per ton. A retrofit cuts its emissions by ${p}%. How much less tax does it pay each year?`,
    D(cut * price, 0),
    [D(Y * price, 0), D((Y - cut) * price, 0), D(price * p, 0)],
    `The retrofit removes ${N(cut)} tons, and ${N(cut)} × ${D(price, 0)} = ${D(cut * price, 0)} in tax. The original bill, the remaining bill, or the product of price and percent do not measure the reduction.`,
  );
});

const logisticGrowth = tpl("esc-t-logistic", SK_POP, (r) => {
  const K = r.pick([500, 1000, 2000, 5000]);
  const f = r.pick([0.2, 0.4, 0.5, 0.6]);
  const Nn = K * f;
  const rate = r.pick([0.1, 0.2, 0.5]);
  const g = rate * Nn * (1 - Nn / K);
  const sp = r.pick(["yeast cells in a vat", "a fish stock", "a deer herd", "a grassland rodent population"]);
  return made(
    `${cap(sp)} follows logistic growth with r = ${rate} per year and carrying capacity K = ${N(K)}. Population change per year is r·N·(1 − N/K). What is the change per year when N = ${N(Nn)}?`,
    N(g, 1),
    [N(rate * Nn, 1), N(rate * (1 - Nn / K), 3), N(rate * Nn * (Nn / K), 1)],
    `Growth is ${rate} × ${N(Nn)} × (1 − ${N(f)}) = ${N(g, 1)} individuals per year. Dropping the capacity term, dropping the population, or using N/K instead of 1 − N/K ignores environmental resistance.`,
  );
});

const footprintEarths = tpl("esc-t-footprint", SK_GLOBAL, (r) => {
  const k = r.pick([2, 3, 4, 5, 6]);
  const f = k * 1.5;
  const where = r.pick(["Country X", "Country Y", "a wealthy city", "an average resident of Nation W"]);
  return made(
    `Earth has about 1.5 global hectares of biologically productive area per person. The ecological footprint of ${where} is ${N(f)} global hectares per person. If everyone lived this way, about how many Earths would be needed?`,
    N(k),
    [N(f - 1.5, 1), N(f * 1.5, 2), N(1.5 / f, 2)],
    `Earths needed = footprint ÷ available area = ${N(f)} ÷ 1.5 = ${k}. Subtracting, multiplying, or inverting the ratio gives a different quantity from how many planets the lifestyle requires.`,
  );
});

const landfill = tpl("esc-t-landfill", SK_LAND, (r) => {
  const P = r.pick([20000, 50000, 100000, 250000, 400000]);
  const w = r.pick([1.5, 2, 2.5]);
  const rec = r.pick([20, 25, 30, 40, 50]);
  const total = (P * w * 365) / 1000;
  const land = (total * (100 - rec)) / 100;
  const city = r.pick(["A town", "A city", "A county", "A suburban district"]);
  return made(
    `${city} of ${N(P)} people produces ${w} kg of solid waste per person per day, and ${rec}% of it is recycled or composted. How many metric tons go to the landfill per year? (1 metric ton = 1,000 kg)`,
    N(land),
    [N((total * rec) / 100), N((P * w * (100 - rec)) / 100 / 1000), N((P * w * 365 * (100 - rec)) / 100)],
    `Annual waste is ${N(P)} × ${w} × 365 ÷ 1,000 = ${N(total)} t, and ${100 - rec}% of it is landfilled, ${N(land)} t. The recycled amount, a single day, or kilograms instead of tons answer other questions.`,
  );
});

const coalNeeded = tpl("esc-t-coal-needed", SK_ENERGY, (r) => {
  const kwh = r.pick([500, 1000, 2000, 5000]);
  const eff = r.pick([25, 30, 40, 50]);
  const e = r.pick([20, 25, 30]);
  const kg = (kwh * 3.6) / ((eff / 100) * e);
  return made(
    `A plant is ${eff}% efficient and burns coal that releases ${e} MJ per kg. One kWh equals 3.6 MJ. How many kilograms of coal are needed to deliver ${N(kwh)} kWh of electricity?`,
    `${N(kg, 1)} kg`,
    [`${N((kwh * 3.6) / e, 1)} kg`, `${N(kwh / ((eff / 100) * e), 1)} kg`, `${N((kwh * 3.6 * (eff / 100)) / e, 1)} kg`],
    `Electricity is ${N(kwh)} × 3.6 = ${N(kwh * 3.6)} MJ, the fuel energy must be that divided by ${eff / 100}, and dividing by ${e} MJ/kg gives ${N(kg, 1)} kg. Ignoring efficiency, skipping the kWh-to-MJ step, or multiplying by the efficiency each miss a step.`,
  );
});

const discharge = tpl("esc-t-discharge", SK_DATA, (r) => {
  const w = r.pick([4, 5, 8, 10, 20]);
  const d = r.pick([0.5, 0.8, 1, 1.5, 2]);
  const v = r.pick([0.2, 0.5, 1, 1.5]);
  const Q = w * d * v;
  const stream = r.pick(["a stream", "a restored river channel", "a drainage canal", "a mountain river"]);
  return made(
    `${cap(stream)} is ${w} m wide, ${d} m deep on average, and flows at ${v} m/s. What is its discharge (volume per second)?`,
    `${N(Q, 2)} m³/s`,
    [`${N(w * d, 2)} m³/s`, `${N(w + d + v, 2)} m³/s`, `${N((w * d) / v, 2)} m³/s`],
    `Discharge is cross-sectional area times velocity, ${w} × ${d} × ${v} = ${N(Q, 2)} m³/s. Area alone, a sum of dimensions, or dividing by velocity do not give a volume per second.`,
  );
});

const fertilizerBags = tpl("esc-t-fertilizer", SK_LAND, (r) => {
  const pctN = r.pick([10, 20, 25]);
  const bag = 50;
  const perBag = (bag * pctN) / 100;
  const rate = r.pick([30, 40, 50, 60, 80]);
  const acres = r.pick([2, 5, 8, 10]);
  const need = rate * acres;
  if (need % perBag !== 0) throw new Error("not clean");
  const crop = r.pick(["corn", "wheat", "sorghum", "turfgrass"]);
  return made(
    `A farmer plans to apply ${rate} pounds of nitrogen per acre to ${acres} acres of ${crop}. The fertilizer comes in ${bag}-pound bags that are ${pctN}% nitrogen by weight. How many bags are needed?`,
    N(need / perBag),
    [N(need / bag), N(rate / perBag, 1), N((need * pctN) / 100 / bag, 1)],
    `Each bag holds ${bag} × ${pctN / 100} = ${N(perBag)} lb of nitrogen, and ${N(need)} lb ÷ ${N(perBag)} = ${N(need / perBag)} bags. Treating the bag as pure nitrogen, applying to one acre only, or multiplying by the percent twice miscounts.`,
  );
});

const ADDITIONAL = [
  // Per-capita energy: how many times larger
  tpl("esc-t-per-capita-energy", SK_ENERGY, (r) => {
    const a = r.pick([2, 3, 4, 6, 8]);
    const b = r.pick([250, 300, 500, 600]);
    const popA = r.pick([5, 10, 20, 40]);
    const popB = r.pick([100, 200, 400]);
    const totA = a * b * popA;
    const totB = b * popB;
    const n1 = r.pick(["Nation P", "Nation M"]);
    const n2 = r.pick(["Nation Q", "Nation N"]);
    return made(
      `${n1} (population ${N(popA)} million) uses ${N(totA)} petajoules of energy per year, and ${n2} (population ${N(popB)} million) uses ${N(totB)} petajoules. How many times larger is ${n1}'s per capita use than ${n2}'s?`,
      N(totA / popA / (totB / popB)),
      [N(totA / totB, 2), N(popB / popA, 2), N(totA - totB)],
      `Per capita use is ${N(totA / popA)} PJ per million people for the first nation and ${N(totB / popB)} for the second, a ratio of ${N(totA / popA / (totB / popB))}. Comparing totals or populations alone ignores that per capita means dividing by population.`,
    );
  }),
  // Percent of total in energy mix
  tpl("esc-t-energy-mix", SK_ENERGY, (r) => {
    const tot = r.pick([200, 400, 500, 800]);
    const a = r.pick([20, 25, 30, 35, 40]);
    const b = r.pick([10, 15, 20, 25]);
    const amtA = (tot * a) / 100;
    const amtB = (tot * b) / 100;
    return made(
      `A region consumes ${N(tot)} quadrillion BTU of energy. Natural gas supplies ${N(amtA)} and renewables supply ${N(amtB)}. What percent of the total energy does natural gas plus renewables supply?`,
      `${a + b}%`,
      [`${N(a * b / 10)}%`, `${N(((amtA + amtB) / (tot - amtA - amtB)) * 100, 1)}%`, `${N(amtA + amtB)}%`],
      `The two sources total ${N(amtA + amtB)} out of ${N(tot)}, which is ${a + b}%. Multiplying the shares, dividing by what remains, or presenting the raw amount as a percent misstates the share.`,
    );
  }),
];

const TEMPLATES: ApMcqTemplate[] = [
  percentChange,
  rule70Doubling,
  rule70Projection,
  netGrowthRate,
  tenPercentForward,
  tenPercentBackward,
  plantWaste,
  electricityCost,
  lightingSavings,
  ld50Table,
  halfLifeRemaining,
  halfLifeTime,
  carFootprint,
  homeFootprint,
  capacityPercent,
  roomToK,
  nppCalc,
  nppShare,
  biomagnification,
  markRecapture,
  quadrat,
  ppmMass,
  toiletSavings,
  irrigationEff,
  runoff,
  windOutput,
  solarOutput,
  payback,
  fuelSavings,
  cogeneration,
  scrubber,
  capTrade,
  gwp,
  sequestration,
  albedoCalc,
  nutrientLoad,
  simpson,
  dependency,
  phChange,
  eroiCalc,
  carbonPrice,
  logisticGrowth,
  footprintEarths,
  landfill,
  coalNeeded,
  discharge,
  fertilizerBags,
  ...ADDITIONAL,
];

void (null as unknown as ApRandom);

// ---------- written items ----------

type Written = ApBank["mcq"][number];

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


// ---------- sets on a shared data table or scenario ----------

const P_ENERGY_FLOW: TrackPassage = {
  id: "esc-p-energy-flow",
  title: "Energy in a salt-marsh food web",
  intro: "Researchers measured the energy captured or stored at each trophic level of a salt marsh over one year.",
  table: {
    caption: "Energy stored per trophic level (kcal/m²/yr)",
    headers: ["Trophic level", "Organisms", "Energy stored"],
    rows: [
      ["Producers", "Cordgrass, algae", "40,000"],
      ["Primary consumers", "Snails, grasshoppers", "3,600"],
      ["Secondary consumers", "Killifish, crabs", "410"],
      ["Tertiary consumers", "Herons, raccoons", "35"],
    ],
  },
};

const S1: Written[] = [
  w("esc-s1-a", SK_ECO, "What percent of the producers' stored energy is transferred to the primary consumers?", "9%", ["0.9%", "11%", "90%"],
    "Primary consumers store 3,600 of the 40,000 kcal/m²/yr that producers store, and 3,600 ÷ 40,000 = 0.09, or 9%. Moving the decimal wrongly or inverting the ratio produces the other values.", P_ENERGY_FLOW),
  w("esc-s1-b", SK_ECO, "Which statement best explains why so little energy reaches the herons and raccoons?", "Much of the energy at each level is lost as heat through respiration and is not stored in tissue that the next level can eat.",
    ["Energy is destroyed whenever a predator kills prey, so none passes on.", "Herons and raccoons are inefficient hunters that fail to catch most of the prey in the marsh, so little energy is ever passed up to them.", "Energy is recycled back to producers by decomposers before consumers can use it."],
    "Energy is not recycled; it flows one way, and each level loses most of what it takes in as metabolic heat. That loss, not poor hunting, shrinks the energy available at the top.", P_ENERGY_FLOW),
  w("esc-s1-c", SK_ECO, "A new pesticide kills half the snails and grasshoppers. Which short-term effect is most likely on the energy stored by secondary consumers?", "It will decrease because less energy is available from their food.",
    ["It will increase because the pesticide removes competitors for the cordgrass.", "It will stay the same because secondary consumers eat only producers.", "It will increase because decomposers will release more energy."],
    "Secondary consumers feed on primary consumers, so cutting the snail and grasshopper supply reduces the energy available to them. Producers are not their food source.", P_ENERGY_FLOW),
];

const P_FRAGMENT: TrackPassage = {
  id: "esc-p-fragments",
  title: "Forest fragment survey",
  intro: "Ecologists counted bird species in forest patches of different sizes in the same region.",
  table: {
    caption: "Bird species by patch size",
    headers: ["Patch size (hectares)", "Species recorded", "Interior-nesting species"],
    rows: [
      ["2", "9", "0"],
      ["10", "18", "2"],
      ["50", "31", "9"],
      ["250", "47", "19"],
    ],
  },
};

const S2: Written[] = [
  w("esc-s2-a", SK_ECO, "Which conclusion is best supported by the data?", "Larger patches support more bird species, especially species that nest in the forest interior.",
    ["Patch size has no effect on the number of species recorded.", "Small patches support more interior-nesting species because the birds can defend them more easily against competitors and predators.", "Species number rises with patch size only for edge-dwelling birds."],
    "Species recorded rise from 9 to 47 as patches grow, and interior nesters rise from 0 to 19, so size and interior species are both tied to area.", P_FRAGMENT),
  w("esc-s2-b", SK_ECO, "Which concept best explains why the smallest patch has no interior-nesting species?", "Edge effects leave too little core habitat that is shielded from predators, wind and light.",
    ["Genetic drift in small patches raises the mutation rate so quickly that interior-nesting birds cannot establish nests there.", "Primary succession converts small patches to grassland.", "Bioaccumulation concentrates toxins at the edge."],
    "A two-hectare patch is almost all edge, where conditions differ and nest predators are more common. Interior specialists need the sheltered core that only larger patches hold.", P_FRAGMENT),
  w("esc-s2-c", SK_ECO, "A county plans to protect forest and has money for only one approach. Which would best protect interior-nesting birds?", "Connect existing patches with forested corridors so that the total contiguous area is larger.",
    ["Divide the largest patch into several smaller patches so that the risk of losing any species is spread across the region.", "Remove the forest edge so predators lose access to nests.", "Plant a single non-native tree species in all patches."],
    "The data show interior species depend on large forest areas, so corridors and larger contiguous patches help them. Splitting forest creates more edge, which the data suggest harms them.", P_FRAGMENT),
];

const P_AGE: TrackPassage = {
  id: "esc-p-age",
  title: "Age structure of two countries",
  intro: "The table shows the percent of each country's population in three age groups, along with the total fertility rate.",
  table: {
    caption: "Population by age group",
    headers: ["Country", "Under 15", "15–64", "65 and over", "Total fertility rate"],
    rows: [
      ["Alpha", "42%", "55%", "3%", "5.4"],
      ["Beta", "17%", "63%", "20%", "1.3"],
    ],
  },
};

const S3: Written[] = [
  w("esc-s3-a", SK_POP, "Which prediction is most consistent with the data for Alpha?", "Its population will keep growing for decades even if fertility drops, because of the large group of future parents.",
    ["Its population will fall sharply within a few years because so many residents are children who have not yet had children of their own.", "Its population is already stable at replacement level.", "Its working-age group will soon be larger than that of Beta."],
    "A population with 42% under 15 has a large cohort entering reproductive years, so growth continues through population momentum. Replacement fertility would be near 2.1, not 5.4.", P_AGE),
  w("esc-s3-b", SK_POP, "Which challenge is Beta most likely to face?", "Rising costs of pensions and health care for a growing share of older adults supported by fewer workers.",
    ["A shortage of schools and teachers for a rapidly growing group of children entering the education system.", "Fast growth that will double the population in about 25 years.", "High infant mortality driven by large family size."],
    "With 20% aged 65 or older and a fertility rate of 1.3, Beta has few young people entering the workforce, so supporting older residents becomes the central strain.", P_AGE),
  w("esc-s3-c", SK_POP, "The replacement-level total fertility rate in a low-mortality country is about 2.1. Which pair of statements about the two countries is correct?", "Alpha's fertility is far above replacement and Beta's is well below it.",
    ["Alpha's fertility is below replacement level while Beta's fertility is well above replacement level.", "Both countries have fertility near replacement level.", "Both countries are below replacement level."],
    "Alpha's 5.4 is well above 2.1, so it is growing quickly, while Beta's 1.3 is well below, so its population will eventually shrink without immigration.", P_AGE),
];

const P_SOIL: TrackPassage = {
  id: "esc-p-soil",
  title: "Soil texture and water movement",
  intro: "A student measured the composition of three soils and the time for 100 mL of water to drain through 10 cm of each.",
  table: {
    caption: "Soil composition and drainage",
    headers: ["Soil", "Sand", "Silt", "Clay", "Drainage time (s)"],
    rows: [
      ["X", "80%", "10%", "10%", "35"],
      ["Y", "35%", "45%", "20%", "140"],
      ["Z", "15%", "25%", "60%", "720"],
    ],
  },
};

const S4: Written[] = [
  w("esc-s4-a", SK_LAND, "Which soil is most likely to leach dissolved fertilizer into groundwater?", "Soil X, because its large sand particles leave big pores that let water pass quickly.",
    ["Soil Z, because its small clay particles hold the most water and release it most readily to deeper layers.", "Soil Y, because loam always drains fastest of all soil types.", "All three equally, because leaching depends only on rainfall."],
    "Sandy soil has large pores and drains in 35 seconds, so dissolved nutrients can move below the root zone fast. Clay holds water and slows movement.", P_SOIL),
  w("esc-s4-b", SK_LAND, "A farmer wants a soil that holds nutrients and water but still drains well enough to avoid waterlogging. Which soil best fits?", "Soil Y, because its mix of particle sizes balances drainage with water-holding capacity.",
    ["Soil X, because sand holds the most nutrients.", "Soil Z, because clay drains the most quickly.", "Soil X, because rapid drainage prevents waterlogging and the sand still holds enough nutrients for crops."],
    "Loam-like soil Y has moderate sand, silt and clay, so it holds water without staying saturated. Sand dries and loses nutrients, and clay can drain too slowly.", P_SOIL),
  w("esc-s4-c", SK_LAND, "Which change would most likely increase the infiltration of rainwater into soil Z?", "Adding organic matter and avoiding compaction so that larger pores form.",
    ["Paving the surface so that less water is lost to evaporation and more reaches the clay below.", "Removing all plant cover to expose more clay.", "Irrigating heavily to saturate the surface."],
    "Organic matter binds clay particles into aggregates and opens pore space, improving infiltration. Paving, bare soil and saturation all reduce how much water can enter.", P_SOIL),
];

const P_AQUIFER: TrackPassage = {
  id: "esc-p-aquifer",
  title: "Aquifer water level",
  intro: "A county monitors the depth to the water table in an aquifer used for irrigation and drinking water.",
  table: {
    caption: "Average depth to water table",
    headers: ["Year", "Depth to water (m)", "Irrigated area (hectares)"],
    rows: [
      ["2000", "18", "12,000"],
      ["2005", "24", "15,500"],
      ["2010", "33", "19,000"],
      ["2015", "45", "24,000"],
    ],
  },
};

const S5: Written[] = [
  w("esc-s5-a", SK_LAND, "Which statement best describes the trend in the aquifer?", "Water is being withdrawn faster than it is recharged, so the water table is dropping at an increasing rate.",
    ["Recharge exceeds withdrawal, so the aquifer is slowly filling.", "The aquifer is at steady state, since the increase in irrigated area is matched by an equal increase in natural recharge.", "The water table is rising because its depth number is rising."],
    "Depth to water increases from 18 to 45 m, so the water surface is falling, and the drops per five years grow from 6 to 12 m, showing overdraft that is accelerating.", P_AQUIFER),
  w("esc-s5-b", SK_LAND, "Which long-term consequence is most likely if this trend continues in a coastal county?", "Saltwater intrusion into wells and land subsidence above the emptied aquifer.",
    ["Increased recharge from the spreading cone of depression.", "Lower water-treatment costs because water pumped from greater depth is cleaner and needs no treatment.", "Higher stream flow from groundwater discharge."],
    "Heavy pumping in coastal aquifers lets seawater move inland and collapses emptied pore space, so wells turn salty and the ground sinks.", P_AQUIFER),
  w("esc-s5-c", SK_LAND, "Which action would most directly slow the decline in the water table?", "Switching from flood irrigation to drip irrigation and planting less water-intensive crops.",
    ["Digging deeper wells to reach water at greater depth.", "Expanding irrigated area onto adjacent rangeland.", "Lining the county's canals with concrete so that more surface water can be carried to the irrigated fields."],
    "Using less water per hectare reduces withdrawals directly. Deeper wells and more irrigated land only increase pumping, which the data show is already outpacing recharge.", P_AQUIFER),
];

const P_GRID: TrackPassage = {
  id: "esc-p-grid",
  title: "Electricity sources compared",
  intro: "A utility compares four sources of electricity by life-cycle emissions and capacity factor.",
  table: {
    caption: "Characteristics of electricity sources",
    headers: ["Source", "CO₂ per kWh (g)", "Capacity factor", "Fuel supply"],
    rows: [
      ["Coal", "980", "0.55", "Nonrenewable"],
      ["Natural gas", "480", "0.50", "Nonrenewable"],
      ["Wind", "12", "0.35", "Renewable"],
      ["Nuclear", "15", "0.90", "Nonrenewable"],
    ],
  },
};

const S6: Written[] = [
  w("esc-s6-a", SK_ENERGY, "Switching 100 kWh of generation from coal to natural gas would reduce CO₂ emissions by about how much?", "50 kg", ["5 kg", "98 kg", "500 kg"],
    "Coal emits 980 g per kWh and gas 480 g, a saving of 500 g per kWh, so 100 kWh avoids 50,000 g, or 50 kg. The other values mix up the units.", P_GRID),
  w("esc-s6-b", SK_ENERGY, "Which statement about wind power is supported by the table?", "Its emissions are low, but because its capacity factor is lower, it needs more installed capacity for the same output.",
    ["Its emissions are higher than those of nuclear power.", "Its capacity factor is higher than that of every other source.", "It is nonrenewable, because building turbines requires manufactured parts and metals that must be mined and cannot be replaced."],
    "Wind emits 12 g per kWh versus 15 for nuclear, but a 0.35 capacity factor means each megawatt installed produces less than a plant running at 0.90.", P_GRID),
  w("esc-s6-c", SK_ENERGY, "Which is a disadvantage of nuclear power that the table does not show?", "It produces long-lived radioactive waste that must be stored securely.",
    ["It emits more CO₂ per kWh than natural gas does when its whole life cycle is included.", "It runs at a lower capacity factor than wind.", "It depends on a renewable fuel supply."],
    "The table lists only emissions, capacity factor and fuel type, and nuclear scores well on all three. Its main drawback, waste storage, is not listed there.", P_GRID),
];

const P_SMOG: TrackPassage = {
  id: "esc-p-smog",
  title: "Ground-level ozone in a city",
  intro: "A monitoring station recorded the average afternoon ozone concentration and daily high temperature by month.",
  table: {
    caption: "Monthly averages",
    headers: ["Month", "High temperature (°C)", "Ozone (ppb)", "Cars on road (thousands)"],
    rows: [
      ["January", "5", "22", "310"],
      ["April", "16", "41", "320"],
      ["July", "32", "88", "300"],
      ["October", "18", "45", "315"],
    ],
  },
};

const S7: Written[] = [
  w("esc-s7-a", SK_POLL, "Which conclusion do the data best support?", "Ozone is highest in the warmest month even though traffic stays about the same.",
    ["Ozone follows traffic volume because cars produce ozone directly.", "Ozone is highest in the coldest month because temperature inversions trap vehicle exhaust near the ground.", "Ozone is unrelated to temperature or season."],
    "Traffic changes little across months (300–320 thousand) while ozone rises with temperature, peaking in July at 88 ppb. Sunlight and heat drive the photochemical reaction.", P_SMOG),
  w("esc-s7-b", SK_POLL, "Ground-level ozone forms when sunlight drives a reaction between which two pollutant types?", "Nitrogen oxides and volatile organic compounds.", ["Sulfur dioxide and carbon monoxide from burning coal and gasoline.", "Chlorofluorocarbons and methane.", "Particulate matter and lead."],
    "Vehicle and industrial nitrogen oxides react with volatile organic compounds in sunlight to produce ozone, a secondary pollutant. The other pairs do not form tropospheric ozone.", P_SMOG),
  w("esc-s7-c", SK_POLL, "Which health effect is most associated with high ground-level ozone?", "Airway irritation and aggravated asthma.", ["Increased skin cancer from ultraviolet radiation.", "Damage to the central nervous system.", "Thyroid disease from radioactive iodine."],
    "Ground-level ozone is a lung irritant that inflames airways and worsens asthma. Skin cancer concerns relate to loss of stratospheric ozone, a different problem.", P_SMOG),
];

const P_LAKE: TrackPassage = {
  id: "esc-p-lake",
  title: "Lake phosphorus and oxygen",
  intro: "A lake was sampled at the surface and at the bottom in two summers, before and after a sewage plant began removing phosphorus.",
  table: {
    caption: "Summer averages",
    headers: ["Year", "Phosphorus (µg/L)", "Algal biomass (mg/L)", "Bottom dissolved oxygen (mg/L)"],
    rows: [
      ["Before upgrade", "85", "40", "1.2"],
      ["After upgrade", "28", "11", "5.8"],
    ],
  },
};

const S8: Written[] = [
  w("esc-s8-a", SK_POLL, "Which process best explains the low bottom oxygen before the upgrade?", "Decomposers consumed oxygen while breaking down dead algae that sank to the bottom.",
    ["Algae at the bottom of the lake released oxygen through photosynthesis and kept the deep water well supplied.", "Phosphorus reacted directly with oxygen in the water.", "Cold bottom water cannot hold any dissolved oxygen."],
    "High phosphorus fueled algal blooms, and when the algae died, bacterial decomposition used up the bottom oxygen. This is eutrophication.", P_LAKE),
  w("esc-s8-b", SK_POLL, "By what percent did algal biomass fall after the upgrade?", "72.5%", ["27.5%", "29%", "72.5 mg/L"],
    "Biomass fell from 40 to 11 mg/L, a drop of 29 mg/L, and 29 ÷ 40 = 0.725, or 72.5%. The remaining share is 27.5%, and the raw drop is not a percent.", P_LAKE),
  w("esc-s8-c", SK_POLL, "Which species would be most likely to return to the lake bottom after the upgrade?", "Oxygen-sensitive invertebrates such as mayfly nymphs.",
    ["Sludge worms that tolerate very low oxygen.", "Anaerobic bacteria that produce hydrogen sulfide.", "Floating blue-green algae that form thick surface scums when nutrients are abundant."],
    "Mayflies need well-oxygenated water, so rising oxygen at the bottom lets them return. Sludge worms and anaerobes thrive when oxygen is scarce.", P_LAKE),
];

const P_CO2: TrackPassage = {
  id: "esc-p-co2",
  title: "Atmospheric carbon dioxide and ocean pH",
  intro: "Researchers at a monitoring station recorded atmospheric CO₂ and surface-ocean pH at the same location.",
  table: {
    caption: "Selected years",
    headers: ["Year", "CO₂ (ppm)", "Surface ocean pH"],
    rows: [
      ["1990", "354", "8.11"],
      ["2000", "369", "8.09"],
      ["2010", "390", "8.07"],
      ["2020", "414", "8.05"],
    ],
  },
};

const S9: Written[] = [
  w("esc-s9-a", SK_GLOBAL, "Which chemical process best explains the trend in ocean pH?", "Dissolved CO₂ forms carbonic acid, which releases hydrogen ions into the water.",
    ["Warmer water releases more calcium carbonate into solution.", "Photosynthesis by phytoplankton removes hydrogen ions from seawater faster than any acid can form.", "Sulfur dioxide from volcanoes adds a strong base to the ocean."],
    "As the ocean absorbs more CO₂, carbonic acid forms and dissociates, adding hydrogen ions and lowering pH. This is ocean acidification.", P_CO2),
  w("esc-s9-b", SK_GLOBAL, "Which organisms are most directly harmed by the trend?", "Corals and shellfish that build calcium carbonate shells and skeletons.",
    ["Deep-sea fish that lack gills and breathe through their skin in cold water.", "Freshwater plants in lakes.", "Terrestrial insects that feed on algae."],
    "Lower pH reduces the carbonate ions that shell and skeleton builders use, making it harder for corals, oysters and plankton to form calcium carbonate.", P_CO2),
  w("esc-s9-c", SK_GLOBAL, "By about what percent did atmospheric CO₂ rise from 1990 to 2020?", "17%", ["14%", "60 ppm", "0.17%"],
    "The rise is 414 − 354 = 60 ppm, and 60 ÷ 354 ≈ 0.17, or 17%. Dividing by the final value gives 14%, and the raw change is in ppm rather than percent.", P_CO2),
];

const P_ALGAE: TrackPassage = {
  id: "esc-p-algae-exp",
  title: "Fertilizer and algal growth",
  intro: "A student placed 500 mL of pond water in each of 12 identical clear containers on a sunny windowsill. Four containers received 0 mg of nitrate fertilizer, four received 5 mg and four received 20 mg. After 10 days the student measured chlorophyll a.",
  table: {
    caption: "Mean chlorophyll a (µg/L)",
    headers: ["Nitrate added", "Containers", "Mean chlorophyll a"],
    rows: [
      ["0 mg", "4", "6"],
      ["5 mg", "4", "19"],
      ["20 mg", "4", "52"],
    ],
  },
};

const S10: Written[] = [
  w("esc-s10-a", SK_DATA, "What is the purpose of the containers with 0 mg of fertilizer?", "They are a control that shows how much algae grows without added nitrate.",
    ["They are the dependent variable that the student changed on purpose in each container.", "They show how much light the algae need.", "They remove sources of error caused by temperature."],
    "The no-fertilizer group sets the baseline growth so the effect of added nitrate can be isolated. The independent variable is the amount of nitrate.", P_ALGAE),
  w("esc-s10-b", SK_DATA, "Which statement is best supported by the results?", "Increasing nitrate increased algal growth in this experiment.",
    ["Nitrate always causes algae to die at high concentrations, so growth must stop and then fall.", "Phosphorus is the only nutrient that limits algae in ponds.", "Algal growth is unaffected by nutrient additions."],
    "Chlorophyll rose from 6 to 19 to 52 µg/L as nitrate increased, so nitrate stimulated growth under these conditions. The experiment did not test phosphorus.", P_ALGAE),
  w("esc-s10-c", SK_DATA, "Which change would most improve the validity of the experiment?", "Adding more replicate containers and keeping light and temperature the same across all of them.",
    ["Using water from a different pond for each fertilizer amount to widen the range of conditions tested in the study.", "Measuring chlorophyll only in the 20 mg containers.", "Shaking the 20 mg containers to speed growth."],
    "More replicates reduce the influence of chance, and holding other conditions constant keeps nitrate as the only difference. Different ponds or uneven handling add confounding.", P_ALGAE),
];

const P_BEES: TrackPassage = {
  id: "esc-p-bees",
  title: "Insecticide and bee colonies",
  intro: "Beekeepers placed 10 colonies in fields sprayed with insecticide T and 10 colonies in unsprayed fields of the same crop within the same region. Colonies were weighed and counted for adult workers after 8 weeks.",
  table: {
    caption: "Mean values after 8 weeks",
    headers: ["Group", "Adult workers per colony", "Colonies surviving"],
    rows: [
      ["Sprayed fields", "18,400", "6 of 10"],
      ["Unsprayed fields", "31,200", "10 of 10"],
    ],
  },
};

const S11: Written[] = [
  w("esc-s11-a", SK_DATA, "What is the independent variable in this study?", "Whether the field was sprayed with insecticide T.",
    ["The number of adult workers counted in each colony.", "The crop grown in the fields.", "The number of colonies that survived."],
    "The beekeepers chose where colonies were placed relative to spraying, so spraying is the factor that is manipulated. Worker counts and survival are outcomes measured.", P_BEES),
  w("esc-s11-b", SK_DATA, "Which additional information would most help show that insecticide T caused the difference?", "Evidence that the sprayed and unsprayed fields had similar soil, flowers and weather.",
    ["The price paid for each colony and the number of years that its keeper had operated it.", "The color of the hives used in each group.", "The number of beekeepers who owned the colonies."],
    "Causation is more convincing when other factors that affect bee health are matched across groups, so the insecticide is the main difference. Cost and hive color do not affect health.", P_BEES),
  w("esc-s11-c", SK_DATA, "Which ecosystem service is most directly threatened if sprayed fields continue to lose colonies?", "Pollination of nearby crops and wild plants.",
    ["Nutrient cycling by soil bacteria and fungi in the sprayed fields.", "Carbon storage by oceans.", "Flood control by wetlands."],
    "Honeybee decline reduces the visits that fertilize flowers, so crop yields and wild plant reproduction are affected. The other services depend on different organisms.", P_BEES),
];

const P_WASTE: TrackPassage = {
  id: "esc-p-waste",
  title: "Municipal solid waste",
  intro: "A city analyzed the composition of its 400,000 tons of annual municipal solid waste.",
  table: {
    caption: "Share of waste by material",
    headers: ["Material", "Share of total", "Percent currently recycled"],
    rows: [
      ["Paper and cardboard", "25%", "60%"],
      ["Food and yard waste", "30%", "10%"],
      ["Plastics", "13%", "8%"],
      ["Metals and glass", "12%", "50%"],
      ["Other", "20%", "5%"],
    ],
  },
};

const S12: Written[] = [
  w("esc-s12-a", SK_LAND, "About how many tons of food and yard waste does the city produce each year?", "120,000 tons", ["12,000 tons", "30,000 tons", "280,000 tons"],
    "Food and yard waste is 30% of 400,000 tons, which is 120,000 tons. The other values misplace the decimal, use the percent as tons, or give the remaining 70%.", P_WASTE),
  w("esc-s12-b", SK_LAND, "Which strategy would divert the greatest tonnage from the landfill?", "A composting program for food and yard waste.",
    ["A bottle-deposit program for plastics and aluminum cans.", "A glass drop-off program.", "A paper-recycling campaign aimed at offices."],
    "Food and yard waste is the largest category at 120,000 tons and only 10% is diverted now, so composting has the most room to divert material. Paper is already 60% recycled.", P_WASTE),
  w("esc-s12-c", SK_LAND, "Decomposing food waste in a landfill releases which greenhouse gas?", "Methane, produced by anaerobic decomposition.", ["Ozone, produced by sunlight on waste.", "Chlorofluorocarbons, released from organic matter.", "Sulfur hexafluoride, produced by bacteria."],
    "Buried organic waste lacks oxygen, so anaerobic microbes produce methane, a potent greenhouse gas that landfills often capture or burn off.", P_WASTE),
];

const P_STREAM: TrackPassage = {
  id: "esc-p-stream",
  title: "Macroinvertebrates upstream and downstream of an outfall",
  intro: "A stream was sampled at two sites, one upstream and one downstream of a discharge pipe. The numbers are the average individuals per square meter.",
  table: {
    caption: "Macroinvertebrate counts",
    headers: ["Organism", "Pollution tolerance", "Upstream", "Downstream"],
    rows: [
      ["Stonefly nymph", "Intolerant", "48", "2"],
      ["Mayfly nymph", "Intolerant", "62", "4"],
      ["Midge larva", "Tolerant", "20", "140"],
      ["Sludge worm", "Very tolerant", "6", "210"],
    ],
  },
};

const S13: Written[] = [
  w("esc-s13-a", SK_POLL, "Which inference about the discharge is best supported by the data?", "It contains organic waste or other pollution that lowers dissolved oxygen.",
    ["It is a source of clean, oxygen-rich water that improves conditions for sensitive species.", "It has no effect on the stream community.", "It adds a predator that eats mayflies."],
    "Pollution-intolerant stoneflies and mayflies nearly vanish downstream while tolerant midges and sludge worms boom, which fits low oxygen from organic waste.", P_STREAM),
  w("esc-s13-b", SK_POLL, "Organisms such as stonefly nymphs are useful as indicator species because they", "respond to environmental conditions, so their presence signals good water quality.",
    ["are the dominant producers in every stream and so set the food supply for all other species.", "decompose most of the organic matter that enters.", "reproduce faster than any other organism."],
    "Intolerant species survive only in clean, well-oxygenated water, so counting them gives a quick estimate of water quality without chemical tests.", P_STREAM),
  w("esc-s13-c", SK_POLL, "Which action would most likely restore the downstream community?", "Treating the discharge to remove organic matter and nutrients before release.",
    ["Stocking the stream with sludge worms.", "Deepening the channel to speed the current.", "Adding more riparian shade along the banks so that the water becomes warmer in summer."],
    "Reducing the organic load lets oxygen recover, which allows intolerant species to return. Shade would cool, not warm, the water, and extra tolerant species do nothing to help.", P_STREAM),
];

const P_FISH: TrackPassage = {
  id: "esc-p-fishery",
  title: "A fishery over time",
  intro: "A regional agency recorded the total catch and the fishing effort for a cod fishery.",
  table: {
    caption: "Catch and effort",
    headers: ["Year", "Boats", "Total catch (tons)", "Catch per boat (tons)"],
    rows: [
      ["1995", "40", "8,000", "200"],
      ["2005", "90", "12,600", "140"],
      ["2015", "130", "7,800", "60"],
    ],
  },
};

const S14: Written[] = [
  w("esc-s14-a", SK_LAND, "Which conclusion about the cod stock is best supported by the data?", "The stock is being overfished, since catch per boat has fallen as effort has increased.",
    ["The stock has grown because more boats are fishing.", "The stock is stable because the total catch in 2005 was higher than the catch in 1995 or 2015.", "The stock is unaffected because boats can always find cod."],
    "Catch per boat is a measure of how easy fish are to find, and its fall from 200 to 60 tons despite more boats indicates the population has shrunk.", P_FISH),
  w("esc-s14-b", SK_LAND, "Which management policy would most likely allow the fishery to recover?", "Setting a total allowable catch below the rate of regrowth, with seasonal closures during spawning.",
    ["Increasing the number of fishing licenses.", "Allowing smaller-mesh nets so that fishers can catch more young cod and thereby increase the total catch each year.", "Subsidizing fuel to cut boats' costs."],
    "Catch limits and spawning closures let the stock reproduce, while more boats, smaller mesh and fuel subsidies would increase harvest of an already declining stock.", P_FISH),
  w("esc-s14-c", SK_LAND, "Why is total catch in 2015 a poor measure of stock size?", "Total catch depends on effort and regulations as well as fish abundance.",
    ["Total catch counts only the fish that died of old age rather than those that were caught.", "Total catch is always equal to the stock size.", "Total catch can never change from year to year."],
    "A catch reflects how many fish were taken, which depends on how many boats fish and the rules they follow, not just on how many fish exist.", P_FISH),
];

const P_TILL: TrackPassage = {
  id: "esc-p-tillage",
  title: "Tillage and soil erosion",
  intro: "Researchers compared three farming practices on adjacent plots with the same slope, soil and rainfall for three years.",
  table: {
    caption: "Mean annual soil loss and corn yield",
    headers: ["Practice", "Soil loss (tons/hectare)", "Yield (tons/hectare)"],
    rows: [
      ["Conventional tillage", "14.0", "9.8"],
      ["No-till", "2.1", "9.5"],
      ["No-till with cover crop", "0.9", "9.9"],
    ],
  },
};

const S15: Written[] = [
  w("esc-s15-a", SK_LAND, "Compared with conventional tillage, no-till reduced soil loss by what percent?", "85%", ["15%", "11.9%", "7.8%"],
    "The loss fell from 14.0 to 2.1 tons per hectare, a drop of 11.9, and 11.9 ÷ 14.0 = 0.85. The remaining 15% is what is left, and 11.9 is the raw difference.", P_TILL),
  w("esc-s15-b", SK_LAND, "Which statement is best supported by the data?", "Practices that leave residue and roots in place greatly reduce erosion without reducing yield much.",
    ["Cover crops lower yield by more than 10%.", "Conventional tillage produces the highest yield by a wide margin compared with every other practice tested.", "Soil loss and yield are directly proportional."],
    "Yields are within 0.4 tons of each other while soil loss is far lower with no-till, so protecting the surface greatly cuts erosion at little or no yield cost.", P_TILL),
  w("esc-s15-c", SK_LAND, "How does a cover crop reduce soil loss?", "Its roots hold soil together and its leaves reduce the impact of raindrops.",
    ["It increases the evaporation of soil water and compacts the soil so water cannot enter.", "It compacts the soil so water cannot enter.", "It adds salt that binds soil particles."],
    "Living roots bind particles and the canopy slows raindrops and runoff, which together reduce detachment and transport of soil.", P_TILL),
];

const P_MINE: TrackPassage = {
  id: "esc-p-mine",
  title: "A creek below an abandoned coal mine",
  intro: "Water quality was measured at points above and below an abandoned coal mine where exposed rock contains iron sulfide.",
  table: {
    caption: "Creek water quality",
    headers: ["Location", "pH", "Dissolved iron (mg/L)", "Sulfate (mg/L)"],
    rows: [
      ["Above the mine", "7.1", "0.2", "18"],
      ["Mine drainage", "3.4", "42", "960"],
      ["Below the mine", "4.8", "9", "310"],
    ],
  },
};

const S16: Written[] = [
  w("esc-s16-a", SK_POLL, "Which process best explains the low pH and high sulfate in the mine drainage?", "Water and oxygen react with exposed iron sulfide minerals to form sulfuric acid.",
    ["Limestone dissolves and neutralizes acid rain, which then runs off into the creek.", "Wind carries ash to the creek.", "Nitrogen fertilizer leaches from nearby farms."],
    "Exposed sulfide minerals oxidize in the presence of air and water, producing sulfuric acid and releasing iron, which matches the low pH and high sulfate.", P_MINE),
  w("esc-s16-b", SK_POLL, "Why does the pH rise between the drainage and the sites below the mine?", "Clean tributary water dilutes the acid and carbonate rocks neutralize it.",
    ["Iron causes pH to rise as it dissolves in the water and removes hydrogen ions.", "Sulfate acts as a base in water.", "Fish release hydroxide as they swim."],
    "Mixing with cleaner water and buffering by carbonate minerals both raise pH downstream, although it stays below the upstream value.", P_MINE),
  w("esc-s16-c", SK_POLL, "Which remediation would best treat the drainage at the source?", "Directing it through a limestone channel or wetland that raises pH and removes metals.",
    ["Letting it flow untreated into the stream so that dilution and natural filtering can handle the problem.", "Adding sulfur to lower the pH further.", "Draining nearby wetlands to speed flow."],
    "Limestone and constructed wetlands neutralize acidity and let metals precipitate, treating the problem where it starts rather than downstream.", P_MINE),
];

const P_HEAT: TrackPassage = {
  id: "esc-p-heat-island",
  title: "Urban heat island survey",
  intro: "Researchers measured the afternoon air temperature on a hot day at four locations in and around a city.",
  table: {
    caption: "Afternoon temperature and surface cover",
    headers: ["Location", "Tree canopy", "Paved surface", "Temperature (°C)"],
    rows: [
      ["Downtown", "4%", "78%", "38.5"],
      ["Residential area", "28%", "35%", "34.0"],
      ["City park", "70%", "6%", "31.2"],
      ["Rural field", "10%", "2%", "32.0"],
    ],
  },
};

const S17: Written[] = [
  w("esc-s17-a", SK_GLOBAL, "Which relationship do the data show?", "Temperature rises as paved surface increases and canopy decreases.",
    ["Temperature rises as canopy increases.", "Temperature is independent of paved cover.", "The rural field is warmest because it is far from the city, so that the wind brings no cooling air."],
    "Downtown has the most pavement and least canopy and is hottest, while the park with 70% canopy is the coolest of all four sites.", P_HEAT),
  w("esc-s17-b", SK_GLOBAL, "Why do paved surfaces warm the air more than the park does?", "They absorb and store more solar energy and lack evaporative cooling from plants.",
    ["They have higher albedo than the park and reflect heat and sunlight onto nearby surfaces.", "They release carbon dioxide that traps heat.", "They create wind that heats the air."],
    "Dark pavement absorbs sunlight and radiates heat later, and without vegetation there is little transpiration cooling, so air temperatures climb.", P_HEAT),
  w("esc-s17-c", SK_GLOBAL, "Which measure would most reduce downtown temperatures?", "Planting street trees and using lighter-colored roofing and paving.",
    ["Adding more asphalt parking.", "Removing the city's parks to build offices.", "Installing dark reflective glass on all downtown buildings to reduce solar heating."],
    "Trees shade and cool by transpiration, and light surfaces reflect sunlight, so both reduce heat storage in the city.", P_HEAT),
];

const P_OZONE_LAYER: TrackPassage = {
  id: "esc-p-cfc",
  title: "Stratospheric ozone and CFCs",
  intro: "A satellite program tracked the minimum October ozone over an ice-covered continent and the global production of chlorofluorocarbons (CFCs).",
  table: {
    caption: "Selected years",
    headers: ["Year", "CFC production (thousand tons)", "Minimum ozone (Dobson units)"],
    rows: [
      ["1980", "1,100", "190"],
      ["1990", "1,300", "110"],
      ["2000", "200", "100"],
      ["2020", "20", "150"],
    ],
  },
};

const S18: Written[] = [
  w("esc-s18-a", SK_POLL, "Which statement is supported by the data?", "Ozone fell while CFC production was high and has begun to recover after CFC production dropped.",
    ["Ozone and CFC production fell together from 1980 to 2000 and have both stayed low ever since 2000.", "Ozone has not changed since 1980.", "CFC production increased after 2000."],
    "Ozone dropped from 190 to 100 units while production peaked, then rose to 150 once production fell to 20 thousand tons, showing a link to CFCs.", P_OZONE_LAYER),
  w("esc-s18-b", SK_POLL, "Why did ozone continue to fall after 1990, even though production was rising slowly and then falling?", "CFCs persist in the atmosphere for decades, so earlier emissions kept destroying ozone.",
    ["CFCs are destroyed within a day of release, so earlier emissions cannot affect later ozone levels.", "Ozone is produced only in winter.", "Production data were incorrect after 1990."],
    "These molecules have lifetimes of many decades, so the chlorine they carry keeps reacting with ozone long after emissions fall.", P_OZONE_LAYER),
  w("esc-s18-c", SK_POLL, "Which international agreement phased out CFCs?", "The Montreal Protocol.", ["The Kyoto Protocol.", "The Clean Air Act.", "The Endangered Species Act."],
    "The Montreal Protocol, signed in 1987, set a schedule to eliminate ozone-depleting substances. Kyoto addressed greenhouse gases, and the other laws are national.", P_OZONE_LAYER),
];

const P_INVASIVE: TrackPassage = {
  id: "esc-p-invasive",
  title: "Zebra mussels in a lake",
  intro: "A lake was surveyed before and 10 years after zebra mussels (an invasive filter feeder) arrived.",
  table: {
    caption: "Lake conditions",
    headers: ["Measure", "Before arrival", "10 years after"],
    rows: [
      ["Water clarity (Secchi depth, m)", "1.8", "4.1"],
      ["Phytoplankton biomass (µg/L)", "22", "7"],
      ["Native mussel species", "11", "3"],
      ["Rooted aquatic plant cover", "18%", "46%"],
    ],
  },
};

const S19: Written[] = [
  w("esc-s19-a", SK_ECO, "Which effect of the mussels explains the increase in water clarity?", "They filter phytoplankton from the water, lowering its biomass.",
    ["They release nutrients that block sunlight and cloud the water, which is why it looks clearer now.", "They eat rooted plants, leaving the water open.", "They decompose algae at the surface."],
    "Phytoplankton biomass fell from 22 to 7 µg/L, so filter feeding removed the cloudy particles and let light penetrate deeper.", P_INVASIVE),
  w("esc-s19-b", SK_ECO, "Which change in the data is most directly a consequence of clearer water?", "The increase in rooted aquatic plant cover.", ["The decline in native mussel species over the period.", "The decrease in phytoplankton biomass.", "The arrival of the invasive species."],
    "Deeper light penetration lets plants root and grow in places that were once too dark. The native mussel decline results from competition, not clearer water.", P_INVASIVE),
  w("esc-s19-c", SK_ECO, "Which characteristic helps invasive species such as zebra mussels spread quickly in new ecosystems?", "They reproduce rapidly and lack the predators and parasites of their native range.",
    ["They are always the largest species in the community and so outcompete every other species.", "They require a very specific habitat.", "They are adapted to a narrow range of temperature."],
    "Fast reproduction combined with release from natural enemies lets invaders increase before local species can respond.", P_INVASIVE),
];

const P_HOME: TrackPassage = {
  id: "esc-p-audit",
  title: "Home energy audit",
  intro: "An auditor measured annual energy use in a house and the cost of options to reduce it.",
  table: {
    caption: "Annual use and upgrade options",
    headers: ["Use or option", "Annual energy (kWh equivalent)", "Upgrade cost ($)", "Annual energy saved (kWh)"],
    rows: [
      ["Space heating", "14,000", "—", "—"],
      ["Water heating", "4,500", "—", "—"],
      ["Attic insulation", "—", "1,800", "3,600"],
      ["Heat-pump water heater", "—", "2,400", "2,700"],
    ],
  },
};

const S20: Written[] = [
  w("esc-s20-a", SK_ENERGY, "Which upgrade saves more energy per dollar spent?", "Attic insulation, saving 2 kWh per dollar compared with about 1.1 for the heat-pump water heater.",
    ["The heat-pump water heater, saving 1.5 kWh per dollar compared with 1.0 for the attic insulation.", "They are equal at 1.5 kWh per dollar.", "Neither saves energy, because costs exceed savings."],
    "Insulation gives 3,600 ÷ 1,800 = 2.0 kWh per dollar, while the water heater gives 2,700 ÷ 2,400 ≈ 1.1, so insulation is the more efficient investment.", P_HOME),
  w("esc-s20-b", SK_ENERGY, "Why is attic insulation effective at reducing heating energy?", "It slows the conduction of heat out through the ceiling.",
    ["It generates heat as the material ages and slowly releases it into the house.", "It converts light into stored energy.", "It increases air leakage into the house."],
    "Insulation resists conductive heat transfer, so less heat escapes in winter and less enters in summer, lowering the energy needed to keep the house comfortable.", P_HOME),
  w("esc-s20-c", SK_ENERGY, "If both upgrades are installed, about what percent of the home's heating and water-heating energy would be saved?", "34%", ["6,300%", "66%", "13%"],
    "Savings are 3,600 + 2,700 = 6,300 kWh out of 18,500 kWh, and 6,300 ÷ 18,500 ≈ 0.34. Using the kWh as a percent or the remainder confuses the comparison.", P_HOME),
];

// ---------- single items ----------

const SINGLES_A: Written[] = [
  // Ecosystems
  w("esc-1-nitrogen-fixation", SK_ECO, "Which process converts atmospheric nitrogen gas into a form that plants can take up?", "Nitrogen fixation by bacteria in soil and root nodules", ["Denitrification by anaerobic bacteria in waterlogged soil", "Volatilization from fertilized soil", "Photosynthesis by phytoplankton"],
    "Bacteria that fix nitrogen convert N₂ into ammonia that plants can use. Denitrification does the opposite, returning nitrogen to the air, and photosynthesis does not touch nitrogen gas."),
  w("esc-1-phosphorus-cycle", SK_ECO, "Which statement about the phosphorus cycle is correct?", "It has no major atmospheric reservoir and moves mainly through rock, soil and water.", ["Its largest reservoir is atmospheric phosphorus gas that dissolves into rain water and returns to the soil.", "It is returned to the air by denitrifying bacteria.", "It is cycled mainly by combustion of fossil fuels."],
    "Phosphorus is released slowly by weathering of rock and moves through soil, water and organisms, with no significant gaseous phase, which is why it often limits freshwater growth."),
  w("esc-1-trophic-biomass", SK_ECO, "Why do ecosystems usually have more biomass of producers than of top predators?", "Energy is lost at each transfer, so each higher level supports less biomass.", ["Predators eat only the smallest producers.", "Producers reproduce faster than predators die, so there is always more producer mass.", "Top predators are never limited by food."],
    "Because only about a tenth of energy passes to the next level, the base of the food web must be large to support the smaller biomass above it."),
  w("esc-1-decomposers", SK_ECO, "Which role do decomposers play in nutrient cycling?", "They break down dead organic matter and return nutrients to the soil.", ["They fix carbon from the atmosphere.", "They are the main producers in forests.", "They convert nitrate to nitrogen gas in every soil and so remove nutrients."],
    "Fungi and bacteria digest dead material and release inorganic nutrients such as ammonium and phosphate, making them available to producers again."),
  w("esc-1-biomes-rainfall", SK_ECO, "A biome has hot summers, mild wet winters, drought-adapted shrubs and frequent fires. Which biome is described?", "Chaparral", ["Tropical rain forest", "Taiga", "Tundra"],
    "A Mediterranean climate with dry summers and fire-adapted shrubs identifies chaparral. Rain forests are wet year-round, and taiga and tundra are cold."),
  w("esc-1-limiting-factor", SK_ECO, "A farmer adds nitrogen to a field but yields do not increase. Which is the best explanation?", "Another nutrient, such as phosphorus, is the limiting factor.", ["Plants cannot absorb nitrogen from fertilizer unless soil bacteria first convert it.", "Nitrogen reduces photosynthesis.", "The soil contains too many decomposers."],
    "Growth is limited by the scarcest resource, so adding a nutrient that is already sufficient does not help while another stays low."),
  w("esc-1-primary-succession", SK_ECO, "Which sequence best describes primary succession on bare rock exposed by a retreating glacier?", "Lichens and mosses, then grasses and shrubs, then trees", ["Trees first, then shrubs, then grasses, mosses and lichens", "Grasses, then lichens, then trees", "Shrubs, then mosses, then bare rock"],
    "Pioneer species such as lichens break rock down and add organic matter, creating soil that later supports grasses, shrubs and trees in turn."),
  w("esc-1-carbon-sink", SK_ECO, "Which is the largest reservoir of carbon on Earth in terms of long-term storage?", "Sedimentary rocks", ["The atmosphere", "Living plants", "Soil organic matter"],
    "Carbonate and organic rocks hold far more carbon than the atmosphere, plants or soils, although this carbon cycles very slowly."),
  // Biodiversity
  w("esc-1-keystone", SK_ECO, "Removing a sea otter population leads to an explosion of sea urchins and the loss of kelp forests. The sea otter is best described as", "a keystone species whose removal changes the community greatly.", ["an invasive species that outcompetes the native kelp for space.", "an indicator species of low oxygen.", "a pioneer species in primary succession."],
    "A keystone species has a disproportionately large effect on its community compared with its abundance, as when otters limit the urchins that graze kelp."),
  w("esc-1-genetic-diversity", SK_ECO, "Why is low genetic diversity a risk for a small population?", "A single disease or change in conditions could harm most individuals because few have different traits.", ["Mutations stop occurring in small populations.", "Natural selection acts faster in small populations, which removes all harmful alleles quickly and raises fitness.", "Offspring always have higher fitness."],
    "Variation provides the raw material for adaptation, so a population with little variation may not contain individuals able to survive a new threat."),
  w("esc-1-habitat-loss", SK_ECO, "What is the leading cause of biodiversity loss worldwide?", "Habitat loss and fragmentation", ["Commercial hunting of every species", "Naturally occurring asteroid impacts", "Species introductions by nature reserves"],
    "Land conversion for agriculture and development destroys or divides habitat, which affects more species than any other single pressure."),
  w("esc-1-hotspot", SK_ECO, "A biodiversity hotspot is an area that", "has a high number of endemic species and has lost much of its original habitat.", ["has the largest area of protected land of any region in the world today.", "contains only invasive species.", "is free of human activity."],
    "Hotspots combine unusual richness of species found nowhere else with serious threats, so protecting them yields large conservation gains."),
  w("esc-1-edge-effect", SK_ECO, "Which change is most likely at the edge of a forest fragment?", "Increased light, wind and predation by generalist predators", ["Lower temperatures and higher humidity in the forest interior", "Greater numbers of interior specialists", "Decreased exposure to invasive plants"],
    "The border between forest and open land exposes organisms to drier, brighter, windier conditions and to predators from the surrounding landscape."),
  w("esc-1-ecosystem-services", SK_ECO, "Which is an example of a supporting ecosystem service?", "Soil formation and nutrient cycling", ["Harvest of timber for building and furniture", "Recreation in a national park", "Collection of wild berries"],
    "Supporting services, such as soil formation and nutrient cycling, underlie the others, while timber and berries are provisioning and recreation is cultural."),
  w("esc-1-island-biogeography", SK_ECO, "According to island biogeography, which island should hold the most species?", "A large island near the mainland", ["A small island near the mainland", "A large island far from the mainland", "A small island far from the mainland"],
    "Large islands support bigger populations that go extinct less often, and nearness to the mainland increases the rate that new species arrive."),
  // Populations
  w("esc-1-r-selected", SK_POP, "Which trait is typical of an r-selected species?", "Many offspring with little parental care", ["Few offspring with extended parental care", "Long life span and late maturity", "Stable populations near carrying capacity"],
    "R-selected species such as insects and weeds put energy into producing many young quickly, and most offspring do not survive."),
  w("esc-1-survivorship", SK_POP, "A survivorship curve with high death rates early in life and few deaths later in the life span is typical of", "a sea turtle that lays many eggs.", ["an elephant that cares for its young.", "a human in a wealthy country.", "a bighorn sheep that nurses its offspring."],
    "Species with huge numbers of young and little care have a Type III curve, with most individuals dying young, as with sea turtles."),
  w("esc-1-density-dependent", SK_POP, "Which is a density-dependent limiting factor?", "Disease spreading faster in a crowded herd", ["A volcanic eruption", "A severe winter storm", "A wildfire driven by a long drought in a hot season"],
    "The effect of an infectious disease grows as individuals become more crowded, unlike weather and fire, which affect populations regardless of their density."),
  w("esc-1-carrying-capacity", SK_POP, "A population that overshoots its carrying capacity will most likely", "decline sharply as resources are depleted.", ["continue to increase without limit for many years.", "stay at the new size indefinitely.", "see a lower death rate."],
    "When numbers exceed what resources can support, starvation and disease raise death rates and the population falls back, sometimes below capacity."),
  w("esc-1-human-growth", SK_POP, "Which factor has most contributed to the decline in birth rates in many developing countries?", "Increased education and employment opportunities for women", ["Greater child mortality", "Reduced access to contraception and family planning services", "Lower national income per person"],
    "When girls and women have more schooling and job options, they tend to have fewer children and later, and survival of their children is higher."),
  w("esc-1-demographic-transition", SK_POP, "In the demographic transition, which stage has a falling death rate but a high birth rate?", "Stage 2", ["Stage 1", "Stage 3", "Stage 4"],
    "In stage 2, improved medicine and food supply reduce deaths while birth rates stay high, so population grows rapidly."),
  w("esc-1-exp-growth", SK_POP, "On a graph of population size over time, exponential growth appears as", "a J-shaped curve that steepens.", ["an S-shaped curve that levels off.", "a straight horizontal line.", "a bell-shaped curve that falls."],
    "Constant percentage growth gives increments that get larger every period, producing a J-shaped curve until resources limit the population."),
  // Earth systems and resources
  w("esc-1-plate-boundaries", SK_ENERGY, "Most volcanoes and large earthquakes occur", "at boundaries between tectonic plates.", ["in the center of continents only.", "wherever the crust is thickest.", "only below the oceans' deepest basins."],
    "Plates collide, separate or slide past each other at their boundaries, which concentrates the stress and magma that cause eruptions and quakes."),
  w("esc-1-rain-shadow", SK_ECO, "Which describes a rain shadow?", "A dry region on the leeward side of a mountain range", ["A wet region on the windward side of a mountain range", "A cool zone beneath a thundercloud", "A coastal area with frequent fog"],
    "Moist air rises on the windward side, cools and drops its rain, so air descending on the other side is dry and the land is arid."),
  w("esc-1-hadley", SK_ECO, "Why are many of Earth's major deserts near 30° latitude?", "Air that rose at the equator sinks there, warming and drying as it descends.", ["Ocean currents bring cold dry water to those latitudes and block most rainfall.", "The sun is directly overhead at 30° for most of the year.", "Mountains always block rain at that latitude."],
    "Sinking air in the Hadley cell warms and absorbs moisture rather than releasing it, producing the dry belts in which most deserts lie."),
  w("esc-1-enso", SK_GLOBAL, "During an El Niño event, which change occurs in the Pacific Ocean?", "Trade winds weaken and warm surface water spreads eastward.", ["Trade winds strengthen and cold water upwells more strongly.", "Surface water cools along the entire equator.", "Ocean currents reverse in the Atlantic only."],
    "Weaker trade winds let warm water move toward South America and suppress upwelling, which shifts rainfall patterns and reduces fisheries there."),
  w("esc-1-upwelling", SK_ECO, "Coastal upwelling supports productive fisheries because it", "brings nutrient-rich deep water to the sunlit surface.", ["warms the surface water so that photosynthesis can increase.", "removes carbon dioxide from the deep ocean.", "blocks sunlight and slows algal growth."],
    "Deep water holds nutrients from sinking organic matter, and when winds push surface water away, it rises and fuels phytoplankton and the food web above."),
  w("esc-1-soil-horizons", SK_LAND, "Which soil horizon holds the most organic matter and is most important for plant growth?", "Topsoil (A horizon)", ["Bedrock", "Subsoil (B horizon)", "Parent material (C horizon)"],
    "The A horizon contains humus and living organisms, making it the layer that supplies most of the nutrients to roots."),
  w("esc-1-seasons", SK_ECO, "Earth has seasons mainly because", "its axis is tilted relative to its orbital plane.", ["its distance from the sun changes greatly through the year.", "the sun's output changes every six months.", "its rotation speed varies through the year."],
    "The tilt of about 23.5° changes the angle and length of sunlight that each hemisphere receives, so the seasons are opposite in north and south."),
  // Land and water use
  w("esc-1-clearcut", SK_LAND, "Which is a major environmental drawback of clear-cutting a forested hillside?", "Increased erosion and sediment in streams", ["Greater absorption of carbon dioxide by the soil", "Increased habitat for old-growth species", "Slower runoff of rainwater"],
    "Removing trees takes away the roots and canopy that hold soil, so heavy rain washes sediment into streams, harming aquatic life."),
  w("esc-1-green-revolution", SK_LAND, "The Green Revolution increased yields by using", "high-yield crop varieties with fertilizer, irrigation and pesticides.", ["traditional landraces grown without irrigation or any fertilizer or pesticide.", "organic farming methods only.", "crop rotation alone."],
    "Scientists bred crops that respond strongly to inputs, so yields rose greatly, although with higher energy use and pollution."),
  w("esc-1-monoculture", SK_LAND, "Why are large monocultures more vulnerable to pests than diverse plantings?", "Pests that attack one crop can spread rapidly through genetically similar plants.", ["Monocultures contain more predators and parasites of the pests.", "Monocultures have deeper roots.", "Monocultures need no fertilizer."],
    "Uniform plants share the same weaknesses and give pests an abundant food supply, so outbreaks spread quickly."),
  w("esc-1-ipm", SK_LAND, "Integrated pest management is best described as", "using several tactics, such as monitoring, natural predators and limited spraying, to keep pests below damaging levels.", ["spraying a broad-spectrum pesticide on a fixed schedule with no monitoring of pest numbers or threshold levels at all.", "eliminating all pests from the field.", "planting only genetically modified crops."],
    "Integrated pest management combines methods based on thresholds, which reduces pesticide use and the evolution of resistance."),
  w("esc-1-ogallala", SK_LAND, "Which is a consequence of using groundwater faster than it is recharged?", "A falling water table and drying wells", ["A higher water table", "Decreased pumping costs", "Increased surface-water flow at the site"],
    "Withdrawing water faster than rain refills the aquifer lowers the water table, so wells must go deeper and some run dry."),
  w("esc-1-dams", SK_LAND, "Which is an environmental disadvantage of large hydroelectric dams?", "They block fish migration and trap sediment that would nourish downstream areas.", ["They emit large amounts of sulfur dioxide.", "They raise downstream water temperatures permanently through reflected sunlight.", "They reduce flood risk to zero."],
    "Dams interrupt the movement of fish such as salmon and hold back sediment, altering habitats and deltas downstream."),
  w("esc-1-urban-sprawl", SK_LAND, "Which is a typical effect of urban sprawl?", "Greater dependence on cars and loss of farmland and open space", ["Lower per capita energy use", "Greater use of public transit", "Higher population density in the city center with more jobs"],
    "Low-density development spreads homes and jobs apart, increasing driving and converting agricultural and natural land."),
  // Energy
  w("esc-1-fossil-formation", SK_ENERGY, "Coal formed mainly from", "ancient plant material buried and compressed over millions of years.", ["marine animals that lived in deep oceans and were buried in sediment.", "volcanic ash deposits.", "limestone altered by heat."],
    "Swamp plants of the Carboniferous period were buried before they could decay and became coal under heat and pressure."),
  w("esc-1-fracking", SK_ENERGY, "Hydraulic fracturing of shale is associated with which environmental concern?", "Possible contamination of groundwater and induced seismic activity", ["Increased sulfur emissions from the shale itself", "Large releases of radioactive carbon", "Depletion of stratospheric ozone"],
    "Injecting fluid at high pressure can allow chemicals or methane to reach aquifers, and disposal of wastewater has been linked to small earthquakes."),
  w("esc-1-biofuel", SK_ENERGY, "A criticism of corn ethanol as a fuel is that it", "competes with food production and requires substantial fossil energy to produce.", ["is a fossil fuel.", "cannot be burned in vehicles.", "emits more sulfur than coal does when burned."],
    "Growing corn takes land and inputs that could produce food, and fertilizer and processing use energy, so the net climate benefit can be small."),
  w("esc-1-geothermal", SK_ENERGY, "Which is a limitation of geothermal energy?", "It is practical only where hot rock is close to the surface.", ["It emits large amounts of carbon dioxide from burning fuel.", "It cannot operate at night.", "It depends on constant wind."],
    "The resource is concentrated near tectonic boundaries and hot spots, which restricts where plants can economically be built."),
  w("esc-1-nuclear-fission", SK_ENERGY, "In a nuclear power plant, heat is produced by", "the splitting of uranium atoms in a chain reaction.", ["the burning of uranium in oxygen.", "the combination of hydrogen atoms into helium atoms.", "the decay of carbon-14."],
    "Fission of uranium-235 releases heat that boils water to turn turbines; fusion is the joining of light nuclei, which is not used in commercial plants."),
  w("esc-1-efficiency-appliance", SK_ENERGY, "Which approach to saving energy at home usually has the shortest payback period?", "Sealing air leaks and adding insulation", ["Installing rooftop solar panels", "Replacing all windows", "Building a geothermal loop"],
    "Weatherizing is cheap and reduces heating and cooling use immediately, so savings quickly repay the cost compared with expensive equipment."),
  w("esc-1-peak-oil", SK_ENERGY, "A graph shows oil production rising, peaking and then declining. This pattern illustrates", "depletion of a nonrenewable resource.", ["exponential growth of a renewable resource.", "a steady-state supply of oil.", "carrying capacity of a population."],
    "A finite stock eventually becomes harder to extract, so production peaks and then falls, even if the demand continues."),
  w("esc-1-smart-grid", SK_ENERGY, "A smart grid improves efficiency mainly by", "matching supply and demand with real-time information.", ["storing all electricity in large batteries.", "replacing all wires with wireless connections to save copper.", "converting all generation to coal."],
    "Sensors and two-way communication let utilities shift loads and integrate variable renewables, which reduces waste and the need for peaking plants."),
  // Atmospheric pollution
  w("esc-1-acid-rain", SK_POLL, "Acid deposition is caused mainly by emissions of", "sulfur dioxide and nitrogen oxides from burning fossil fuels.", ["carbon dioxide and methane from livestock and rice paddies.", "chlorofluorocarbons from refrigerants.", "particulates from volcanic soil."],
    "These gases react with water in the atmosphere to form sulfuric and nitric acids, which fall as rain, snow or dry particles."),
  w("esc-1-inversion", SK_POLL, "A temperature inversion worsens air pollution because it", "traps cool air and pollutants near the ground under a layer of warmer air.", ["lifts pollutants high into the stratosphere.", "increases wind speed across a valley.", "converts nitrogen oxides to harmless nitrogen gas at high altitude."],
    "Warm air above cool air prevents the usual rising and mixing, so emissions accumulate, especially in valleys such as Los Angeles."),
  w("esc-1-co", SK_POLL, "Carbon monoxide is harmful to humans because it", "binds to hemoglobin and reduces the blood's ability to carry oxygen.", ["converts to ozone in the lungs after inhalation.", "dissolves bones and teeth.", "damages the ozone layer."],
    "CO binds hemoglobin more strongly than oxygen does, so even low concentrations indoors from poorly vented heaters can cause headaches or death."),
  w("esc-1-scrubber-tech", SK_POLL, "A catalytic converter on a car reduces emissions by", "converting nitrogen oxides, carbon monoxide and hydrocarbons into less harmful gases.", ["capturing carbon dioxide in a filter.", "trapping lead in the tailpipe.", "injecting ozone into the exhaust."],
    "Catalysts such as platinum speed reactions that turn CO into CO₂ and NOx into N₂, though they do not remove carbon dioxide."),
  w("esc-1-radon", SK_POLL, "Which statement about radon is correct?", "It is a natural radioactive gas that can seep into basements and raise lung cancer risk.", ["It is produced mainly by burning natural gas.", "It causes the ozone hole.", "It is a harmless noble gas that is never radioactive."],
    "Radon forms from uranium decay in rock and soil, and it can accumulate in poorly ventilated lower floors of buildings."),
  w("esc-1-indoor-air", SK_POLL, "Which is a common source of indoor air pollutants such as formaldehyde?", "Composite wood furniture and building materials", ["Fresh outdoor air", "Potted plants", "Daylight through windows"],
    "Glues in pressed wood and some carpets and paints release volatile organic compounds over time, so ventilation helps reduce exposure."),
  // Aquatic and terrestrial pollution
  w("esc-1-bod", SK_POLL, "A high biochemical oxygen demand in a stream indicates", "a large amount of organic matter that decomposers are using oxygen to break down.", ["a high level of dissolved oxygen.", "a very low temperature.", "a lack of bacteria."],
    "BOD measures the oxygen consumed by microbes as they decompose waste, so high values mean oxygen for fish may become scarce."),
  w("esc-1-point-source", SK_POLL, "Which is an example of a nonpoint source of water pollution?", "Fertilizer and pesticide runoff from farm fields", ["A wastewater treatment plant's outfall", "A factory discharge pipe", "A leaking underground storage tank at one site"],
    "Nonpoint pollution comes from diffuse areas and cannot be traced to a single pipe, which makes it harder to regulate."),
  w("esc-1-oil-spill", SK_POLL, "Which effect of oil spills on seabirds is most direct?", "Oil coats feathers, destroying insulation and causing hypothermia.", ["Oil increases the buoyancy of the birds.", "Oil adds nutrients that improve feeding.", "Oil blocks the birds' ultraviolet vision."],
    "Feathers rely on trapped air for insulation, and oil collapses their structure, so birds lose heat and swallow toxins when they preen."),
  w("esc-1-thermal", SK_POLL, "Thermal pollution from a power plant's cooling water most directly harms aquatic life by", "lowering dissolved oxygen and stressing organisms that depend on cool water.", ["raising the pH to 12.", "adding heavy metals.", "increasing water clarity."],
    "Warm water holds less dissolved oxygen, and many fish and invertebrates have narrow temperature tolerances, so warmer discharges can reduce their numbers."),
  w("esc-1-bioaccumulation", SK_POLL, "Which type of substance is most likely to biomagnify?", "A fat-soluble, persistent chemical such as DDT", ["A water-soluble compound that breaks down in a day", "A gas that evaporates from lake water", "A mineral that dissolves completely in water"],
    "Chemicals that are stored in fat and are not broken down accumulate in tissues, so concentrations increase at each trophic level."),
  w("esc-1-superfund", SK_POLL, "The Superfund program (CERCLA) was created to", "clean up abandoned hazardous waste sites and make responsible parties pay.", ["regulate emissions from new cars.", "protect endangered species.", "set drinking-water standards."],
    "CERCLA gives the government authority to clean up contaminated sites and recover the costs from those responsible."),
  w("esc-1-wastewater", SK_POLL, "Which step in wastewater treatment removes dissolved organic matter using microorganisms?", "Secondary treatment", ["Primary treatment", "Screening", "Sludge disposal"],
    "In secondary treatment, microbes in aerated tanks consume organic compounds, while primary treatment only settles solids."),
  // Global change
  w("esc-1-greenhouse", SK_GLOBAL, "The greenhouse effect occurs when gases in the atmosphere", "absorb outgoing infrared radiation and reradiate some of it back toward the surface.", ["reflect ultraviolet radiation away from Earth.", "block visible light from reaching the surface.", "convert heat into chemical energy."],
    "Shortwave sunlight warms the surface, which radiates infrared that greenhouse gases absorb and re-emit, warming the lower atmosphere."),
  w("esc-1-feedback", SK_GLOBAL, "Melting Arctic sea ice is an example of a positive feedback because", "reduced reflectivity increases absorbed sunlight, which causes more melting.", ["more ice forms as the ocean warms.", "dark water reflects more sunlight than ice.", "melting returns temperature to its starting point."],
    "A positive feedback amplifies change: open water has a low albedo, so it absorbs more heat and speeds loss of ice."),
  w("esc-1-sea-level", SK_GLOBAL, "Which two processes contribute most to current sea level rise?", "Thermal expansion of seawater and melting of land-based ice", ["Melting of floating sea ice and ocean acidification", "Evaporation of ocean water and increased rainfall", "Increased river flow and tidal changes"],
    "Water expands as it warms, and meltwater from glaciers and ice sheets adds volume, whereas floating ice already displaces its own weight."),
  w("esc-1-mitigation", SK_GLOBAL, "Which is an example of climate change mitigation rather than adaptation?", "Replacing coal plants with wind farms", ["Building sea walls around a coastal city", "Planting drought-resistant crops", "Moving homes away from flood zones"],
    "Mitigation reduces greenhouse gas emissions at the source, whereas the other options help people cope with impacts already under way."),
  w("esc-1-coral-bleach", SK_GLOBAL, "Coral bleaching is caused mainly when", "high water temperature stresses corals so they expel their symbiotic algae.", ["fish eat the coral's polyps.", "ocean water becomes too clear.", "currents carry sand over the reef."],
    "Algae supply corals with most of their food and color, so losing them leaves the coral pale and starving unless conditions improve."),
  w("esc-1-permafrost", SK_GLOBAL, "Thawing permafrost is a concern for climate change because it", "can release stored methane and carbon dioxide as organic matter decomposes.", ["increases the planet's albedo.", "cools the surrounding air.", "absorbs large amounts of carbon dioxide from the air."],
    "Frozen soil holds vast stores of organic carbon, and once it thaws microbes decompose it and release greenhouse gases, creating a positive feedback."),
  w("esc-1-kyoto", SK_GLOBAL, "Compared with emissions trading, a carbon tax", "sets a price per ton of CO₂ and lets the amount of reduction vary.", ["sets a fixed cap on emissions and lets prices vary.", "bans all fossil fuels immediately.", "applies only to residential electricity."],
    "A tax fixes the price and the market decides how much emissions fall, while a cap fixes the quantity and the price of allowances fluctuates."),
  w("esc-1-biodiversity-treaty", SK_ECO, "The Endangered Species Act in the United States primarily", "protects listed species and their critical habitat.", ["limits greenhouse gas emissions from power plants.", "regulates the disposal of hazardous waste.", "sets national air-quality standards."],
    "The act forbids harming listed species and requires federal agencies to protect habitat that they need to recover."),
];

const WRITTEN: Written[] = [...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8, ...S9, ...S10, ...S11, ...S12, ...S13, ...S14, ...S15, ...S16, ...S17, ...S18, ...S19, ...S20, ...SINGLES_A];

export const ENVIRONMENTAL_SCIENCE_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: WRITTEN,
  mcqTemplates: TEMPLATES,
};
