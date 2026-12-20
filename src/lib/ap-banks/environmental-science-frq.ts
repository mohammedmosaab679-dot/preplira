import type { ApBank, ApFrq, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";

/**
 * AP Environmental Science Section II: three free-response questions worth 10 points each
 * (design an investigation; analyze an environmental problem and propose a solution; analyze a
 * problem and propose a solution while doing calculations). Each template changes its scenario
 * and numbers per seed, and the guides and samples use the computed values.
 */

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

const part = (label: string, prompt: string, guide: string[], sample: string): ApFrqPart => ({
  label,
  prompt,
  guide,
  sample,
});

const frqT = (
  id: string,
  skill: string,
  make: (r: ApRandom) => Omit<ApFrq, "id">,
): ApFrqTemplate => ({ id, skill, make });

const SK_DESIGN = "Design an investigation";
const SK_SOLUTION = "Analyze a problem and propose a solution";
const SK_CALC = "Analyze a problem and propose a solution with calculations";

// ---------- Type 1: design an investigation ----------

const AQUATIC = [
  {
    stress: "nitrate fertilizer",
    doses: [0, 2, 5, 10, 20],
    unit: "mg/L",
    org: "duckweed",
    measure: "the number of fronds per container",
    src: "fertilizer runoff from nearby farm fields",
    fix: "planting vegetated buffer strips along the field edges",
    fixWhy: "the plants take up nutrients and slow runoff before it reaches the pond",
    effect: "more fronds",
    control: "the container with no added nitrate",
  },
  {
    stress: "road salt (chloride)",
    doses: [0, 100, 250, 500, 1000],
    unit: "mg/L",
    org: "water fleas (Daphnia)",
    measure: "the number of surviving animals per container",
    src: "winter de-icing of roads that drain into the pond",
    fix: "using less salt and switching to a sand-and-brine mix",
    fixWhy: "less chloride is washed into the pond",
    effect: "fewer survivors",
    control: "the container with no added salt",
  },
  {
    stress: "dissolved phosphate",
    doses: [0, 0.1, 0.5, 1, 2],
    unit: "mg/L",
    org: "green algae",
    measure: "the chlorophyll a concentration",
    src: "lawn fertilizer and detergent in storm-drain runoff",
    fix: "banning phosphate lawn fertilizer and installing rain gardens",
    fixWhy: "rain gardens trap runoff and let plants and soil absorb phosphate",
    effect: "more chlorophyll",
    control: "the container with no added phosphate",
  },
  {
    stress: "dissolved copper",
    doses: [0, 5, 10, 25, 50],
    unit: "µg/L",
    org: "mayfly nymphs",
    measure: "the number of surviving nymphs per container",
    src: "drainage from an abandoned mine upstream",
    fix: "treating the drainage in a limestone-and-wetland system",
    fixWhy: "the system raises pH and lets metals settle out before they reach the stream",
    effect: "fewer survivors",
    control: "the container with no added copper",
  },
  {
    stress: "a household herbicide",
    doses: [0, 1, 5, 10, 25],
    unit: "mg/L",
    org: "pond algae",
    measure: "the cell count per milliliter",
    src: "lawn-care chemicals washing into storm drains",
    fix: "using integrated pest management and mulching in place of spraying",
    fixWhy: "less herbicide is applied and available to wash away",
    effect: "lower cell counts",
    control: "the container with no added herbicide",
  },
];

const aquaticInvestigation = frqT("escf-t-aquatic-design", SK_DESIGN, (r) => {
  const c = r.pick(AQUATIC);
  const levels = r.pick([4, 5]);
  const mult = r.pick([1, 1, 2, 5]);
  const doses = c.doses.slice(0, levels).map((d) => d * mult);
  const n = r.pick([3, 4, 5, 6]);
  const days = r.pick([7, 10, 14, 21]);
  const total = levels * n;
  const volume = r.pick([250, 300, 500, 750, 1000]);
  const place = r.pick(["Cedar Pond", "Mill Creek Pond", "Harbor Marsh", "Lake Alder", "the Fenwick wetland"]);
  const rows = doses.map((d, i) => [`Treatment ${i + 1}`, `${N(d)} ${c.unit}`, String(n)]);
  return {
    skill: SK_DESIGN,
    title: `Effect of ${c.stress} on ${c.org}`,
    intro: `Students at a local school suspect that ${c.stress} entering ${place} from ${c.src} harms the pond's ${c.org}. They plan a ${days}-day laboratory experiment in ${N(volume)}-mL containers of pond water and will measure ${c.measure}. The planned treatments are shown.`,
    stimulus: {
      id: `escf-aq-${c.stress.replace(/\W/g, "")}-${levels}-${mult}-${n}`,
      title: "Planned treatments",
      table: { caption: "Treatments and number of containers", headers: ["Treatment", "Concentration", "Containers"], rows },
    },
    parts: [
      part(
        "(a)",
        "State a testable hypothesis for the experiment and identify the independent variable and the dependent variable.",
        [
          `1 point: a testable hypothesis that predicts a direction of effect of ${c.stress} on ${c.org} (for example, ${c.effect} at higher concentrations)`,
          `1 point: independent variable identified as the concentration of ${c.stress}`,
          `1 point: dependent variable identified as ${c.measure}`,
        ],
        `If the concentration of ${c.stress} increases, then ${c.org} will show a clear change, with ${c.effect} at the higher concentrations. The independent variable is the concentration of ${c.stress}, and the dependent variable is ${c.measure}.`,
      ),
      part(
        "(b)",
        "Identify the control group, and describe two variables that should be kept constant and why.",
        [
          `1 point: identifies ${c.control} as the control group`,
          "1 point: names two valid constants, such as light, temperature, water volume, water source or starting number of organisms",
          "1 point: explains that constants keep the concentration as the only difference, so any change can be attributed to it",
        ],
        `The control is ${c.control}. The students should keep the light and the temperature the same for every container, and use the same volume of pond water. This ensures the concentration is the only difference, so any change in the ${c.org} can be attributed to it.`,
      ),
      part(
        "(c)",
        "Calculate the total number of containers the students need.",
        [`1 point: ${levels} treatments × ${n} containers = ${total} containers`],
        `There are ${levels} treatments with ${n} containers each, so ${levels} × ${n} = ${total} containers are needed.`,
      ),
      part(
        "(d)",
        "Describe the results that would support your hypothesis.",
        [`1 point: describes a trend that matches the hypothesis, such as ${c.effect} as concentration rises, compared with the control`],
        `Results would support the hypothesis if ${c.effect} were seen as the concentration increased, with a clear difference between the control and the highest treatment.`,
      ),
      part(
        "(e)",
        `Propose one way to reduce the amount of ${c.stress} reaching the pond and justify your proposal.`,
        [
          `1 point: a reasonable solution, such as ${c.fix}`,
          `1 point: justification that explains how it works: ${c.fixWhy}`,
        ],
        `The community could start by ${c.fix}. This would help because ${c.fixWhy}, which lowers the concentration that reaches the pond.`,
      ),
    ],
  };
});

const PRACTICES = [
  { a: "conventional tillage", b: "no-till planting", why: "residue and roots hold the soil and slow runoff" },
  { a: "bare soil between rows", b: "a rye cover crop between rows", why: "roots hold soil together and leaves reduce raindrop impact" },
  { a: "plowing up and down the slope", b: "contour plowing across the slope", why: "furrows slow the water so it can soak in instead of running downhill" },
  { a: "an uncovered slope", b: "a straw-mulch cover", why: "the mulch absorbs raindrop energy and slows runoff" },
  { a: "a continuously grazed pasture", b: "a rotationally grazed pasture", why: "plants regrow and keep roots and cover that protect the soil" },
];

const erosionInvestigation = frqT("escf-t-erosion-design", SK_DESIGN, (r) => {
  const p = r.pick(PRACTICES);
  const reps = r.pick([3, 4, 5]);
  const area = r.pick([0.5, 1, 2, 4]);
  const slope = r.pick([4, 6, 8, 10]);
  const rain = r.pick([25, 40, 50, 60]);
  const ctl = r.pick([8.0, 10.0, 12.5, 15.0, 18.0]);
  const cut = r.pick([40, 50, 60, 70, 75, 80]);
  const trt = (ctl * (100 - cut)) / 100;
  const crop = r.pick(["corn", "soybeans", "wheat", "cotton"]);
  const total = 2 * reps * area;
  return {
    skill: SK_DESIGN,
    title: `Comparing ${p.a} with ${p.b}`,
    intro: `A farm cooperative wants to know whether ${p.b} reduces soil erosion compared with ${p.a} on ${crop} fields. They will set up ${reps} runoff plots of each practice on the same ${slope}% slope, each plot covering ${area} hectare${area === 1 ? "" : "s"}, and collect the sediment in the runoff after a ${rain}-mm simulated rainfall.`,
    parts: [
      part(
        "(a)",
        "State a testable hypothesis, and identify the independent and dependent variables.",
        [
          `1 point: a testable hypothesis predicting that ${p.b} will lose less soil than ${p.a}`,
          "1 point: independent variable identified as the farming practice",
          "1 point: dependent variable identified as the mass of sediment (soil) lost per hectare",
        ],
        `If ${p.b} is used instead of ${p.a}, then less soil will wash off the plots. The independent variable is the farming practice, and the dependent variable is the mass of sediment lost per hectare.`,
      ),
      part(
        "(b)",
        "Describe how the plots should be set up and measured so that the comparison is valid.",
        [
          "1 point: the plots have the same slope, soil type and crop, and receive the same simulated rainfall",
          `1 point: ${p.a} is the control or comparison and all plots are replicated`,
          "1 point: a valid way to measure soil loss, such as collecting runoff, drying the sediment and weighing it",
        ],
        `All plots should have the same slope, soil and crop and receive the same ${rain}-mm rainfall. ${cap(p.a)} is the control, and each practice is replicated ${reps} times. After the rain the runoff is collected, the sediment is dried and weighed to find the soil lost per hectare.`,
      ),
      part(
        "(c)",
        "Calculate the total land area needed for all of the plots.",
        [`1 point: 2 practices × ${reps} plots × ${N(area)} ha = ${N(total)} hectares`],
        `Two practices with ${reps} plots each and ${N(area)} ha per plot gives 2 × ${reps} × ${N(area)} = ${N(total)} hectares.`,
      ),
      part(
        "(d)",
        `The mean soil loss is ${N(ctl, 1)} tons/ha for ${p.a} and ${N(trt, 2)} tons/ha for ${p.b}. Calculate the percent reduction in soil loss.`,
        [`1 point: (${N(ctl, 1)} − ${N(trt, 2)}) ÷ ${N(ctl, 1)} × 100 = ${cut}% reduction`],
        `The reduction is ${N(ctl, 1)} − ${N(trt, 2)} = ${N(ctl - trt, 2)} tons/ha, and ${N(ctl - trt, 2)} ÷ ${N(ctl, 1)} × 100 = ${cut}%.`,
      ),
      part(
        "(e)",
        `Explain why ${p.b} reduces erosion, and identify one limitation of the experiment.`,
        [
          `1 point: explains that ${p.why}`,
          "1 point: a valid limitation, such as one slope or soil type, a simulated rather than natural rainfall, or a single season",
        ],
        `${cap(p.b)} reduces erosion because ${p.why}. A limitation is that the test used one slope and a simulated storm, so the result may not hold on other soils.`,
      ),
    ],
  };
});

const GERM = [
  { crop: "radish", dishes: 5 },
  { crop: "bean", dishes: 4 },
  { crop: "lettuce", dishes: 6 },
  { crop: "wheat", dishes: 5 },
  { crop: "sunflower", dishes: 4 },
];

const acidGermination = frqT("escf-t-acid-germination", SK_DESIGN, (r) => {
  const g = r.pick(GERM);
  const seeds = r.pick([20, 25, 30, 40, 50]);
  const phs = r.pick([
    [7, 6, 5, 4, 3],
    [6, 5, 4, 3],
    [7, 5.5, 4.5, 3.5],
    [6.5, 5.5, 4.5, 3.5, 2.5],
  ]);
  const dishes = g.dishes;
  const days = r.pick([7, 10, 14]);
  const germ = Math.round(seeds * r.pick([0.6, 0.7, 0.8, 0.9]));
  const pct = (germ / seeds) * 100;
  const lowIdx = r.pick([0, 1]);
  const hi = phs[lowIdx]!;
  const lo = phs[phs.length - 1]!;
  const acid = 10 ** (hi - lo);
  return {
    skill: SK_DESIGN,
    title: `Acid precipitation and ${g.crop} germination`,
    intro: `A class plans to test whether acid precipitation lowers the germination of ${g.crop} seeds. They will water ${dishes} dishes of ${seeds} seeds with each of the following pH values: ${phs.join(", ")}. The dishes will be kept for ${days} days and the seeds that sprout will be counted.`,
    parts: [
      part(
        "(a)",
        "State a testable hypothesis and identify the independent and dependent variables.",
        [
          "1 point: a testable hypothesis predicting a direction, such as lower germination at lower pH",
          "1 point: independent variable identified as the pH of the water",
          "1 point: dependent variable identified as the percent (or number) of seeds that germinate",
        ],
        `If the water has a lower pH, then fewer ${g.crop} seeds will germinate. The independent variable is the pH of the water, and the dependent variable is the percent of seeds that germinate.`,
      ),
      part(
        "(b)",
        "Identify the control, and describe two factors that should be kept constant and why.",
        [
          `1 point: the highest-pH (near neutral) treatment of pH ${phs[0]} is the control`,
          "1 point: names two valid constants, such as light, temperature, seed source, amount of water, or soil",
          "1 point: explains that this ensures pH is the only variable affecting germination",
        ],
        `The pH ${phs[0]} dishes are the control. Light, temperature and the amount of water should be the same for every dish. This ensures that the only difference is pH, so changes in germination can be attributed to it.`,
      ),
      part(
        "(c)",
        `In one dish, ${germ} of ${seeds} seeds germinated. Calculate the percent germination.`,
        [`1 point: ${germ} ÷ ${seeds} × 100 = ${N(pct, 1)}%`],
        `Percent germination is ${germ} ÷ ${seeds} × 100 = ${N(pct, 1)}%.`,
      ),
      part(
        "(d)",
        `Calculate how many times more acidic water of pH ${lo} is than water of pH ${hi}.`,
        [`1 point: 10^(${hi} − ${lo}) = ${N(acid)} times more acidic (each pH unit is a tenfold change)`],
        `The pH scale is logarithmic, so the difference of ${N(hi - lo, 1)} units means the water at pH ${lo} is 10^${N(hi - lo, 1)} = ${N(acid)} times more acidic.`,
      ),
      part(
        "(e)",
        "Identify a source of the pollutants that cause acid precipitation, and describe one way to reduce them.",
        [
          "1 point: identifies sulfur dioxide or nitrogen oxides from burning coal, oil or gasoline",
          "1 point: a valid solution, such as scrubbers on smokestacks, catalytic converters, or switching to renewable energy",
        ],
        "Acid precipitation comes from sulfur dioxide and nitrogen oxides released by burning coal and gasoline. Installing scrubbers on power-plant smokestacks and replacing coal with wind or solar would cut these emissions.",
      ),
    ],
  };
});

const SURVEY = [
  { site: "restored prairie", ref: "adjacent cropland", org: "native plant species", unit: "plants", svc: "pollinator habitat" },
  { site: "replanted mangrove stand", ref: "cleared shoreline", org: "juvenile fish", unit: "fish", svc: "storm-surge protection" },
  { site: "regrowing forest plot", ref: "an adjacent pasture", org: "soil invertebrates", unit: "animals", svc: "nutrient cycling" },
  { site: "rebuilt oyster reef", ref: "a bare mud flat", org: "invertebrate individuals", unit: "individuals", svc: "water filtration" },
];

const biodiversitySurvey = frqT("escf-t-biodiversity-survey", SK_DESIGN, (r) => {
  const s = r.pick(SURVEY);
  const q = r.pick([0.25, 0.5, 1]);
  const mean1 = r.pick([6, 8, 10, 12, 14]);
  const dev = [r.int(1, 3), r.int(1, 2)] as const;
  const a = [mean1 + dev[0], mean1 - dev[0], mean1 + dev[1], mean1 - dev[1], mean1];
  const mean2 = r.pick([2, 3, 4, 5]);
  const b = [mean2 + 1, mean2 - 1, mean2, mean2 + 1, mean2 - 1];
  const d1 = mean1 / q;
  const d2 = mean2 / q;
  const pct = ((d1 - d2) / d2) * 100;
  return {
    skill: SK_DESIGN,
    title: `Surveying a ${s.site}`,
    intro: `Ecologists want to know whether a ${s.site} supports more ${s.org} than ${s.ref}. In each area they count ${s.unit} in five square quadrats of ${N(q)} m² each.`,
    stimulus: {
      id: `escf-survey-${s.site.replace(/\W/g, "")}-${a.join("")}-${b.join("")}-${q}`,
      title: "Quadrat counts",
      table: {
        caption: `Number of ${s.unit} per quadrat`,
        headers: ["Quadrat", `${cap(s.site)}`, cap(s.ref)],
        rows: a.map((x, i) => [String(i + 1), String(x), String(b[i])]),
      },
    },
    parts: [
      part(
        "(a)",
        "Describe how the ecologists should choose quadrat locations and how many quadrats to use so that the comparison is fair.",
        [
          "1 point: locations are chosen randomly (for example with random coordinates or along a randomized transect) to avoid bias",
          "1 point: the same size and number of quadrats are used in both areas",
          "1 point: several replicate quadrats are used so that the mean is reliable",
        ],
        "They should place quadrats at random points, for example using random coordinates, to avoid bias. They should use the same quadrat size and the same number of quadrats in both areas, and use several so that the means are reliable.",
      ),
      part("(b)", `Calculate the mean density (per m²) in the ${s.site}.`, [`1 point: mean = ${N(mean1)} per quadrat; ${N(mean1)} ÷ ${N(q)} m² = ${N(d1)} per m²`],
        `The counts average ${N(mean1)} per quadrat, so the density is ${N(mean1)} ÷ ${N(q)} = ${N(d1)} per m².`),
      part("(c)", `Calculate the mean density (per m²) in ${s.ref}.`, [`1 point: mean = ${N(mean2)} per quadrat; ${N(mean2)} ÷ ${N(q)} m² = ${N(d2)} per m²`],
        `The counts average ${N(mean2)} per quadrat, so the density is ${N(mean2)} ÷ ${N(q)} = ${N(d2)} per m².`),
      part("(d)", `Calculate the percent by which the density in the ${s.site} exceeds that in ${s.ref}.`, [`1 point: (${N(d1)} − ${N(d2)}) ÷ ${N(d2)} × 100 = ${N(pct, 1)}%`],
        `The excess is ${N(d1)} − ${N(d2)} = ${N(d1 - d2)} per m², and ${N(d1 - d2)} ÷ ${N(d2)} × 100 = ${N(pct, 1)}%.`),
      part(
        "(e)",
        "Evaluate whether the data support the claim that restoration increased the number of organisms, and identify one limitation.",
        [
          `1 point: supports the claim, citing the higher mean density of ${N(d1)} versus ${N(d2)} per m²`,
          "1 point: a limitation, such as no data from before restoration, a single date, or a small number of quadrats",
        ],
        `The data support the claim, since the restored area has a mean density of ${N(d1)} per m² compared with ${N(d2)} per m². A limitation is that there are no counts from before restoration and only five quadrats were sampled.`,
      ),
      part(
        "(f)",
        `Identify one ecosystem service that increased numbers of ${s.org} could improve, and propose one management action to keep the area healthy.`,
        [
          `1 point: names a service such as ${s.svc}`,
          "1 point: a management action, such as controlling invasive species, limiting trampling, or monitoring over time",
        ],
        `Higher numbers of ${s.org} could improve ${s.svc}. Managers could keep the area healthy by controlling invasive species and limiting foot traffic.`,
      ),
    ],
  };
});


// ---------- Type 2: analyze a problem and propose a solution ----------

const LAKE_SRC = [
  { src: "dairy farms in the watershed", fix: "fencing cattle away from streams and storing manure in lined lagoons", how: "less manure phosphorus washes into the lake" },
  { src: "fertilized lawns and golf courses around the shore", fix: "banning phosphorus lawn fertilizer and planting shoreline buffers", how: "buffers trap runoff and plants take up phosphorus before it reaches the water" },
  { src: "a sewage treatment plant that discharges into the lake", fix: "adding phosphorus removal to the treatment plant", how: "less phosphorus leaves the plant in treated water" },
  { src: "cropland drained by field tiles", fix: "planting cover crops and reducing fertilizer to match crop needs", how: "plants take up nutrients in place of letting them drain away" },
];

const eutrophication = frqT("escf-t-eutrophication", SK_SOLUTION, (r) => {
  const s = r.pick(LAKE_SRC);
  const lake = r.pick(["Lake Marlow", "Heron Lake", "Pine Reservoir", "Lake Oswin", "Calder Lake"]);
  const y0 = r.pick([1985, 1990, 1995]);
  const p0 = r.pick([15, 20, 25, 30]);
  const grow = r.pick([1.5, 2, 2.5]);
  const years = [y0, y0 + 10, y0 + 20, y0 + 30];
  const P = [0, 1, 2, 3].map((i) => Math.round(p0 * grow ** (i * 0.8)));
  const DO = [8.4, 6.9, 4.6, 2.1].map((x) => x + r.pick([-0.3, 0, 0.3]));
  const kills = [0, 0, r.int(1, 2), r.int(3, 6)];
  return {
    skill: SK_SOLUTION,
    title: `Declining water quality in ${lake}`,
    intro: `${lake} is popular for fishing. Over three decades, residents noticed greener water and fish kills. The main nutrient inputs come from ${s.src}.`,
    stimulus: {
      id: `escf-lake-${lake.replace(/\W/g, "")}-${P.join("-")}`,
      title: "Summer water quality",
      table: {
        caption: `${lake} summer averages`,
        headers: ["Year", "Phosphorus (µg/L)", "Bottom dissolved oxygen (mg/L)", "Fish kills"],
        rows: years.map((y, i) => [String(y), String(P[i]), N(DO[i]!, 1), String(kills[i])]),
      },
    },
    parts: [
      part("(a)", "Describe the trends in phosphorus and bottom dissolved oxygen shown in the table.",
        [`1 point: phosphorus increased from ${P[0]} to ${P[3]} µg/L`, `1 point: bottom dissolved oxygen decreased from ${N(DO[0]!, 1)} to ${N(DO[3]!, 1)} mg/L`],
        `Phosphorus rose steadily from ${P[0]} µg/L in ${years[0]} to ${P[3]} µg/L in ${years[3]}, while bottom dissolved oxygen fell from ${N(DO[0]!, 1)} to ${N(DO[3]!, 1)} mg/L.`),
      part("(b)", "Explain how an increase in phosphorus leads to low oxygen near the lake bottom and to fish kills.",
        ["1 point: extra phosphorus causes algal blooms because it is a limiting nutrient", "1 point: dead algae sink and are broken down by decomposers", "1 point: decomposition consumes dissolved oxygen, so fish and other aerobic organisms die"],
        "Phosphorus is a limiting nutrient, so extra phosphorus causes algal blooms. When the algae die they sink and decomposers break them down, using up dissolved oxygen near the bottom. With too little oxygen, fish suffocate and fish kills occur."),
      part("(c)", "Propose one solution that reduces the main source of the phosphorus and explain how it works.",
        [`1 point: a reasonable solution, such as ${s.fix}`, `1 point: explains that ${s.how}`],
        `A good solution is ${s.fix}. This works because ${s.how}, so the lake receives less of the limiting nutrient.`),
      part("(d)", "Identify one economic or social cost of your proposed solution.",
        ["1 point: a valid cost, such as expense for equipment, lost income, or inconvenience to landowners"],
        "The solution would cost money for equipment and labor and may reduce income or require landowners to change habits."),
      part("(e)", "Describe a second measure that treats the lake itself, and describe a limitation.",
        ["1 point: a treatment such as aerating the bottom water or dredging phosphorus-rich sediment", "1 point: a limitation, such as high cost or the problem returning if inputs continue"],
        "The lake could be aerated to add oxygen to the bottom water. A limitation is that it is expensive and will not last if phosphorus keeps entering the lake."),
    ],
  };
});

const ACID = [
  { place: "the Ridgeline lakes", src: "coal-burning power plants upwind", fix: "installing scrubbers on smokestacks", how: "scrubbers remove sulfur dioxide before it leaves the stack" },
  { place: "the Alder Valley lakes", src: "a smelter and heavy truck traffic upwind", fix: "requiring catalytic converters and cleaner fuels", how: "they convert nitrogen oxides to nitrogen gas before release" },
  { place: "the Highland Basin lakes", src: "industrial boilers burning high-sulfur oil", fix: "switching to natural gas or renewable energy", how: "these fuels release much less sulfur dioxide" },
];

const acidDeposition = frqT("escf-t-acid-deposition", SK_SOLUTION, (r) => {
  const a = r.pick(ACID);
  const base = r.pick([6.8, 7.0, 7.2]);
  const dist = [10, 40, 80, 150];
  const pHs = [4.4, 5.0, 5.8, base].map((x, i) => (i === 3 ? x : x + r.pick([-0.1, 0, 0.1])));
  const fish = [0, r.int(1, 2), r.int(4, 6), r.int(9, 12)];
  return {
    skill: SK_SOLUTION,
    title: `Acid deposition near ${a.place}`,
    intro: `Biologists studied lakes at four distances downwind of ${a.src}. Lakes closer to the source have lost fish.`,
    stimulus: {
      id: `escf-acid-${a.place.replace(/\W/g, "")}-${pHs.map((p) => N(p, 1)).join("-")}`,
      title: "Lake pH and fish",
      table: {
        caption: "Lakes downwind of the source",
        headers: ["Distance downwind (km)", "Lake pH", "Fish species present"],
        rows: dist.map((d, i) => [String(d), N(pHs[i]!, 1), String(fish[i])]),
      },
    },
    parts: [
      part("(a)", "Identify two pollutants that cause acid deposition.",
        ["1 point: sulfur dioxide", "1 point: nitrogen oxides"],
        "Acid deposition is caused by sulfur dioxide and nitrogen oxides, which are released by burning coal, oil and gasoline."),
      part("(b)", "Describe the relationship between distance downwind, lake pH and fish species.",
        [`1 point: as distance increases, pH rises (${N(pHs[0]!, 1)} to ${N(pHs[3]!, 1)}) and the number of fish species rises (${fish[0]} to ${fish[3]})`],
        `Farther downwind, lakes are less acidic, with pH rising from ${N(pHs[0]!, 1)} to ${N(pHs[3]!, 1)}, and fish species increase from ${fish[0]} to ${fish[3]}.`),
      part("(c)", "Explain two ways that acidic water harms aquatic ecosystems.",
        ["1 point: low pH harms fish eggs and organisms directly, or reduces reproduction", "1 point: acid leaches aluminum from soil into the lake, which is toxic to fish"],
        "Low pH kills fish eggs and sensitive organisms so reproduction fails. Acid also leaches aluminum from the soil into the lake, and the aluminum is toxic to fish."),
      part("(d)", "Propose a solution at the source and explain how it reduces the problem.",
        [`1 point: ${a.fix} (or another valid source solution)`, `1 point: explains that ${a.how}`],
        `A good solution is ${a.fix}, because ${a.how}.`),
      part("(e)", "Describe a treatment for an already acidified lake and one limitation.",
        ["1 point: adding limestone (liming) to neutralize the acid", "1 point: a limitation, such as repeated cost or the fact that it treats symptoms and not the source"],
        "Crushed limestone can be added to neutralize the acid. A limitation is that it must be repeated and does not stop the pollution at its source."),
      part("(f)", "Identify one economic trade-off of reducing the emissions.",
        ["1 point: a valid trade-off, such as higher electricity prices, equipment costs or lost jobs"],
        "The trade-off is that cleaner technology costs money, which can raise electricity prices for customers."),
    ],
  };
});

const SOURCES = [
  { name: "coal", cost: 6.5, co2: 980, land: 1.0, note: "dependable round-the-clock supply" },
  { name: "natural gas", cost: 5.5, co2: 480, land: 0.5, note: "flexible and quick to start" },
  { name: "wind", cost: 4.5, co2: 12, land: 70, note: "available only when the wind blows" },
  { name: "solar photovoltaic", cost: 5.0, co2: 40, land: 20, note: "available only in daylight" },
  { name: "nuclear", cost: 8.0, co2: 15, land: 1.5, note: "dependable supply that creates long-lived waste" },
  { name: "hydroelectric", cost: 4.0, co2: 24, land: 100, note: "dependable but changes river habitat" },
];

const energyPlan = frqT("escf-t-energy-plan", SK_SOLUTION, (r) => {
  const picks = r.shuffle(SOURCES).slice(0, 4);
  const rows = picks.map((s) => {
    const cost = Math.round((s.cost + r.pick([-0.5, 0, 0.5])) * 10) / 10;
    const co2 = Math.round(s.co2 * r.pick([0.9, 1, 1.1]));
    return { s, cost, co2 };
  });
  const lowCo2 = rows.reduce((a, b) => (b.co2 < a.co2 ? b : a));
  const lowCost = rows.reduce((a, b) => (b.cost < a.cost ? b : a));
  const town = r.pick(["Brookfield", "Eastport", "Marlow County", "Valley City"]);
  const demand = r.pick([200, 300, 400, 500]);
  const pick = lowCo2.s.name;
  return {
    skill: SK_SOLUTION,
    title: `Choosing electricity for ${town}`,
    intro: `${town} needs to add ${demand} megawatts of generating capacity and is comparing four sources. Planners also consider reliability and environmental effects.`,
    stimulus: {
      id: `escf-plan-${rows.map((x) => x.s.name + x.cost + x.co2).join("-").replace(/\W/g, "")}`,
      title: "Electricity options",
      table: {
        caption: "Cost and life-cycle emissions",
        headers: ["Source", "Cost (cents per kWh)", "CO₂ (g per kWh)", "Supply"],
        rows: rows.map((x) => [x.s.name, N(x.cost, 1), N(x.co2), x.s.note]),
      },
    },
    parts: [
      part("(a)", "Identify the source with the lowest cost and the source with the lowest CO₂ emissions.",
        [`1 point: lowest cost is ${lowCost.s.name} (${N(lowCost.cost, 1)} cents per kWh)`, `1 point: lowest CO₂ is ${lowCo2.s.name} (${N(lowCo2.co2)} g per kWh)`],
        `${cap(lowCost.s.name)} is cheapest at ${N(lowCost.cost, 1)} cents per kWh, and ${lowCo2.s.name} has the lowest emissions at ${N(lowCo2.co2)} g of CO₂ per kWh.`),
      part("(b)", "Recommend one source for the town and justify the choice using data from the table.",
        ["1 point: a recommendation of one source from the table", "1 point: justification that cites cost or emissions data for that source"],
        `I recommend ${pick}, since it has the lowest emissions in the table at ${N(lowCo2.co2)} g of CO₂ per kWh, which helps limit climate change.`),
      part("(c)", "Describe one environmental or social disadvantage of the source you recommended.",
        ["1 point: a valid disadvantage, such as habitat change, waste, land use, mining of materials or visual impact", "1 point: explains why it is a problem"],
        "Every source has a cost to the environment: for example, large facilities may use land and disturb habitat, or require mined materials, which harm local ecosystems."),
      part("(d)", "Describe one way to address a weakness in the reliability of your recommendation.",
        ["1 point: a valid strategy such as storage, a mix of sources, backup generation or demand management", "1 point: explains how it works"],
        "The town could combine the source with battery storage, so power stored when supply is high is released when supply is low, keeping electricity reliable."),
      part("(e)", "Discuss one trade-off the town faces in choosing between the cheapest and the cleanest source.",
        ["1 point: identifies the cost versus emissions trade-off", "1 point: explains the consequence for people or the environment"],
        `The cheapest source, ${lowCost.s.name}, is not the cleanest, so choosing it saves money now but may increase emissions and health and climate costs later.`),
    ],
  };
});

const WATER = [
  { place: "the Mesa Valley", crop: "cotton", fix1: "switching to drip irrigation", fix2: "pricing water by the amount used" },
  { place: "the Prairie County aquifer", crop: "corn", fix1: "scheduling irrigation with soil-moisture sensors", fix2: "rotating to drought-tolerant crops" },
  { place: "the Coastal Plain", crop: "rice", fix1: "lining canals to prevent seepage", fix2: "capturing and reusing runoff" },
];

const waterScarcity = frqT("escf-t-water-scarcity", SK_SOLUTION, (r) => {
  const w = r.pick(WATER);
  const d0 = r.pick([12, 15, 18, 20]);
  const step = r.pick([6, 8, 10]);
  const depth = [0, 1, 2, 3].map((i) => d0 + i * step + r.int(0, 2));
  const area = [10, 14, 19, 25].map((x) => x * r.pick([1000, 1000, 1200]) / 1000 * 1000);
  const yrs = [2000, 2007, 2014, 2021];
  return {
    skill: SK_SOLUTION,
    title: `Groundwater decline in ${w.place}`,
    intro: `Farmers in ${w.place} irrigate ${w.crop} with groundwater. The county monitors the depth to the water table in a central well and the irrigated area.`,
    stimulus: {
      id: `escf-water-${w.place.replace(/\W/g, "")}-${depth.join("-")}`,
      title: "Water table and irrigation",
      table: {
        caption: "Well and land-use data",
        headers: ["Year", "Depth to water (m)", "Irrigated area (hectares)"],
        rows: yrs.map((y, i) => [String(y), String(depth[i]), N(area[i]!, 0)]),
      },
    },
    parts: [
      part("(a)", "Describe the trend in the water table from the data.",
        [`1 point: the depth to water increased from ${depth[0]} m to ${depth[3]} m, meaning the water table is falling`],
        `The depth to water increased from ${depth[0]} m to ${depth[3]} m, so the water table dropped over the period.`),
      part("(b)", "Explain two reasons why the water table might fall.",
        ["1 point: withdrawals for irrigation exceed recharge", "1 point: another valid reason, such as the expansion of irrigated area, drought, or impervious surfaces that reduce recharge"],
        `Pumping for irrigation is greater than the natural recharge, and the irrigated area grew from ${N(area[0]!, 0)} to ${N(area[3]!, 0)} hectares, increasing demand.`),
      part("(c)", "Describe two environmental or economic consequences if the decline continues.",
        ["1 point: wells go dry or pumping costs rise as water must be lifted from deeper", "1 point: land subsidence, saltwater intrusion, or loss of baseflow to streams"],
        "Farmers must drill deeper wells and pay more to pump, and the land may sink as the emptied aquifer compacts."),
      part("(d)", `Explain how ${w.fix1} would reduce water use.`,
        [`1 point: identifies ${w.fix1}`, "1 point: explains that less water is lost to evaporation, runoff or seepage"],
        `${cap(w.fix1)} would deliver water to plants more efficiently, so less is lost to evaporation, runoff or seepage.`),
      part("(e)", `Explain how ${w.fix2} could help, and identify a limitation.`,
        [`1 point: explains how ${w.fix2} reduces demand`, "1 point: a valid limitation, such as cost or resistance from farmers"],
        `${cap(w.fix2)} would lower demand because users have an incentive to use less water. A limitation is that it may increase costs for farmers.`),
      part("(f)", "Describe one trade-off between agricultural production and aquifer protection.",
        ["1 point: a valid trade-off, such as reduced crop income or yields in exchange for a sustainable water supply"],
        "Limiting irrigation protects the aquifer, but farmers may earn less because they grow less or pay more."),
    ],
  };
});

// ---------- Type 3: calculations ----------

const lighting = frqT("escf-t-lighting-payback", SK_CALC, (r) => {
  const [W1, W2] = r.pick([[60, 10], [75, 15], [100, 20], [40, 8]] as const);
  const n = r.pick([20, 40, 50, 80, 100]);
  const h = r.pick([3, 4, 5, 6]);
  const price = r.pick([10, 12, 15, 18]);
  const ef = r.pick([0.4, 0.5, 0.8, 0.9]);
  const led = r.pick([2, 3, 4, 5]);
  const kwh = (n * (W1 - W2) * h * 365) / 1000;
  const dollars = (kwh * price) / 100;
  const co2 = kwh * ef;
  const cost = n * led;
  const pay = cost / dollars;
  const place = r.pick(["A school", "A library", "A hospital wing", "An office building"]);
  return {
    skill: SK_CALC,
    title: "Replacing light bulbs",
    intro: `${place} replaces ${n} incandescent bulbs (${W1} W each) with LED bulbs (${W2} W each). The bulbs run ${h} hours per day, every day. Electricity costs ${price} cents per kWh, and the grid releases ${ef} kg of CO₂ per kWh. Each LED costs ${D(led, 0)}.`,
    parts: [
      part("(a)", "Calculate the electricity saved per year in kilowatt-hours.",
        [`1 point: ${n} × (${W1} − ${W2}) W × ${h} h × 365 ÷ 1,000`, `1 point: ${N(kwh)} kWh with units`],
        `${n} × ${W1 - W2} W × ${h} h × 365 days ÷ 1,000 = ${N(kwh)} kWh per year.`),
      part("(b)", "Calculate the money saved per year.",
        [`1 point: ${N(kwh)} kWh × ${D(price / 100)} = ${D(dollars)}`],
        `${N(kwh)} kWh × ${D(price / 100)} per kWh = ${D(dollars)} per year.`),
      part("(c)", "Calculate the kilograms of CO₂ emissions avoided per year.",
        [`1 point: ${N(kwh)} kWh × ${ef} kg/kWh`, `1 point: ${N(co2)} kg of CO₂ with units`],
        `${N(kwh)} kWh × ${ef} kg CO₂ per kWh = ${N(co2)} kg of CO₂ avoided per year.`),
      part("(d)", "Calculate the cost of the LED bulbs and the payback period.",
        [`1 point: ${n} × ${D(led, 0)} = ${D(cost, 0)}`, `1 point: ${D(cost, 0)} ÷ ${D(dollars)} per year = ${N(pay, 2)} years`],
        `The bulbs cost ${n} × ${D(led, 0)} = ${D(cost, 0)}, and the payback is ${D(cost, 0)} ÷ ${D(dollars)} = ${N(pay, 2)} years.`),
      part("(e)", "Describe one environmental benefit other than reduced CO₂ and one limitation of this action, and suggest another way to reduce energy use.",
        ["1 point: a benefit such as less sulfur dioxide, mercury or fuel extraction from power plants", "1 point: a limitation such as disposal of bulbs or the rebound effect of using more light", "1 point: another valid energy-saving action, such as insulation or occupancy sensors"],
        "Lower electricity use reduces air pollutants like sulfur dioxide from power plants. A limitation is that cheaper light may lead people to leave lights on longer. Installing occupancy sensors would cut use further."),
    ],
  };
});

const population = frqT("escf-t-population", SK_CALC, (r) => {
  const b = r.int(14, 38);
  const d = r.int(5, 11);
  const i = r.int(1, 6);
  const e = r.int(0, 3);
  const net = b - d + i - e;
  const rate = net / 10;
  const dbl = 70 / rate;
  const k = r.pick([2, 3]);
  const P0 = r.pick([4, 6, 12, 20, 35, 50]);
  const t = k * dbl;
  const P = P0 * 2 ** k;
  const country = r.pick(["Country A", "Country B", "Country C", "Country D"]);
  return {
    skill: SK_CALC,
    title: `Population growth in ${country}`,
    intro: `${country} has ${N(P0)} million people. Each year there are ${b} births, ${d} deaths, ${i} immigrants and ${e} emigrants per 1,000 people.`,
    parts: [
      part("(a)", "Calculate the annual growth rate as a percent.",
        [`1 point: (${b} − ${d} + ${i} − ${e}) ÷ 1,000 = ${N(net / 1000, 3)}`, `1 point: ${N(rate, 1)}%`],
        `Net change is ${net} per 1,000, which is ${N(net / 1000, 3)}, or ${N(rate, 1)}% per year.`),
      part("(b)", "Use the rule of 70 to calculate the doubling time.",
        [`1 point: 70 ÷ ${N(rate, 1)} = ${N(dbl, 1)} years`, "1 point: units shown (years)"],
        `The doubling time is 70 ÷ ${N(rate, 1)} = ${N(dbl, 1)} years.`),
      part("(c)", `Predict the population after ${N(t, 1)} years if the growth rate does not change.`,
        [`1 point: identifies that ${N(t, 1)} years is ${k} doubling times`, `1 point: ${N(P0)} × 2^${k} = ${N(P)} million`],
        `${N(t, 1)} years is ${k} doubling times, so the population is ${N(P0)} × 2^${k} = ${N(P)} million.`),
      part("(d)", "Identify two factors that could reduce the country's growth rate.",
        ["1 point: a valid factor such as education for girls and women or access to family planning", "1 point: another valid factor such as economic development, lower infant mortality or immigration limits"],
        "Educating girls and women and expanding access to family planning lower birth rates. Lower infant mortality also reduces the number of children families choose to have."),
      part("(e)", "Describe one environmental impact of the larger population.",
        ["1 point: a valid impact, such as more land converted to farms and cities, habitat loss, or greater demand for fresh water"],
        "A larger population converts more land to farms and cities, which destroys habitat and raises the demand for fresh water."),
      part("(f)", "Explain how a large share of young people affects future growth.",
        ["1 point: a large young population means many future parents, so growth continues (population momentum)"],
        "If many people are young, many will become parents soon, so the population keeps growing even if each family has fewer children."),
    ],
  };
});

const farmNitrogen = frqT("escf-t-farm-nitrogen", SK_CALC, (r) => {
  const A = r.pick([40, 80, 120, 200, 250]);
  const rate = r.pick([100, 150, 180, 200]);
  const lost = r.pick([10, 15, 20, 25, 30]);
  const price = r.pick([0.8, 1, 1.2, 1.5]);
  const buf = r.pick([40, 50, 60, 70, 80]);
  const total = A * rate;
  const loss = (total * lost) / 100;
  const cost = loss * price;
  const reach = (loss * (100 - buf)) / 100;
  const crop = r.pick(["corn", "wheat", "cotton", "sorghum"]);
  const water = r.pick(["Willow Creek", "the Dunmore River", "Pike Bay", "Otter Creek"]);
  return {
    skill: SK_CALC,
    title: `Nitrogen runoff from a ${crop} farm`,
    intro: `A farm applies ${rate} kg of nitrogen per hectare to ${A} hectares of ${crop}. About ${lost}% of the applied nitrogen is lost in runoff toward ${water}. Nitrogen fertilizer costs ${D(price)} per kg.`,
    parts: [
      part("(a)", "Calculate the total nitrogen applied.", [`1 point: ${A} ha × ${rate} kg/ha = ${N(total)} kg`],
        `${A} hectares × ${rate} kg per hectare = ${N(total)} kg of nitrogen.`),
      part("(b)", "Calculate the mass of nitrogen lost in runoff.", [`1 point: ${N(total)} kg × ${lost / 100}`, `1 point: ${N(loss)} kg with units`],
        `${N(total)} kg × ${lost / 100} = ${N(loss)} kg of nitrogen lost.`),
      part("(c)", "Calculate the value of the lost nitrogen.", [`1 point: ${N(loss)} kg × ${D(price)} = ${D(cost)}`],
        `${N(loss)} kg × ${D(price)} per kg = ${D(cost)} lost each year.`),
      part("(d)", `A vegetated buffer removes ${buf}% of the nitrogen in runoff. Calculate the nitrogen that still reaches ${water}.`,
        [`1 point: ${N(loss)} kg × ${(100 - buf) / 100} (the share not removed)`, `1 point: ${N(reach)} kg`],
        `${100 - buf}% of the ${N(loss)} kg is not removed, so ${N(loss)} × ${(100 - buf) / 100} = ${N(reach)} kg reaches ${water}.`),
      part("(e)", `Explain one effect of nitrogen reaching ${water} on the aquatic ecosystem.`,
        ["1 point: nutrient enrichment causes algal blooms", "1 point: decomposition of the algae lowers dissolved oxygen, harming fish"],
        "Extra nitrogen causes algal blooms. When the algae die, decomposers use up the dissolved oxygen, which harms fish and other aquatic life."),
      part("(f)", "Describe another practice that lowers fertilizer loss and how it works.",
        ["1 point: a valid practice, such as splitting applications, cover crops, or testing soil to match crop need", "1 point: explains that more nitrogen stays in the field or is taken up by plants"],
        "Testing the soil and applying only what the crop needs, in smaller doses, means plants take up more nitrogen, so less is left to wash away."),
    ],
  };
});

const commute = frqT("escf-t-commute-footprint", SK_CALC, (r) => {
  const miles = r.pick([15, 20, 25, 30, 35, 40, 50]);
  const days = r.pick([200, 230, 250]);
  const mpg = r.pick([20, 25, 30, 40]);
  const kwhm = r.pick([0.25, 0.3, 0.35]);
  const grid = r.pick([0.4, 0.5, 0.6, 0.8]);
  const tree = r.pick([20, 21, 22, 24, 25]);
  const yr = miles * days;
  const gal = yr / mpg;
  const gas = gal * 8.9;
  const kwh = yr * kwhm;
  const ev = kwh * grid;
  const diff = gas - ev;
  const pct = (diff / gas) * 100;
  const trees = Math.ceil(gas / tree);
  const who = r.pick(["A teacher", "A nurse", "A technician", "An engineer"]);
  return {
    skill: SK_CALC,
    title: "Comparing a gasoline car and an electric car",
    intro: `${who} drives ${miles} miles each workday for ${days} days per year. A gasoline car gets ${mpg} miles per gallon and releases 8.9 kg of CO₂ per gallon. An electric car uses ${kwhm} kWh per mile on a grid that releases ${grid} kg of CO₂ per kWh. A mature tree absorbs about ${tree} kg of CO₂ per year.`,
    parts: [
      part("(a)", "Calculate the annual CO₂ emissions of the gasoline car.",
        [`1 point: ${N(yr)} miles ÷ ${mpg} mpg = ${N(gal)} gallons`, `1 point: ${N(gal)} × 8.9 = ${N(gas)} kg`],
        `${N(yr)} miles ÷ ${mpg} = ${N(gal)} gallons, and ${N(gal)} × 8.9 kg = ${N(gas)} kg of CO₂ per year.`),
      part("(b)", "Calculate the annual CO₂ emissions of the electric car.",
        [`1 point: ${N(yr)} miles × ${kwhm} = ${N(kwh)} kWh`, `1 point: ${N(kwh)} × ${grid} = ${N(ev)} kg`],
        `${N(yr)} miles × ${kwhm} kWh = ${N(kwh)} kWh, and ${N(kwh)} × ${grid} kg = ${N(ev)} kg of CO₂ per year.`),
      part("(c)", "Calculate the percent reduction in CO₂ from switching to the electric car.",
        [`1 point: ${N(gas)} − ${N(ev)} = ${N(diff)} kg`, `1 point: ${N(diff)} ÷ ${N(gas)} × 100 = ${N(pct, 1)}%`],
        `The savings are ${N(gas)} − ${N(ev)} = ${N(diff)} kg, which is ${N(diff)} ÷ ${N(gas)} × 100 = ${N(pct, 1)}%.`),
      part("(d)", "Calculate how many mature trees would be needed to absorb the gasoline car's yearly emissions.",
        [`1 point: ${N(gas)} ÷ ${tree} = ${N(gas / tree, 1)}, so about ${N(trees)} trees`, "1 point: rounds up or states the number of trees with units"],
        `${N(gas)} kg ÷ ${tree} kg per tree = ${N(gas / tree, 1)}, so about ${N(trees)} trees are needed.`),
      part("(e)", "Describe two other ways to reduce the footprint of commuting, and explain why the electric car's emissions depend on the grid.",
        ["1 point: a valid action such as carpooling, public transit, or remote work", "1 point: explains that the electricity comes from sources such as coal or natural gas, so cleaner generation lowers the footprint"],
        "Carpooling or taking public transit would cut the number of vehicle miles. The electric car's emissions depend on the grid because electricity from coal releases much more CO₂ than electricity from wind or solar."),
    ],
  };
});

export const ENVIRONMENTAL_SCIENCE_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [],
  frqTemplates: [
    aquaticInvestigation,
    erosionInvestigation,
    acidGermination,
    biodiversitySurvey,
    eutrophication,
    acidDeposition,
    energyPlan,
    waterScarcity,
    lighting,
    population,
    farmNitrogen,
    commute,
  ],
};
