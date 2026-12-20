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
  const mult = r.pick([1, 1, 2]);
  const doses = c.doses.slice(0, levels).map((d) => d * mult);
  const n = r.pick([3, 4, 5, 6]);
  const days = r.pick([7, 10, 14, 21]);
  const total = levels * n;
  const volume = r.pick([250, 500, 1000]);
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
          "1 point: suggests a way to improve, such as repeating on other soils and in several seasons",
        ],
        `${cap(p.b)} reduces erosion because ${p.why}. A limitation is that the test used one slope and a simulated storm, so the result may not hold on other soils. It could be improved by repeating the experiment across several soils and seasons.`,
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
  const seeds = r.pick([20, 25, 40, 50]);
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
  const total = phs.length * dishes * seeds;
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
    ].concat(
      [] as ApFrqPart[],
    ),
  } satisfies Omit<ApFrq, "id"> & { _total?: number } as Omit<ApFrq, "id">;
  void total;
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

// Unfinished: more templates follow in the next round.
export const ENVIRONMENTAL_SCIENCE_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [],
  frqTemplates: [aquaticInvestigation, erosionInvestigation, acidGermination, biodiversitySurvey],
};
